import React, { useState } from "react";
import products from "../data/Products";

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

function Categories() {
    const [selectedCategory, setSelectedCategory] = useState("Pearl Sets");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const filteredProducts = products.filter(
        (product) => product.category === selectedCategory
    );

    // Replace this with the shop owner's WhatsApp number.

    const whatsappNumber = "91XXXXXXXXXX"; // Replace with owner's number

const sendEnquiry = (product) => {
    const productImage = product.image.startsWith("http")
        ? product.image
        : `${window.location.origin}${product.image}`;

            const message = `Hello Shree Krishna Jewellers,

        I am interested in this jewellery design.

        Product: ${product.name}
        Category: ${product.category}

        Product Image:
        ${productImage}

        Please share the price, availability and complete details.

        Thank you.`;

            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            window.open(whatsappURL, "_blank");
        };

    return (
        <section className="category-page">

            <div className="category-banner">
                <p>EXPLORE OUR COLLECTION</p>
                <h1>Jewellery Categories</h1>
                <span>Discover beautiful designs for every occasion.</span>
            </div>

            <div className="container-fluid category-layout">

                {/* LEFT CATEGORY SIDEBAR */}

                <aside className="category-sidebar">
                    <div className="sidebar-heading">
                        <span>OUR COLLECTION</span>
                        <h3>Categories</h3>
                    </div>

                    <div className="category-list">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    selectedCategory === category
                                        ? "category-item active"
                                        : "category-item"
                                }
                                onClick={() => {
                                    setSelectedCategory(category);
                                    setSelectedProduct(null);
                                }}
                            >
                                <span>{category}</span>
                                <span className="category-arrow">→</span>
                            </button>
                        ))}
                    </div>
                </aside>

                {/* RIGHT PRODUCT DISPLAY */}

                <main className="category-products">

                    <div className="products-heading">
                        <div>
                            <p>OUR DESIGNS</p>
                            <h2>{selectedCategory}</h2>
                        </div>

                        <span>
                            {filteredProducts.length} Designs
                        </span>
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className="category-product-grid">

                            {filteredProducts.map((product) => (
                                <div className="category-product-card" key={product.id}>

                                    <div className="category-product-image">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />
                                    </div>

                                    <div className="category-product-info">
                                        <h3>{product.name}</h3>

                                        <button
                                            className="details-btn"
                                            onClick={() => setSelectedProduct(product)}
                                        >
                                            View Details →
                                        </button>

                                        <button
                                            className="whatsapp-btn"
                                            onClick={() => sendEnquiry(product)}
                                        >
                                            Enquire on WhatsApp
                                        </button>
                                    </div>

                                </div>
                            ))}

                        </div>
                    ) : (
                        <div className="empty-category">
                            <h3>New Designs Coming Soon</h3>
                            <p>
                                We are updating this collection.
                                Please contact us on WhatsApp for enquiries.
                            </p>
                        </div>
                    )}

                </main>
            </div>

            {/* PRODUCT DETAILS MODAL */}

            {selectedProduct && (
                <div
                    className="product-modal-overlay"
                    onClick={() => setSelectedProduct(null)}
                >
                    <div
                        className="product-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            className="modal-close"
                            onClick={() => setSelectedProduct(null)}
                        >
                            ×
                        </button>

                        <img
                            src={selectedProduct.image}
                            alt={selectedProduct.name}
                        />

                        <div className="modal-content">
                            <p>SHREE KRISHNA JEWELLERS</p>

                            <h2>{selectedProduct.name}</h2>

                            <span>{selectedProduct.category}</span>

                            <p>
                                Interested in this design?
                                Contact us to know the price,
                                availability and complete product details.
                            </p>

                            <button
                                className="whatsapp-btn"
                                onClick={() => sendEnquiry(selectedProduct)}
                            >
                                Enquire on WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}

export default Categories;