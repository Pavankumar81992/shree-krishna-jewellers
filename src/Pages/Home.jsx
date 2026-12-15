import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <main className="home-page">

            <section className="hero-section">

                <div className="hero-overlay"></div>

                <div className="container hero-container">
                    <div className="hero-content">

                        <p className="hero-tagline">
                            ✦ ELEGANCE • BEAUTY • TRADITION ✦
                        </p>

                        <h1>
                            Welcome to
                            <span> Shree Krishna</span>
                            <br />
                            Jewellers
                        </h1>

                        <p className="hero-description">
                            Discover a beautiful collection of jewellery
                            designed to make every occasion special.
                            From timeless traditional designs to elegant
                            everyday collections, find something you love.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/products" className="hero-primary-btn">
                                Explore Collection
                                <span> →</span>
                            </Link>

                            <Link to="/about" className="hero-secondary-btn">
                                Discover Our Story
                            </Link>
                        </div>

                        <div className="hero-highlight">
                            <span>✧</span>
                            Jewellery that celebrates every moment
                        </div>

                    </div>
                </div>

                <div className="hero-bottom-text">
                    SHREE KRISHNA JEWELLERS
                </div>

            </section>

        </main>
    );
}

export default Home;