import { useState } from "react";
import { Row, Col, Container } from "react-bootstrap";
import ProductCard from "../components/productscard";
import products from "../data/productData";

export default function Furniture() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { name: "Beds", image: "/images/decor3.png" },
    { name: "Sofas", image: "/images/decor.png" },
    { name: "Dining", image: "/images/decor2.png" },
    { name: "Accessories", image: "/images/decor4.png" },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-vh-100 py-2 py-md-3">
      <section className="furniture-intro text-center py-4 py-md-5 px-3">
        <h1 className="furniture-heading mt-2 mb-3">
          Designed for Living,
          <br />
          Crafted for Comfort.
        </h1>
        <p className="text-muted mx-auto furniture-subtitle">
          Discover thoughtfully crafted furniture and timeless designs that
          bring elegance, comfort, and character to every corner of your home.
        </p>
      </section>
      <section className="py-3 py-md-4">
        <Container fluid className="px-3 px-md-5">
          <Row className="g-3 g-md-4 justify-content-center">
            {categories.map((category) => (
              <Col
                lg={3}
                md={3}
                sm={6}
                xs={6}
                key={category.name}
                className="text-center"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory(category.name)}
                  className={`category-link border-0 bg-transparent p-2 ${
                    selectedCategory === category.name ? "active-category" : ""
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="rounded-circle shadow-sm category-img"
                  />
                  <h5 className="mt-3 fw-semibold">{category.name}</h5>
                </button>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="mx-md-4 my-4 p-3 p-md-4 rounded-2">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h3 className="furniture-section-heading mb-0">
            {selectedCategory === "All" ? "Our Collection" : selectedCategory}
          </h3>
          {selectedCategory !== "All" && (
            <button
              type="button"
              className="btn btn-outline-dark btn-sm rounded-pill px-3"
              onClick={() => setSelectedCategory("All")}
            >
              View All
            </button>
          )}
        </div>
        <Row className="g-3 g-md-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                fetchPriority={index < 4 ? "high" : "low"}
                loading={index < 4 ? "eager" : "lazy"}
              />
            ))
          ) : (
            <div className="no-products">
    <h4>New Products Coming Soon!</h4>
    <p>We're working on adding more beautiful furniture to our collection. Stay tuned!</p>            </div>
          )}
        </Row>
      </section>
    </div>
  );
}
