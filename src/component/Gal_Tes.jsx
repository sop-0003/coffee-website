import React from 'react'
export default function Gal_Tes() {
  return (
   <>
        <section class="testimonials-section" id="testimonials">
          
            <h2 class="section-title">Testimonials</h2>
            <div class="section-content">
              <div class="slider-container swiper">
                <div class="slider-wrapper">
                  <ul class="testimonials-list swiper-wrapper">
                    <li class="testimonial swiper-slide">
                      <img src="images/user-1.jpg" alt="User" class="user-image" />
                      <h3 class="name">Sarah Johnson</h3>
                      <i class="feedback">"Loved the French roast. Perfectly balanced and rich. Will order again!"</i>
                    </li>
                    <li class="testimonial swiper-slide">
                      <img src="images/user-2.jpg" alt="User" class="user-image" />
                      <h3 class="name">James Wilson</h3>
                      <i class="feedback">"Great espresso blend! Smooth and bold flavor. Fast shipping too!"</i>
                    </li>
                    <li class="testimonial swiper-slide">
                      <img src="images/user-3.jpg" alt="User" class="user-image" />
                      <h3 class="name">Michael Brown</h3>
                      <i class="feedback">"Fantastic mocha flavor. Fresh and aromatic. Quick shipping!"</i>
                    </li>
                    <li class="testimonial swiper-slide">
                      <img src="images/user-4.jpg" alt="User" class="user-image" />
                      <h3 class="name">Emily Harris</h3>
                      <i class="feedback">"Excellent quality! Fresh beans and quick delivery. Highly recommend."</i>
                    </li>
                    <li class="testimonial swiper-slide">
                      <img src="images/user-5.jpg" alt="User" class="user-image" />
                      <h3 class="name">Anthony Thompson</h3>
                      <i class="feedback">"Best decaf I've tried! Smooth and flavorful. Arrived promptly."</i>
                    </li>
                  </ul>
                  <div class="swiper-pagination"></div>
                  <div class="swiper-slide-button swiper-button-prev"></div>
                  <div class="swiper-slide-button swiper-button-next"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="gallery-section" id="gallery">
            <div className='myorder-section'>
            <h2 className="section-title">Gallery</h2>

            <div className="section-content">
              <ul className="gallery-list">
                <li className="gallery-item"><img src="images/gallery-1.jpg" className="gallery-image" alt="Gallery" /></li>
                <li className="gallery-item"><img src="images/gallery-2.jpg" className="gallery-image" alt="Gallery" /></li>
                <li className="gallery-item"><img src="images/gallery-3.jpg" className="gallery-image" alt="Gallery" /></li>
                <li className="gallery-item"><img src="images/gallery-4.jpg" className="gallery-image" alt="Gallery" /></li>
                <li className="gallery-item"><img src="images/gallery-5.jpg" className="gallery-image" alt="Gallery" /></li>
                <li className="gallery-item"><img src="images/gallery-6.jpg" className="gallery-image" alt="Gallery" /></li>
              </ul>
            </div>
            <div/>
            </div>
          </section>
   </>
  )
}
