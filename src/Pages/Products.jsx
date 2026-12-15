import React, { useState } from "react";
import products from "../data/Products";

const categories = [
    "All",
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

function Products() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const whatsappNumber = "91XXXXXXXXXX";

    const filteredProducts = products.filter((product) => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const sendEnquiry = (product) => {
        const imageURL = product.image.startsWith("http")
            ? product.image
            : `${window.location.origin}${product.image}`;

        const message = `Hello Shree Krishna Jewellers,

I am interested in this product.

Product: ${product.name}
Category: ${product.category}
Product Image: ${imageURL}

Please share the price and complete details.

Thank you.`;

        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    return (
        <main className="container-fluid py-5 products-page">

            {/* PAGE HEADING */}

            <div className="text-center mb-5">
                <p className="products-subtitle">OUR COMPLETE COLLECTION</p>
                <h1 className="products-title">Explore Our Products</h1>
                <p className="text-muted">
                    Discover beautiful jewellery for every occasion.
                </p>
            </div>

            {/* SEARCH */}

            <div className="row justify-content-center mb-4">
                <div className="col-md-6 col-lg-5">
                    <input
                        type="search"
                        className="form-control form-control-lg"
                        placeholder="Search jewellery..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* CATEGORY FILTERS */}

            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`btn ${
                            selectedCategory === category
                                ? "btn-dark"
                                : "btn-outline-secondary"
                        }`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* PRODUCT COUNT */}

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="products-heading">
                    {selectedCategory === "All"
                        ? "All Jewellery"
                        : selectedCategory}
                </h4>

                <span className="text-muted">
                    {filteredProducts.length} Products
                </span>
            </div>

            {/* PRODUCT GRID */}

            <div className="row g-4">

                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <div
                            className="col-12 col-sm-6 col-lg-4 col-xl-3"
                            key={product.id}
                        >
                            <div className="card h-100 product-page-card">

                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                    loading="lazy"
                                />

                                <div className="card-body text-center d-flex flex-column">

                                    <h5 className="card-title">
                                        {product.name}
                                    </h5>

                                    <p className="text-muted small">
                                        {product.category}
                                    </p>

                                    <button
                                        className="btn btn-outline-dark mt-auto"
                                        onClick={() => setSelectedProduct(product)}
                                    >
                                        View Details
                                    </button>

                                    <button
                                        className="btn btn-success mt-2"
                                        onClick={() => sendEnquiry(product)}
                                    >
                                        Enquire on WhatsApp
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-12 text-center py-5">
                        <h4>No products found</h4>
                        <p className="text-muted">
                            Try another search or category.
                        </p>
                    </div>
                )}

            </div>

            {/* PRODUCT DETAILS MODAL */}

            {selectedProduct && (
                <div
                    className="product-modal-overlay"
                    onClick={() => setSelectedProduct(null)}
                >
                    <div
                        className="product-modal"
                        onClick={(e) => e.stopPropagation()}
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
                                Contact us to know the price,
                                availability and complete details
                                of this jewellery design.
                            </p>

                            <button
                                className="btn btn-success w-100"
                                onClick={() => sendEnquiry(selectedProduct)}
                            >
                                Enquire on WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}

export default Products;