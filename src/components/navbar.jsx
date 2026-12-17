import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, NavLink } from "react-router-dom";

export default function Navbarr() {
  return (
    <header className="sticky-top w-100 site-header">
      <div className="topbar text-white px-4 d-none d-lg-flex justify-content-end align-items-center">
        <div className="d-flex align-items-center gap-3">
          <span>arslanmehdi866@gmail.com</span>
          <span>|</span>
          <span>0316 0486117</span>
        </div>
      </div>
      <Navbar expand="lg" collapseOnSelect className="bg-white shadow-sm site-navbar">
        <Container fluid className="px-4 px-md-5">
          <Navbar.Brand as={Link} to="/" className="navbar-brand-link">
            <img
              src="/images/logo.png"
              alt="Global Furniture logo"
              className="navbar-logo"
              fetchPriority="high"
              loading="eager"
              decoding="async"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto align-items-center gap-3 gap-lg-4 py-2 py-lg- small">
              <Nav.Link
                as={NavLink}
                to="/"
                end
                eventKey="/"
                className="links text-dark fw-medium small custom-nav-link"
              >
                HOME
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/furniture"
                eventKey="/furniture"
                className="links text-dark fw-medium small custom-nav-link"
              >
                FURNITURE
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/services"
                eventKey="/services"
                className="links text-dark fw-medium small custom-nav-link"
              >
                SERVICES
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/about"
                eventKey="/about"
                className="links text-dark fw-medium small custom-nav-link"
              >
                ABOUT US
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to="/contact"
                eventKey="/contact"
                className="links text-dark fw-medium small custom-nav-link"
              >
                CONTACT US
              </Nav.Link>
            </Nav>

            <Nav className="align-items-center mt-2 mt-lg-0 pb-2 pb-lg-0">
              <a
                href="https://wa.me/923160486117"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta-btn rounded-pill border-0 text-white text-decoration-none"
              >
                Book Consultation
              </a>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}
