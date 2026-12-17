import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductCard from "../components/productscard";
import products from "../data/productData";

export default function Home() {
  const newArrivals = products.slice(0, 12);

  return (
    <>
      <div className="hero">
        <img
          src="/images/hero2.png"
          alt="Hero banner"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="Herobanner"
        />
        <div className="info text-dark container-fluid px-4 px-md-5">
          <div className="row justify-content-center justify-content-md-start">
            <div className="col-12 col-md-6 text-center text-md-start hero-text-container">
              <h1 className="display-4 fw-bold mb-3 hero-title font-serif">
                Thoughtful spaces for modern living
              </h1>
              <p className="lead text-muted mb-4 hero-description">
                We design minimal, functional and beautiful interiors that
                elevate the way you live.
              </p>
              <Link
                to="/furniture"
                className="px-4 py-2 rounded-pill home-btn text-decoration-none"
              >
                VIEW OUR WORK
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Links */}
      <section>
        <Row className="section1-row g-0 align-items-center">
          <Col xl={6} lg={6} md={6} sm={12} className="p-5">
            <h2 className="fw-bold mb-3 section1-title font-serif">
              Our Services, Your Vision
            </h2>

            <p className="text-muted mb-4 hero-description section-copy">
              From thoughtful space planning to elegant interior design, we
              offer tailored solutions that bring your vision to life. Discover
              our services and let us transform your space.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <Link
                to="/services"
                className="px-4 py-2 rounded-pill home-btn text-decoration-none"
              >
                EXPLORE OUR SERVICES
              </Link>

              <Link
                to="/contact"
                className="px-4 py-2 rounded-pill sec1-btn text-decoration-none"
              >
                LEARN MORE
              </Link>
            </div>
          </Col>
          <Col xl={6} lg={6} md={6} sm={12} className="h-100 d-flex">
            <img
              src="/images/topbottom.png"
              alt="Modern interior design showcase"
              fetchPriority="low"
              loading="lazy"
              decoding="async"
              className="w-100 h-100 split-section-img"
            />
          </Col>
        </Row>
      </section>

      <section>
        <Row className="section1-row g-0 align-items-center">
          <Col xl={6} lg={6} md={6} sm={12} className="h-100 d-flex">
            <img
              src="/images/center.png"
              alt="Modern interior design showcase"
              fetchPriority="low"
              loading="lazy"
              decoding="async"
              className="w-100 h-100 split-section-img"
            />
          </Col>
          <Col xl={6} lg={6} md={6} sm={12} className="p-5">
            <h2 className="fw-bold mb-3 section1-title font-serif">
              Thoughtful Details, Timeless Style
            </h2>
            <p className="text-muted mb-4 hero-description section-copy">
              From natural textures to carefully considered finishes, every
              detail is selected to bring warmth, character, and lasting beauty
              into your everyday surroundings.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Link
                to="/furniture"
                className="px-4 py-2 rounded-pill home-btn text-decoration-none"
              >
                VIEW COLLECTION
              </Link>

              <Link
                to="/contact"
                className="px-4 py-2 rounded-pill sec1-btn text-decoration-none"
              >
                LEARN MORE
              </Link>
            </div>
          </Col>
        </Row>
      </section>

      {/* Featured Products */}
      <section className="mx-md-4 my-4 p-3 p-md-4 rounded-2">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <h3 className="furniture-section-heading mb-0">New Arrivals</h3>
        </div>
        <Row className="g-3 g-md-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Row>
      </section>

      {/* CTA */}
      <div className="bottom">
        <img
          src="/images/bottom.png"
          alt="Premium furniture collection banner"
          fetchPriority="low"
          loading="lazy"
          decoding="async"
          className="bottombanner"
        />
        <div className="bottomtext">
          <div className="text-center">
            <small className="premium-label">PREMIUM COLLECTION</small>
            <h1 className="display-3 fw-semibold premium-title mb-4">
              Timeless furniture,
              <br />
              for modern living
            </h1>
            <p className="premium-subtitle mb-4">
              Thoughtfully designed pieces for your home,
              <br />
              your style, your story.
            </p>
            <Link
              to="/furniture"
              className="px-4 py-2 rounded-pill bottom-btn text-decoration-none"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
