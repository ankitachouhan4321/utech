import { useRef, useState } from "react";
import Breadcrumb from '../components/Breadcrumb'
import { Link } from 'react-router-dom';
import CounterStrip from '../components/CounterStrip'

const About = () => {

  const certificateRef = useRef(null);
  const [zoom, setZoom] = useState(1);

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 4));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 1));
  };

  const resetZoom = () => {
    setZoom(1);
  };
  return (
    <>
      <Breadcrumb title="About Us" />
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
                    src="/img/about-1.png"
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
                  Established in 2014,<strong> U-Tech Hydraulic </strong>is a manufacturer,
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

                  <a href="tel:+919899930108" className="main-btn">
                    <span>+91 98999 30108</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>

                </div>

              </div>

            </div>

          </div>
        </div>

      </section>

      {/* about-sec end */}

      {/* stript start */}
      <CounterStrip />
      {/* stript end */}
      


      {/* vision start */}


      <section id="vision" className="py-lg-5 py-4">
        <div className="vision container">
          <div className="row align-items-center justify-content-between g-4">

            {/* Left Side Content */}
            <div className="col-lg-5">
              <div className="uh-about-content">

                <span
                  className="sub-heading"
                  data-aos="fade-up"
                >
                  &nbsp; OUR PURPOSE & DIRECTION
                </span>

                <h2
                  className="heading"
                  data-aos="fade-up"
                >
                  Building Trust. <br />
                  Engineering a Better Tomorrow.
                </h2>

                <p
                  className="uh-about-description"
                  data-aos="fade-up"
                >
                  At <strong>U-Tech Hydraulic</strong>, we believe
                  in delivering dependable hydraulic solutions
                  that make industrial operations safer, smoother,
                  and more efficient.
                </p>

                <p
                  className="uh-about-description mb-0"
                  data-aos="fade-up"
                >
                  Since 2014, our focus has been on quality
                  manufacturing, continuous improvement, and
                  understanding customer needs. We aim to build
                  long-term relationships through reliable products
                  and dedicated service.
                </p>

              </div>
            </div>

            {/* Right Side Cards */}
            <div className="col-lg-7">
              <div className="row g-3">

                {/* Vision Card */}
                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="vision-card">

               

                    <div className="vision-card-icon">
                      <i className="fa-solid fa-eye"></i>
                    </div>

                    <h3>Our Vision</h3>

                    <p>
                      To become a trusted and recognised name in the hydraulic
                      industry by delivering innovative, reliable, and high-quality
                      products. We aim to support industrial growth through advanced
                      engineering, continuous development, and solutions that meet
                      the changing needs of our customers.
                    </p>

                    <span className="vision-card-line"></span>

                  </div>
                </div>

                {/* Mission Card */}
                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="vision-card">


                    <div className="vision-card-icon">
                      <i className="fa-solid fa-bullseye"></i>
                    </div>

                    <h3>Our Mission</h3>

                    <p>
                      To manufacture and supply durable, efficient, and dependable
                      hydraulic products that meet customer requirements. We are
                      committed to maintaining high quality standards, improving
                      manufacturing techniques, and building lasting customer
                      relationships through reliable products and dedicated service.
                    </p>

                    <span className="vision-card-line"></span>

                  </div>
                </div>

              </div>
            </div>

          </div>

          <div class="row mt-3">
            <div class="img-box p-lg-5" data-aos="zoom-in">
              <img src="/img/manu.png" className='img-fluid'></img>
            </div>
          </div>
        </div>
      </section>


      {/* vision end */}

      {/* certificate start */}

      <section id="certificate" className="py-lg-5 py-3">
        <div className="container">
          {/* Reusable Heading */}
          <h2
            className="heading text-center"
            data-aos="fade-up"
          >
            OUR REGISTRATION & CREDENTIALS
          </h2>

          <p className="text-center" data-aos="fade-up">
            U-Tech Hydraulic's Udyam Registration reflects
            our commitment to responsible business practices,
            professional manufacturing, and sustainable
            industrial growth.
          </p>

          <div className="row align-items-center">


            <div className="col-lg-4 col-md-5 col-sm-8  m-auto">

              <button
                type="button"
                className="certificate-trigger"
                onClick={() => certificateRef.current.showModal()}
                aria-label="View full-size certificate"
              >
                <img
                  src="/img/certificate.png"
                  className="img-fluid certificate-image"
                  alt="U-Tech Hydraulic Udyam Registration Certificate"
                />
              </button>

            </div>

          </div>
        </div>

        {/* Certificate Lightbox */}

        {/* Certificate Lightbox */}
        <dialog
          ref={certificateRef}
          className="certificate-lightbox"
          aria-label="Udyam Registration Certificate"
          onClose={resetZoom}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              certificateRef.current.close();
            }
          }}
        >
          {/* Close Button */}
          <button
            type="button"
            className="certificate-close"
            onClick={() => certificateRef.current.close()}
            aria-label="Close certificate"
          >
            &times;
          </button>

          {/* Zoom Controls */}
          <div className="certificate-toolbar">

            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              title="Zoom Out"
            >
              <i className="fa-solid fa-minus"></i>
            </button>

            <input
              type="range"
              min="1"
              max="4"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="certificate-zoom-slider"
              aria-label="Certificate zoom level"
            />

            <span className="certificate-zoom-value">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= 4}
              aria-label="Zoom in"
              title="Zoom In"
            >
              <i className="fa-solid fa-plus"></i>
            </button>

            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom"
              title="Reset Zoom"
            >
              <i className="fa-solid fa-rotate-right"></i>
            </button>

          </div>

          {/* Zoomable Certificate Image */}
          <div className="certificate-scroll">
            <div className="certificate-image-wrapper">
              <img
                src="/img/certificate.png"
                alt="U-Tech Hydraulic Udyam Registration Certificate"
                className="certificate-preview"
                style={{
                  "--certificate-zoom": zoom,
                }}
                draggable={false}
                data-aos="fade-up"
              />
            </div>
          </div>

        </dialog>


      </section>

      {/* certificate end */}

     

    </>
  )
}

export default About
