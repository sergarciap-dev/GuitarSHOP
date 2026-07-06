

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

// Configuración de cabeceras CORS para permitir llamadas desde tu Localhost de React
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Manejar la petición de control previa (Preflight OPTIONS) de los navegadores
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Recibimos los artículos del carrito enviados por tu frontend
    const { items } = await req.json()

    // Inicializamos Stripe utilizando la clave secreta guardada de forma interna
    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!, {
      apiVersion: '2022-11-15',
    })

    // Transformamos tu arreglo 'cart' al formato estricto que requiere la API de Stripe
    const line_items = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100, // Stripe procesa montos en centavos ($299 -> 29900)
      },
      quantity: item.quantity,
    }))

    // Creamos la sesión oficial de pago seguro en Stripe
    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: 'payment',
      success_url: `http://localhost:5173/GuitarSHOP?success=true`,
      cancel_url: `http://localhost:5173/GuitarSHOP?canceled=true`,
    })

    // Enviamos la URL de redirección segura de vuelta a tu React
    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})