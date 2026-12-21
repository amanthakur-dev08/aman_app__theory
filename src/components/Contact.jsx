import React from 'react'

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="container">

        <div className="heading">
          <h2>CONTACT</h2>
          <p>
            Magnam dolores commodi suscipit eius consequatur ex aliquid fuga eum quidem
          </p>
        </div>

        <div className="contact-content">

          {/* LEFT SIDE */}

          <div className="contact-details">

            <div className="contact-box">

              <div className="contact-icon">⌖</div>

              <div>
                <h3>Location:</h3>
                <p>A108 Adam Street, New York, NY 535022</p>
              </div>

            </div>

            <div className="contact-box">

              <div className="contact-icon">✉</div>

              <div>
                <h3>Email:</h3>
                <p>info@example.com</p>
              </div>

            </div>

            <div className="contact-box">

              <div className="contact-icon">☎</div>

              <div>
                <h3>Call:</h3>
                <p>+1 5589 55488 55</p>
              </div>

            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <form className="contact-form">

            <div className="form-row">

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

            </div>

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Message"
            ></textarea>

            <button type="submit" className="send-button">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact