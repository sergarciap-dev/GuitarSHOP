
import { useState, useEffect } from "react"
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { supabase } from "./lib/supabase"

function App() {
  const [data, setData] = useState([])
  const [cart, setCart] = useState([])

  // AQUÍ pegamos el useEffect que traerá las guitarras desde Supabase:
  useEffect(() => {
    const obtenerGuitarras = async () => {
      const { data: guitarras, error } = await supabase
        .from('guitarras')
        .select('*')
        .order('id', { ascending: true })

      if (error) {
        console.error("Error al conectar con Supabase:", error)
      } else {
        setData(guitarras)
      }
    }
    obtenerGuitarras()
  }, [])


  function addToCart(item) {
    const itemExists = cart.findIndex(guitar => guitar.id === item.id)
    if (itemExists >= 0) {
      const updatedCart = [...cart]
      updatedCart[itemExists] = {
        ...updatedCart[itemExists],
        quantity: updatedCart[itemExists].quantity + 1
      }
      setCart(updatedCart)
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  // 1. AQUÍ ESTÁN LAS DOS FUNCIONES QUE CONTROLAN EL MÁS Y EL MENOS
  function increaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        }
      }
      return item
    })
    setCart(updatedCart)
  }

  function decreaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity > 1) {
        return {
          ...item,
          quantity: item.quantity - 1
        }
      }
      return item
    })
    setCart(updatedCart)
  }

  return (
    <>
      {/* 2. REVISA QUE TU HEADER TENGA ESTAS 5 LÍNEAS EXACTAS PASADAS COMO PROPS */}
      <Header
        cart={cart}
        clearCart={clearCart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App