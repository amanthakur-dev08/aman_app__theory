import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <a href="#home">
          <img
            src="https://mohdshavezz.github.io/night/assets/img/hero-logo.png"
            alt="Knight Logo"
          />
        </a>

        <h2>Night</h2>

        <p>
          Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni
          eligendi fuga maxime saepe commodi placeat.
        </p>

        <form className="newsletter">
          <input type="email" placeholder="Enter your Email" />
          <button type="submit">Subscribe</button>
        </form>

        <div className="footer-social">
          <a href="#">♥</a>
          <a href="#">f</a>
          <a href="#">◎</a>
          <a href="#">◉</a>
          <a href="#">in</a>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="copyright">
          © Copyright <strong>Knight</strong>. All Rights Reserved
        </div>

        <div className="credits">
          Designed by <span>BootstrapMade</span>
        </div>

      </div>

    </footer>
  )
}

export default Footer