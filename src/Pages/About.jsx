import React from "react";
import { Link } from "react-router-dom";

function About() {
    return (
        <main className="about-page">

            {/* Page Banner */}
            <section className="about-banner">
                <div className="about-banner-overlay"></div>

                <div className="container about-banner-content">
                    <p>OUR STORY</p>
                    <h1>About Shree Krishna Jewellers</h1>
                    <span>
                        Tradition, beauty and elegance come together.
                    </span>
                </div>
            </section>

            {/* Introduction */}
            <section className="about-intro section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="about-intro-image">
                                <img
                                    src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900"
                                    alt="Beautiful jewellery collection"
                                />
                                <div className="about-image-label">
                                    SHREE KRISHNA JEWELLERS
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="about-intro-content">

                                <p className="about-subtitle">
                                    WELCOME TO OUR WORLD
                                </p>

                                <h2>
                                    Jewellery That Makes
                                    <span> Every Moment Special</span>
                                </h2>

                                <p>
                                    Welcome to Shree Krishna Jewellers,
                                    where beautiful jewellery meets
                                    traditional charm and modern style.
                                </p>

                                <p>
                                    Jewellery is more than an accessory.
                                    It represents memories, celebrations,
                                    personal style and special moments.
                                    We bring together a variety of designs
                                    to help you find jewellery that matches
                                    your taste and occasion.
                                </p>

                                <p>
                                    From elegant pearl sets and traditional
                                    necklaces to beautiful earrings, silver
                                    jewellery and stylish accessories,
                                    explore a collection with something
                                    special for everyone.
                                </p>

                                <Link to="/categories" className="about-gold-btn">
                                    Explore Our Categories →
                                </Link>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="about-story section-padding">
                <div className="container">

                    <div className="about-section-heading">
                        <p className="about-subtitle">OUR STORY</p>
                        <h2>A Passion for Beautiful Jewellery</h2>
                        <div className="gold-divider"></div>
                    </div>

                    <div className="about-story-content">
                        <p>
                            Every piece of jewellery has its own beauty
                            and meaning. Some designs are chosen for
                            celebrations, some for everyday wear, and
                            others become part of unforgettable memories.
                        </p>

                        <p>
                            At Shree Krishna Jewellers, our aim is to make
                            exploring jewellery a pleasant and convenient
                            experience. We bring together different styles
                            and designs so customers can discover pieces
                            that suit their preferences.
                        </p>

                        <p>
                            Whether you are looking for a traditional
                            design, a simple everyday accessory or a
                            special piece for an occasion, we invite you
                            to explore our collections.
                        </p>
                    </div>

                </div>
            </section>

            {/* Our Collections */}
            <section className="about-collections section-padding">
                <div className="container">

                    <div className="about-section-heading">
                        <p className="about-subtitle">EXPLORE OUR WORLD</p>
                        <h2>Collections for Every Style</h2>
                        <p>
                            Discover jewellery designs for different
                            occasions and personal preferences.
                        </p>
                        <div className="gold-divider"></div>
                    </div>

                    <div className="row g-4">

                        <div className="col-lg-4 col-md-6">
                            <div className="about-feature-card">
                                <span>✧</span>
                                <h4>Traditional Elegance</h4>
                                <p>
                                    Beautiful pearl sets, one-gram gold
                                    necklaces and traditional pendants
                                    for special occasions.
                                </p>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="about-feature-card">
                                <span>✧</span>
                                <h4>Everyday Style</h4>
                                <p>
                                    Attractive silver chains, rings,
                                    anklets and bracelets for everyday
                                    styling.
                                </p>
                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <div className="about-feature-card">
                                <span>✧</span>
                                <h4>Beautiful Accessories</h4>
                                <p>
                                    Explore beads, earrings, tops and
                                    matching jewellery designs to
                                    complement your style.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Our Promise */}
            <section className="about-promise section-padding">
                <div className="container">

                    <div className="about-section-heading">
                        <p className="about-subtitle">OUR COMMITMENT</p>
                        <h2>What Makes Your Experience Special?</h2>
                        <div className="gold-divider"></div>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="promise-card">
                                <div className="promise-icon">✦</div>
                                <h4>Variety of Designs</h4>
                                <p>
                                    Explore different jewellery styles
                                    and designs to match your preferences.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="promise-card">
                                <div className="promise-icon">♡</div>
                                <h4>Customer Convenience</h4>
                                <p>
                                    Browse our collections online and
                                    contact us directly through WhatsApp
                                    for product enquiries.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="promise-card">
                                <div className="promise-icon">✧</div>
                                <h4>Personal Choice</h4>
                                <p>
                                    Find designs that suit your style,
                                    preferences and special occasions.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Final Call to Action */}
            <section className="about-cta">
                <div className="container text-center">

                    <p>FIND SOMETHING BEAUTIFUL</p>

                    <h2>
                        Your Favourite Jewellery
                        <br />
                        Is Waiting for You
                    </h2>

                    <Link to="/products" className="about-cta-btn">
                        Discover Our Collection →
                    </Link>

                </div>
            </section>

        </main>
    );
}

export default About;