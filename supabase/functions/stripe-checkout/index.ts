import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import Stripe from "https://esm.sh/stripe@12.0.0?target=deno"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

// Los precios se definen en el servidor: nunca se usa el precio que envía el navegador.
// Si cambias un curso en Cursos.jsx, cámbialo también aquí.
const CURSOS: Record<string, { name: string; price: number }> = {
  "curso-1": { name: "Guitarra Eléctrica Inicial", price: 49 },
  "curso-2": { name: "Taller de Blues & Improvisación", price: 59 },
  "curso-3": { name: "Técnicas Avanzadas y Solos", price: 79 },
}

const responder = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  })

async function lineasCursos(items: any[]) {
  const ids = [...new Set(items.map((i) => String(i.id)))]
  return ids.map((id) => {
    if (!Object.hasOwn(CURSOS, id)) throw new Error("Curso no válido.")
    const curso = CURSOS[id]
    // Stripe recibe los montos en centavos
    return {
      price_data: { currency: "usd", product_data: { name: curso.name }, unit_amount: curso.price * 100 },
      quantity: 1,
    }
  })
}

async function lineasGuitarras(items: any[]) {
  const ids = items.map((i) => Number(i.id))
  if (!ids.every(Number.isInteger)) throw new Error("Producto no válido.")

  const url = Deno.env.get("SUPABASE_URL")!
  const key = Deno.env.get("SUPABASE_ANON_KEY")!
  const res = await fetch(
    `${url}/rest/v1/guitarras?select=id,name,price,stock&id=in.(${ids.join(",")})`,
    { headers: { apikey: key, Authorization: `Bearer ${key}` } },
  )
  if (!res.ok) throw new Error("No se pudieron verificar los precios.")
  const guitarras = await res.json()

  return items.map((item) => {
    const g = guitarras.find((x: any) => x.id === Number(item.id))
    if (!g) throw new Error("Una guitarra del carrito ya no existe.")
    const quantity = Math.max(1, Math.min(5, Math.floor(Number(item.quantity)) || 1))
    if (g.stock !== null && quantity > g.stock) throw new Error(`No hay stock suficiente de ${g.name}.`)
    return {
      price_data: { currency: "usd", product_data: { name: g.name }, unit_amount: Math.round(Number(g.price) * 100) },
      quantity,
    }
  })
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders })

  try {
    const { items } = await req.json()
    if (!Array.isArray(items) || items.length === 0) {
      return responder({ error: "El carrito está vacío." }, 400)
    }

    const cursos = items.filter((i: any) => String(i.id).startsWith("curso-"))
    const guitarras = items.filter((i: any) => !String(i.id).startsWith("curso-"))
    const line_items = [
      ...(guitarras.length ? await lineasGuitarras(guitarras) : []),
      ...(cursos.length ? await lineasCursos(cursos) : []),
    ]
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, { apiVersion: "2022-11-15" })

    const origin = req.headers.get("origin") || ""
    const baseUrl = origin.startsWith("http://localhost:")
      ? `${origin}/GuitarSHOP`
      : "https://sergarciap-dev.github.io/GuitarSHOP"

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${baseUrl}/#/?pago=exito`,
      cancel_url: `${baseUrl}/#/?pago=cancelado`,
    })

    return responder({ url: session.url })
  } catch (err: any) {
    return responder({ error: err.message }, 400)
  }
})
