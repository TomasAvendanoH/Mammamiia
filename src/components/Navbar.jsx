import React from 'react'

const Navbar = () => {
  const total = 25000
  const token = false

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="#">🍕 Mamma Mía</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><button className="btn btn-link nav-link">Home</button></li>
          </ul>
          <div className="d-flex gap-2">
            {token ? (
              <>
                <button className="btn btn-outline-light">🔓 Profile</button>
                <button className="btn btn-outline-light">🔒 Logout</button>
              </>
            ) : (
              <>
                <button className="btn btn-outline-light">🔐 Login</button>
                <button className="btn btn-outline-light">🔐 Register</button>
              </>
            )}
            <button className="btn btn-warning">🛒 Total: ${total.toLocaleString()}</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
