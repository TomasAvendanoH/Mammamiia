import React from 'react'
import Header from './Header'
import CardPizza from './CardPizza'
import { pizzas } from '../data/pizzas'

const Home = () => {
  return (
    <div>
      <Header />
      <div className="row g-3">
        {pizzas.map(p => (
          <div className="col-12 col-md-6 col-lg-4" key={p.id}>
            <CardPizza {...p} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
