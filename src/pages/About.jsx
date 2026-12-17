import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

export default function About() {
  return (
    <div className="min-vh-100 py-2 py-md-3">
      <section className="furniture-intro text-center py-4 py-md-5 px-3">
        <h1 className="furniture-heading mb-3">
          Creating Spaces,
          <br />
          Defining Comfort.
        </h1>
        <p className="text-muted mx-auto furniture-subtitle mb-0">
          Welcome to Global Furniture, where elegant designs meet everyday
          comfort. We bring you thoughtfully selected furniture and personalized
          solutions to make your home feel truly yours.
        </p>
      </section>

      <section className="py-4 py-lg-5">
        <Container>
          <Row className="align-items-center g-4 g-lg-5">
            <Col lg={6}>
              <img
                src="/images/furniture.png"
                alt="Elegant furniture and modern living room"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-100 about-feature-img"
              />
            </Col>
            <Col lg={6}>
              <h2 className="display-5 fw-semibold premium-title mb-4">
                Welcome to Global Furniture
              </h2>
              <p className="text-muted lh-lg">
                At Global Furniture, we believe furniture is more than just
                something you place in a room. It is an essential part of
                creating a comfortable and welcoming environment.
              </p>
              <p className="text-muted lh-lg">
                Based in Lahore, Pakistan, we offer furniture solutions for
                homes and offices, combining elegant designs with practical
                functionality. From sofas and beds to dining tables, wardrobes
                and office furniture, we help you find pieces that suit your
                lifestyle.
              </p>
              <p className="text-muted lh-lg mb-4">
                We also welcome custom furniture orders, allowing customers to
                personalize designs, dimensions, colors and finishes according
                to their preferences.
              </p>
              <Link
                to="/furniture"
                className="btn home-btn rounded-pill px-4 py-2"
              >
                Explore Furniture
                <ArrowRightIcon className="btn-arrow-icon" />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container className="py-lg-4">
          <Row className="align-items-center g-4 g-lg-5">
            <Col lg={6} className="order-lg-2">
              <img
                src="/images/topbottom.png"
                alt="Custom designed furniture"
                fetchPriority="low"
                loading="lazy"
                decoding="async"
                className="w-100 about-feature-img-sm"
              />
            </Col>
            <Col lg={6} className="order-lg-1">
              <h2 className="display-5 fw-semibold premium-title mb-4">
                Furniture That Reflects Your Style
              </h2>
              <p className="text-muted lh-lg">
                Every space is different, and your furniture should reflect your
                individual preferences. That's why we offer customization options
                to help you create furniture that feels right for you.
              </p>
              <p className="text-muted lh-lg mb-4">
                Choose your preferred dimensions, colors, materials and finishes
                to personalize your furniture and make your ideas a reality.
              </p>
              <Link
                to="/services"
                className="btn home-btn rounded-pill px-4 py-2"
              >
                Discover Our Services
                <ArrowRightIcon className="btn-arrow-icon" />
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <h2 className="display-5 fw-semibold premium-title mb-3">
                Visit Global Furniture
              </h2>
              <p className="text-muted lh-lg mb-4">
                Looking for furniture that matches your style? Visit us in
                Lahore or get in touch with our team to discuss your furniture
                requirements and customization ideas.
              </p>
              <div className="d-flex align-items-start gap-3 mb-4">
                <MapPinIcon className="about-info-icon" />
                <div>
                  <h3 className="h6 fw-semibold mb-1">Our Location</h3>
                  <p className="text-muted mb-0">
                    80 Feet Road, Margzar Colony, Sabzazar, Lahore, Pakistan.
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-start gap-3 mb-4">
                <PhoneIcon className="about-info-icon" />

                <div>
                  <h3 className="h6 fw-semibold mb-1">Contact Number</h3>
                  <a
                    href="tel:03160486117"
                    className="text-muted text-decoration-none"
                  >
                    0316 0486117
                  </a>
                </div>
              </div>
              <Link
                to="/contact"
                className="btn home-btn rounded-pill px-4 py-2"
              >
                Get In Touch
                <ArrowRightIcon className="btn-arrow-icon" />
              </Link>
            </Col>
            <Col lg={6}>
              <div className="w-100 overflow-hidden about-map-box">
                <iframe
                  title="Global Furniture Location"
                  src="https://www.google.com/maps?q=Sabzazar,Lahore,Pakistan&output=embed"
                  width="100%"
                  height="100%"
                  className="about-map-frame"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="position-relative overflow-hidden">
        <img
          src="/images/servicesbottom.png"
          alt="Beautiful modern furniture interior"
          fetchPriority="low"
          loading="lazy"
          decoding="async"
          className="w-100 cta-banner-img"
        />
        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center banner-overlay-teal">
          <Container>
            <Row>
              <Col lg={6} className="text-white">
                <h2 className="display-5 fw-semibold mb-3">
                  Let's Make Your Space
                  <br />
                  Feel Like Home.
                </h2>

                <p className="lh-lg mb-4">
                  Explore our furniture collection or talk to us about creating
                  something personalized for you.
                </p>
                <Link
                  to="/furniture"
                  className="btn bg-white text-dark rounded-pill px-4 py-2"
                >
                  Explore Collection
                  <ArrowRightIcon className="btn-arrow-icon" />
                </Link>
              </Col>
            </Row>
          </Container>
        </div>
      </section>
    </div>
  );
}
