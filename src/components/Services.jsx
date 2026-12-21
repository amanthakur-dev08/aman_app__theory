import React from 'react'

const Services = () => {

  const services = [
    {
      title: 'Est labore ad',
      text: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip.'
    },
    {
      title: 'Harum esse qui',
      text: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip.'
    },
    {
      title: 'Aut occaecati',
      text: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip.'
    },
    {
      title: 'Beatae veritatis',
      text: 'Consequuntur sunt aut quasi enim aliquam quae harum pariatur laboris nisi ut aliquip.'
    }
  ]

  return (
    <section className="services" id="services">

      <div className="container">

        <div className="heading">
          <h2>SERVICES</h2>
          <p>
            Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem
          </p>
        </div>

        <div className="services-content">

          {/* LEFT SIDE */}

          <div className="services-list">

            {services.map((service, index) => (
              <div className="service-item" key={index}>

                <div className="service-icon">

                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M10 4H14C15.1 4 16 4.9 16 6V7H19C20.1 7 21 7.9 21 9V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V9C3 7.9 3.9 7 5 7H8V6C8 4.9 8.9 4 10 4ZM10 6V7H14V6H10ZM5 9V19H19V9H5ZM3 12H21V14H3V12Z" />
                  </svg>

                </div>

                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>

              </div>
            ))}

          </div>

          {/* RIGHT SIDE IMAGE */}

          <div className="services-image">

            <img
              src="https://mohdshavezz.github.io/night/assets/img/services.jpg"
              alt="Services"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Services