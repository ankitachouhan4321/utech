import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import ContactForm from "../components/ContactForm";

const Contact = () => {
    return (
        <>
            <Breadcrumb title="Contact Us" />

            {/* contact-det start */}

            <section id="contact-details" className="py-lg-5 py-3">
                <div className="container">
                    <div className="row g-0 contact-details-wrapper">
                       

                        {/* Phone */}
                        <div className="col-lg-4 col-md-4 col-sm-6 contact-detail">
                            <div className="contact-detail-icon">
                                <i className="fa-solid fa-phone-volume"></i>
                            </div>

                            <h4>Call Us</h4>

                            <a href="tel:+919899930108">
                                <p className="mb-0">
                                    <span>+91 98999 30108</span>
                                </p>
                            </a>
                            <a href="tel:+919711505134">
                                <p className="mb-0">
                                    <span>+91 97115 05134</span>
                                </p>
                            </a>
                        </div>

                        {/* Email */}
                        <div className="col-lg-4 col-md-4 col-sm-6 contact-detail">
                            <div className="contact-detail-icon">
                                <i className="fa-regular fa-envelope"></i>
                            </div>

                            <h4>Email Us</h4>

                            <a href="mailto:utechhydraulic07@gmail.com">
                                <p className="mb-0">utechhydraulic07@gmail.com</p>
                            </a>
                        </div>
                        {/* Address */}
                        <div className="col-lg-4 col-md-4 col-sm-6 contact-detail">
                            <div className="contact-detail-icon">
                                <i className="fa-solid fa-location-dot"></i>
                            </div>

                            <h4>Visit Our Office</h4>

                            <p className="mb-0">
                                Khasra No. 83/16, Plot No. 31, Gali No. 1, Firni Road Industrial
                                Area, Mundka, New Delhi - 110041, India
                            </p>
                        </div>
                        
                    </div>
                </div>
            </section>

            {/* contact-det end */}

            <section className="py-lg-5 py-3">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-7">
                            <ContactForm />
                        </div>
                        <div class="col-lg-5 mt-lg-0 mt-4" data-aos="zoom-in">
                            <div class="h-100">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.328936061964!2d77.01952307604698!3d28.67980538193079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d058371dc8289%3A0x9cfc84c1d5223dc2!2sU%20-%20TECH%20HYDRAULIC!5e0!3m2!1sen!2sin!4v1795237315212!5m2!1sen!2sin"
                                    width="100%"
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
