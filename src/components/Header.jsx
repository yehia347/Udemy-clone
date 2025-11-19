import React from 'react'

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <a href="#">udemy</a>
        </div>
        
        <div className="nav-center">
          <button className="categories-btn">Categories</button>
        </div>
        
        <div className="nav-right">
          <div className="search-container">
            <input type="text" className="search-input" placeholder="Search for anything" />
          </div>
          <a href="#" className="nav-link">Udemy Business</a>
          <a href="#" className="nav-link">Teach on Udemy</a>
          <button className="cart-btn">🛒</button>
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Sign up</button>
        </div>
      </nav>
    </header>
  )
}

export default Header

