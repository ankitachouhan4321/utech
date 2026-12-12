
import React, { useState } from "react";

// Replace with U-Tech Hydraulic's actual email address
const CONTACT_EMAIL = "utechhydraulic07@gmail.com";

const initialForm = {
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
    website: "",
};

const ContactForm = () => {

    const [formData, setFormData] = useState(initialForm);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [status, setStatus] = useState({
        type: "",
        message: "",
    });

    /* Handle Input Changes */

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    /* Handle Form Submission */

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting || formData.website.trim()) return;

        if (!CONTACT_EMAIL.trim()) {
            setStatus({
                type: "danger",
                message: "The enquiry email has not been configured.",
            });
            return;
        }

        setIsSubmitting(true);
        setStatus({ type: "", message: "" });

        const data = new FormData();

        data.append(
            "_subject",
            "U-Tech Hydraulic - New Website Enquiry"
        );

        data.append("_template", "table");
        data.append("_honey", formData.website);

        data.append("Name", formData.name.trim());

        data.append(
            "Company",
            formData.company.trim() || "Not Provided"
        );

        data.append("email", formData.email.trim());
        data.append("Phone", formData.phone.trim());
        data.append("Message", formData.message.trim());

        try {

            const response = await fetch(
                `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
                {
                    method: "POST",
                    body: data,
                    headers: {
                        Accept: "application/json",
                    },
                }
            );

            const result = await response.json();

            if (
                !response.ok ||
                (result.success !== "true" &&
                    result.success !== true)
            ) {
                throw new Error(
                    result.message || "Form submission failed."
                );
            }

            setStatus({
                type: "success",
                message:
                    "Thank you for contacting U-Tech Hydraulic. Your enquiry has been submitted successfully. Our team will get in touch with you.",
            });

            setFormData(initialForm);

        } catch (error) {

            console.error("Contact form error:", error);

            setStatus({
                type: "danger",
                message:
                    "Unable to submit your enquiry. Please try again or contact us directly.",
            });

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="contact-form-wrapper">

            {/* Reusable Sub Heading */}

            <span className="sub-heading">
                GET IN TOUCH
            </span>

            {/* Reusable Heading */}

            <h2 className="heading">
                Let's Discuss Your Requirements.
            </h2>

            <p className="contact-form-description">
                Looking for reliable hydraulic machinery or
                customised industrial solutions? Share your
                requirements with our team, and we will help
                you find the right solution for your business.
            </p>

            <form onSubmit={handleSubmit}>

                {/* Spam Protection */}

                <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                />

                <div className="row g-3 g-lg-4">

                    {/* Full Name */}

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="contact-input"
                            placeholder="Full Name *"
                            aria-label="Full Name"
                            maxLength={100}
                            autoComplete="name"
                            required
                        />
                    </div>

                    {/* Company Name */}

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="contact-input"
                            placeholder="Company Name"
                            aria-label="Company Name"
                            maxLength={120}
                            autoComplete="organization"
                        />
                    </div>

                    {/* Email Address */}

                    <div className="col-md-6">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="contact-input"
                            placeholder="Email Address *"
                            aria-label="Email Address"
                            autoComplete="email"
                            required
                        />
                    </div>

                    {/* Phone Number */}

                    <div className="col-md-6">
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="contact-input"
                            placeholder="Phone Number *"
                            aria-label="Phone Number"
                            autoComplete="tel"
                            minLength={7}
                            maxLength={20}
                            required
                        />
                    </div>

                    {/* Message */}

                    <div className="col-12">
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="contact-textarea"
                            placeholder="Tell us about your hydraulic product requirements *"
                            aria-label="Your Requirements"
                            rows={6}
                            maxLength={3000}
                            required
                        />
                    </div>

                    {/* Submission Status */}

                    {status.message && (
                        <div className="col-12">
                            <div
                                className={`alert alert-${status.type} mb-0`}
                                role="alert"
                            >
                                {status.message}
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}

                    <div className="col-12">
                        <button
                            type="submit"
                            className="contact-submit"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        aria-hidden="true"
                                    ></span>
                                    SENDING ENQUIRY...
                                </>
                            ) : (
                                <>
                                    SEND ENQUIRY
                                    <i className="fa-solid fa-arrow-right ms-3"></i>
                                </>
                            )}
                        </button>
                    </div>

                </div>

            </form>

        </div>
    );
};

export default ContactForm;
