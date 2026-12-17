import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <Container fluid className="px-4 px-lg-5">
        <Row className="py-5">
          <Col lg={3} md={6} className="mb-5 mb-lg-0">
            <small className="eyebrow">OUR COMMITMENT</small>
            <h2 className="footer-heading mt-3 mb-0">
              We're a search
              <br />
              for better living
            </h2>
          </Col>
          <Col lg={2} md={6} className="border-start ps-lg-4 mb-5 mb-lg-0">
            <div className="d-flex flex-column gap-2 fw-semibold">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/shipping-policy">Shipping Policy</Link>
              <Link to="/terms-conditions">Terms &amp; Conditions</Link>
            </div>
          </Col>
          <Col lg={4} md={6} className="border-start ps-lg-4 mb-5 mb-lg-0">
            <p className="footer-text mb-0">
              We believe in creating a home that feels good, looks beautiful and
              lasts. Our pieces are chosen with care for quality, people and the
              planet.
            </p>
          </Col>
          <Col lg={3} md={6} className="border-start ps-lg-4">
            <small className="eyebrow">STAY IN TOUCH</small>
            <p className="footer-text mt-3">
              Be the first to know about new arrivals, exclusive offers and
              inspiration.
            </p>

            <a
              href="https://wa.me/923160486117?text=Hi%20Global%20Furniture!%20I%27d%20love%20to%20join%20your%20community.%20Please%20keep%20me%20updated%20with%20your%20latest%20collections%2C%20design%20inspiration%2C%20and%20exclusive%20offers."
              target="_blank"
              rel="noopener noreferrer"
              className="join-btn text-decoration-none text-light"
            >
              Join Our Community
              <ArrowRightIcon />
            </a>
          </Col>
        </Row>
        <Row className="border-top py-4 align-items-center">
          <Col lg={8} className="mb-3 mb-lg-0">
            <Link to="/" className="footer-logo">
              GF
            </Link>
            <span className="mx-3 footer-divider">|</span>
            <small className="footer-tagline">
              Designed &amp; Developed by{" "}
              <a
                href="https://oak-bytes.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="fw-semibold small"
              >
                Oak &amp; Bytes
              </a>
            </small>
          </Col>
          <Col lg={4}>
            <div className="d-flex align-items-center justify-content-lg-end gap-3">
              <small className="eyebrow mb-0">FOLLOW US</small>
              <div className="d-flex gap-3">
                <a
                  href="https://www.instagram.com/globl_furniture/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Global Furniture Instagram"
                >
                  <FaInstagram className="social-icon" />
                </a>
                <a
                  href="https://www.facebook.com/people/Global-furniture/61583635678116/?locale=fr_FR#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Global Furniture Facebook"
                >
                  <FaFacebookF className="social-icon" />
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
