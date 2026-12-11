import React from 'react'
import Breadcrumb from '../components/Breadcrumb'

const About = () => {
  return (
    <>
      <Breadcrumb title="About Us"/>
      {/* about-sec start */}

      <section className="uh-about-section">

        <div className="container">
          <div className="row align-items-center g-5">

            {/* LEFT IMAGE SECTION */}
            <div className="col-lg-6">

              <div className="uh-about-image-wrap">

                {/* Main Image */}
                <div className="uh-about-main-image" data-aos="zoom-in">
                  <img
                    src="/img/about-1.jpg"
                    alt="U-Tech Hydraulic manufacturing facility"
                    loading="lazy"
                  />
                </div>

                {/* Establishment Badge */}
                <div className="uh-about-experience">
                  <h3>2014</h3>
                  <p>
                    Established

                    Since 2014
                  </p>
                </div>

                {/* Overlapping Bottom Image */}
                <div className="uh-about-small-image" data-aos="zoom-in">
                  <img
                    src="/img/about-2.png"
                    alt="U-Tech Hydraulic machinery manufacturing process"
                    loading="lazy"
                  />
                </div>

              </div>

            </div>

            {/* RIGHT CONTENT SECTION */}
            <div className="col-lg-6">

              <div className="uh-about-content">

                {/* Reusable Sub Heading */}
                <span className="sub-heading" data-aos="fade-left">
                  &nbsp; ABOUT U-TECH HYDRAULIC
                </span>

                {/* Reusable Heading */}
                <h2 className="heading" data-aos="fade-left">
                  U-Tech Hydraulic <br /> Engineering Quality, <br />Delivering Reliability.
                </h2>

                <p className="uh-about-description" data-aos="fade-up">
                  Established in 2014, U-Tech Hydraulic is a manufacturer,
                  supplier, and trader of hydraulic machinery and industrial
                  components. Our product range includes Industrial Hydraulic
                  Power Packs, Scissor Lift Cylinders, Hydraulic Power Press
                  Machines, Hydraulic Baling Presses, and other components.
                  We use high-grade raw materials and modern manufacturing
                  techniques to deliver reliable products in different sizes,
                  models, and specifications.
                </p>

                <p className="uh-about-description" data-aos="fade-up">
                  Our well-equipped infrastructure supports manufacturing,
                  quality checking, warehousing, and packaging. With a strong
                  focus on research and development, we continuously improve
                  our products and production methods. Our skilled team and
                  quality control practices help us provide durable and
                  dependable hydraulic solutions for various industries.
                </p>


                {/* Existing Global Button */}
                <div className="uh-about-action" data-aos="fade-up">

                  <Link to="/about" className="main-btn">
                    <span>More About Us</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>

              </div>

            </div>

          </div>
        </div>

      </section>

      {/* about-sec end */}
    </>
  )
}

export default About
