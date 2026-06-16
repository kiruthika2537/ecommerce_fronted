import React, { useState } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import products from './data/products'

export default function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((c) => {
      const existing = c.find((item) => item.id === product.id)
      if (existing) return c.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      return [...c, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id) => setCart((c) => c.filter((item) => item.id !== id))

  return (
    <div className="app">
      <header>
        <h1>Simple E-commerce</h1>
      </header>
      <main>
        <ProductList products={products} onAdd={addToCart} />
        <Cart items={cart} onRemove={removeFromCart} />
      </main>
    </div>
  )
}
