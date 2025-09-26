import React from 'react'

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card h-100">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">Precio: ${price.toLocaleString()}</p>
        <ul>
          {ingredients.map((ing, idx) => <li key={idx}>{ing}</li>)}
        </ul>
        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-outline-primary">Ver más</button>
          <button className="btn btn-primary">Añadir</button>
        </div>
      </div>
    </div>
  )
}

export default CardPizza
