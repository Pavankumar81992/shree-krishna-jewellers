import React, { useState } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    // Shree Krishna Jewellers WhatsApp number
    const whatsappNumber = "919346366891";

    // Shop address
    const shopAddress =
        "7-1-464, Near Gurudwara Saheb, Sri Raghav Complex, Shop No. 5, Swathi Avenue, Ameerpet, Hyderabad, Telangana";

    // Google Maps search
    const mapURL =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(
            "Shree Krishna Jewellers, 7-1-464, Sri Raghav Complex, Shop No. 5, Swathi Avenue, Ameerpet, Hyderabad"
        );

    // WhatsApp enquiry form
    const handleSubmit = (e) => {
        e.preventDefault();

        const whatsappMessage = `Hello Shree Krishna Jewellers,

My name is ${name}.

${message}

Please contact me with the details.

Thank you.`;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            whatsappMessage
        )}`;

        window.open(url, "_blank");
    };

    return (
        <main className="contact-page">

            {/* Contact Banner */}
            <section className="contact-banner text-center">
                <p>WE WOULD LOVE TO HEAR FROM YOU</p>
                <h1>Contact Us</h1>
                <span>
                    Have a question about our jewellery? We are here to help.
                </span>
            </section>

            {/* Contact Information */}
            <section className="container py-5">
                <div className="row g-4">

                    {/* Location */}
                    <div className="col-md-4">
                        <div className="contact-info-card text-center h-100">
                            <div className="contact-icon">📍</div>
                            <h4>Our Location</h4>

                            <p>{shopAddress}</p>

                            <a
                                href={mapURL}
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                Get Directions →
                            </a>
                        </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="col-md-4">
                        <div className="contact-info-card text-center h-100">
                            <div className="contact-icon">💬</div>
                            <h4>WhatsApp</h4>

                            <p>+91 93463 66891</p>

                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                Chat With Us →
                            </a>
                        </div>
                    </div>

                    {/* Product Enquiries */}
                    <div className="col-md-4">
                        <div className="contact-info-card text-center h-100">
                            <div className="contact-icon">💎</div>
                            <h4>Product Enquiries</h4>

                            <p>
                                Contact us for jewellery designs, prices
                                and availability.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* Enquiry Form and Map */}
            <section className="container pb-5">
                <div className="row g-4">

                    {/* Enquiry Form */}
                    <div className="col-lg-6">
                        <div className="contact-form-box h-100">

                            <p className="contact-subtitle">
                                GET IN TOUCH
                            </p>

                            <h2>Send Us an Enquiry</h2>

                            <p className="text-muted">
                                Fill in your details and continue
                                the conversation with us on WhatsApp.
                            </p>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) =>
                                            setName(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Your Message
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="How can we help you?"
                                        value={message}
                                        onChange={(e) =>
                                            setMessage(e.target.value)
                                        }
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100 py-2"
                                >
                                    Send Enquiry on WhatsApp
                                </button>

                            </form>
                        </div>
                    </div>

                    {/* Google Maps */}
                    <div className="col-lg-6">
                        <div className="contact-map-box h-100">

                            <p className="contact-subtitle">
                                FIND US
                            </p>

                            <h2>Visit Our Shop</h2>

                            <iframe
                                title="Shree Krishna Jewellers Location"
                                src="https://maps.google.com/maps?q=Shree%20Krishna%20Jewellers%2C%207-1-464%2C%20Sri%20Raghav%20Complex%2C%20Ameerpet%2C%20Hyderabad&t=&z=17&ie=UTF8&iwloc=&output=embed"
                                width="100%"
                                height="390"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>

                            <p className="text-muted mt-3">
                                Shree Krishna Jewellers,
                                Sri Raghav Complex, Shop No. 5,
                                Ameerpet, Hyderabad.
                            </p>

                            <a
                                href={mapURL}
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                Open in Google Maps →
                            </a>

                        </div>
                    </div>

                </div>
            </section>

        </main>
    );
}

export default Contact;