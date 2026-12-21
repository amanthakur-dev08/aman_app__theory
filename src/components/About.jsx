import React from 'react'

const About = () => {
  return (
    <section className="about" id="about">

      <div className="container">

        <div className="heading">
          <h2>ABOUT US</h2>
          <p>Magnam dolores commodi suscipit eius consequatur</p>
        </div>

        <div className="about-content">

          <div className="about-image">
            <img
              src="https://mohdshavezz.github.io/night/assets/img/about.jpg"
              alt="About Us"
            />
          </div>

          <div className="about-text">

            <h3>Voluptatem dignissimos provident quasi corporis</h3>

            <p className="italic">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <ul>
              <li>
                Ullamco laboris nisi ut aliquip ex ea commodo consequat
              </li>

              <li>
                Duis aute irure dolor in reprehenderit in voluptate velit
              </li>

              <li>
                Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate.
              </li>
            </ul>

            <p>
              Ullamco laboris nisi ut aliquip ex ea commodo consequat.
              Duis aute irure dolor in reprehenderit in voluptate velit
              esse cillum dolore eu fugiat nulla pariatur.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About