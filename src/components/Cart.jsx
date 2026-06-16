import React from 'react'

export default function Cart({ items, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  return (
    <aside className="cart">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                {it.name} x{it.qty} — ${ (it.price * it.qty).toFixed(2) }
                <button onClick={() => onRemove(it.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="total">Total: ${total.toFixed(2)}</div>
        </>
      )}
    </aside>
  )
}
