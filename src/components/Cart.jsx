import React, { useState } from 'react'
import { pizzaCart as initialCart } from '../data/pizzas'

const Cart = () => {
  const [cart, setCart] = useState(initialCart)

  const changeQty = (id, delta) => {
    const next = cart.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
    .filter(i => i.qty > 0)
    setCart(next)
  }

  const getTotal = () => cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <div>
      <h2>Carrito de Compras</h2>
      {cart.length === 0 ? <p>El carrito está vacío.</p> : (
        <div className="list-group mb-3">
          {cart.map(item => (
            <div key={item.id} className="list-group-item d-flex align-items-center">
              <img src={item.img} alt={item.name} style={{width:80, height:60, objectFit:'cover'}} className="me-3 rounded" />
              <div className="flex-grow-1">
                <h6 className="mb-1">{item.name}</h6>
                <small>Precio: ${item.price.toLocaleString()}</small>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(item.id, -1)}>-</button>
                <span>{item.qty}</span>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => changeQty(item.id, +1)}>+</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="d-flex justify-content-between align-items-center">
        <h5>Total: ${getTotal().toLocaleString()}</h5>
        <button className="btn btn-success">Pagar</button>
      </div>
    </div>
  )
}

export default Cart
