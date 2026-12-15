import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    const whatsappNumber = "919346366891";

    const categories = [
        "Pearl Sets",
        "One Gram Gold / Necklaces",
        "Beads",
        "Silver Rings",
        "Silver Chains",
        "Tops / Earrings",
        "Pendants",
        "Anklets",
        "Bracelets & Kadas"
    ];

    const mapURL =
        "https://www.google.com/maps/search/?api=1&query=Shree+Krishna+Jewellers+Ameerpet+Hyderabad";

    return (
        <footer className="main-footer">

            <div className="container py-5">
                <div className="row g-4">

                    {/* Brand Information */}
                    <div className="col-lg-3 col-md-6">

                        <h3 className="footer-brand">
                            Shree Krishna
                            <span>Jewellers</span>
                        </h3>

                        <p className="footer-description">
                            Discover beautiful jewellery designs
                            that celebrate elegance, beauty and tradition.
                            Explore our collections and contact us
                            for product enquiries.
                        </p>

                        <p className="footer-tagline">
                            ELEGANCE • BEAUTY • TRADITION
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">

                        <h5 className="footer-heading">
                            Quick Links
                        </h5>

                        <ul className="footer-links">

                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/categories">Categories</Link></li>
                            <li><Link to="/products">Our Products</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>

                        </ul>

                    </div>

                    {/* Categories */}
                    <div className="col-lg-3 col-md-6">

                        <h5 className="footer-heading">
                            Our Collections
                        </h5>

                        <ul className="footer-links">

                            {categories.map((category) => (
                                <li key={category}>
                                    <Link
                                        to="/categories"
                                        onClick={() => {
                                            window.dispatchEvent(
                                                new CustomEvent(
                                                    "selectJewelleryCategory",
                                                    { detail: category }
                                                )
                                            );
                                        }}
                                    >
                                        {category}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Contact Information */}
                    <div className="col-lg-4 col-md-6">

                        <h5 className="footer-heading">
                            Contact Us
                        </h5>

                        <div className="footer-contact-item">
                            <span>📍</span>
                            <p>
                                Shop No. 5, Sri Raghav Complex,
                                Ameerpet, Hyderabad, Telangana.
                            </p>
                        </div>

                        <div className="footer-contact-item">
                            <span>💬</span>
                            <p>+91 93463 66891</p>
                        </div>

                        <a
                            href={`https://wa.me/${whatsappNumber}`}
                            target="_blank"
                            rel="noreferrer"
                            className="footer-whatsapp"
                        >
                            Chat on WhatsApp →
                        </a>

                        <br />

                        <a
                            href={mapURL}
                            target="_blank"
                            rel="noreferrer"
                            className="footer-map-link"
                        >
                            Get Directions →
                        </a>

                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <div className="container text-center">
                    <p>
                        © {new Date().getFullYear()} Shree Krishna Jewellers.
                        All Rights Reserved.
                    </p>
                </div>
            </div>

        </footer>
    );
}

export default Footer;