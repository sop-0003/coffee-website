import React from 'react'

export default function About() {
  return (
    <>
      <section className="about-section" id="about">
        <div className='myorder-section'>
          <div className="section-content">
            <div className="about-image-wrapper">
              <img src="images/about-image.jpg" alt="About" className="about-image" />
            </div>

            <div className="about-details">
              <h2 className="section-title">About Us</h2>
              <p className="text">
                At Coffee House in Berndorf, Germany, we pride ourselves on being a go-to destination
                for coffee lovers and conversation seekers alike.
              </p>

              <div className="social-link-list">
                <a href="#" className="social-link"><i className="fa-brands fa-facebook"></i></a>
                <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
                <a href="#" className="social-link"><i className="fa-brands fa-x-twitter"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
