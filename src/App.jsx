import { useState, useEffect, lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { supabase } from "./lib/supabase"

import Layout from "./components/Layout"
import Inicio from "./components/Inicio"
import Tienda from "./components/Tienda"

// Usamos Lazy Loading para aislar el componente y romper el bucle de inicialización
const Nosotros = lazy(() => import("./components/Nosotros"))
const Cursos = lazy(() => import("./components/Cursos"))
const Soporte = lazy(() => import("./components/Soporte"))

export default function App() {
  const [data, setData] = useState([])
  const [cart, setCart] = useState(() => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  })

  const MIN_ITEMS = 1
  const MAX_ITEMS = 5

  useEffect(() => {
    getGuitarras()
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  async function getGuitarras() {
    const { data: guitarras, error } = await supabase
      .from('guitarras')
      .select('*')

    if (error) {
      console.error("Error cargando guitarras:", error)
    } else {
      setData(guitarras)
    }
  }

  function addToCart(item) {
    const itemExists = cart.findIndex(guitar => guitar.id === item.id)
    if (itemExists >= 0) {
      if (cart[itemExists].quantity >= MAX_ITEMS) return
      const updatedCart = [...cart]
      updatedCart[itemExists].quantity++
      setCart(updatedCart)
    } else {
      item.quantity = 1
      setCart([...cart, item])
    }
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }

  function decreaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity > MIN_ITEMS) {
        return { ...item, quantity: item.quantity - 1 }
      }
      return item
    })
    setCart(updatedCart)
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity < MAX_ITEMS) {
        return { ...item, quantity: item.quantity + 1 }
      }
      return item
    })
    setCart(updatedCart)
  }

  function clearCart() {
    setCart([])
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* RUTA PRINCIPAL CON MAYÚSCULAS */}
        <Route path="/GuitarSHOP" element={<Layout cart={cart} clearCart={clearCart} removeFromCart={removeFromCart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} />}>
          <Route index element={<Inicio addToCart={addToCart} />} />
          <Route path="guitarras" element={<Tienda data={data} addToCart={addToCart} />} />
          {/* Dentro del bloque de ruta /GuitarSHOP */}
          <Route path="cursos" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando cursos...</div>}>
              <Cursos />
            </Suspense>
          } />

          {/* Envolvemos Nosotros en Suspense para manejar la carga dinámica */}
          <Route path="nosotros" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando sección...</div>}>
              <Nosotros />
            </Suspense>
          } />
          {/* Dentro del primer bloque de ruta /GuitarSHOP */}
          <Route path="contacto" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando soporte...</div>}>
              <Soporte />
            </Suspense>
          } />




        </Route>

        {/* RUTA ALTERNATIVA EN MINÚSCULAS */}
        <Route path="/guitarshop" element={<Layout cart={cart} clearCart={clearCart} removeFromCart={removeFromCart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} />}>
          <Route index element={<Inicio addToCart={addToCart} />} />
          <Route path="guitarras" element={<Tienda data={data} addToCart={addToCart} />} />


          {/* Dentro del bloque de ruta /guitarshop */}
          <Route path="cursos" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando cursos...</div>}>
              <Cursos />
            </Suspense>
          } />
          {/* Envolvemos Nosotros en Suspense para manejar la carga dinámica */}
          <Route path="nosotros" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando sección...</div>}>
              <Nosotros />
            </Suspense>

          } />

          {/* Dentro del segundo bloque de ruta /guitarshop */}
          <Route path="contacto" element={
            <Suspense fallback={<div className="text-center text-white my-5">Cargando soporte...</div>}>
              <Soporte />
            </Suspense>
          } />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}