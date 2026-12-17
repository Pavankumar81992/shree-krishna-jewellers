import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    const whatsappNumber = "91XXXXXXXXXX";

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

                        <p>
                            Discover beautiful jewellery designs that
                            celebrate elegance, beauty and tradition.
                            Explore our collections and contact us for
                            product enquiries.
                        </p>

                        <small className="footer-tagline">
                            ELEGANCE · BEAUTY · TRADITION
                        </small>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h5 className="footer-heading">Quick Links</h5>

                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/categories">Categories</Link></li>
                            <li><Link to="/products">Our Products</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Our Collections */}
                    <div className="col-lg-3 col-md-6">
                        <h5 className="footer-heading">Our Collections</h5>

                        <ul className="footer-links">
                            {categories.map((category) => (
                                <li key={category}>
                                    <Link
                                        to={`/categories?category=${encodeURIComponent(category)}`}
                                    >
                                        {category}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="col-lg-4 col-md-6">
                        <h5 className="footer-heading">Contact Us</h5>

                        <p>
                            📍 Shop No. 5, Sri Raghav Complex,
                            Ameerpet, Hyderabad, Telangana.
                        </p>

                        <p>
                            💬 +91 XXXXX XXXXX
                        </p>

                        <p>
                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Chat on WhatsApp →
                            </a>
                        </p>

                        <p>
                            <a
                                href={mapURL}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Get Directions →
                            </a>
                        </p>
                    </div>

                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom text-center">
                <p>
                    © 2026 Shree Krishna Jewellers. All Rights Reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;