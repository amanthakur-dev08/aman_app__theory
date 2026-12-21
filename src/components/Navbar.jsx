import React from 'react'

const Navbar = () => {
  return (
    <nav className="nav" id="home">

      <a href="#home" className="logo">
        <img
          src="https://mohdshavezz.github.io/night/assets/img/logo.png"
          alt="Knight"
        />
      </a>

      <div className="links">
        <a className="active" href="#home">HOME</a>
        <a href="#">ABOUT</a>
        <a href="#">SERVICES</a>
        <a href="#">TEAM</a>
        <a href="#">CONTACT</a>
        <a href="#">PORTFOLIO</a>
        <a href="#">PRICING</a>
        <a href="#">DROPDOWN</a>
      </div>

    </nav>
  )
}

export default Navbar