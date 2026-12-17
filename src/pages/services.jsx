import { Row, Col, Container, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  PencilSquareIcon,
  SwatchIcon,
  ArrowsPointingOutIcon,
  Squares2X2Icon,
  PaintBrushIcon,
  ArrowRightIcon,
  HomeModernIcon,
} from "@heroicons/react/24/outline";

export default function Services() {
  const services = [
    {
      title: "Custom Furniture Design",
      text: "Turn your ideas into reality with furniture designs tailored to your personal taste and requirements.",
      icon: PencilSquareIcon,
    },
    {
      title: "Material & Fabric Selection",
      text: "Choose from different materials, fabrics and upholstery options to create your preferred look.",
      icon: SwatchIcon,
    },
    {
      title: "Size & Dimension Adjustments",
      text: "Customize furniture dimensions to fit your available space and everyday requirements.",
      icon: ArrowsPointingOutIcon,
    },
    {
      title: "Color & Finish Customization",
      text: "Personalize colors, wood finishes and details to complement your preferred style.",
      icon: PaintBrushIcon,
    },
    {
      title: "Personalized Furniture",
      text: "Add unique touches and details to make your furniture reflect your individual preferences.",
      icon: Squares2X2Icon,
    },
    {
      title: "Made-to-Order Furniture",
      text: "Get furniture crafted according to your selected specifications, design and requirements.",
      icon: HomeModernIcon,
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Share Your Ideas",
      text: "Tell us about your preferred furniture style, requirements and customization ideas.",
    },
    {
      number: "02",
      title: "Choose Your Details",
      text: "Select your preferred dimensions, materials, fabrics, colors and finishes.",
    },
    {
      number: "03",
      title: "Custom Crafting",
      text: "Our team brings your selected design to life with attention to detail and quality craftsmanship.",
    },
    {
      number: "04",
      title: "Delivery & Enjoy",
      text: "Receive your customized furniture and enjoy a piece made to suit your preferences.",
    },
  ];

  return (
    <div className="min-vh-100 py-2 py-md-3">
      <section className="furniture-intro text-center py-4 py-md-5 px-3">
        <h1 className="furniture-heading mb-3">
          Complete Furniture Solutions,
          <br />
          Designed Around You.
        </h1>

        <p className="text-muted mx-auto furniture-subtitle mb-0">
          From carefully crafted furniture to personalized customization, we
          bring together quality, functionality and timeless design to create
          pieces you'll love.
        </p>
      </section>

      <section className="py-4 py-lg-5">
        <Container>
          <Row className="align-items-end mb-4">
            <Col lg={6}>
              <h2 className="display-5 fw-semibold premium-title mb-0">
                Our Customization Services
              </h2>
            </Col>

            <Col lg={5} className="ms-auto mt-3 mt-lg-0">
              <p className="text-muted lh-lg mb-0">
                Make every piece uniquely yours. From custom dimensions to
                personalized fabrics and finishes, we create furniture that
                perfectly matches your style and needs.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Col lg={4} md={6} key={index}>
                  <Card className="h-100 border-0 bg-light rounded-0 p-4 servicescard">
                    <div className="d-flex align-items-center justify-content-center bg-white rounded-circle mb-4 service-icon-box">
                      <Icon className="service-icon" />
                    </div>

                    <h3 className="h4 fw-semibold mb-3">{service.title}</h3>

                    <p className="text-muted lh-lg mb-4">{service.text}</p>

                    <Link
                      to="/contact"
                      className="text-decoration-none fw-semibold small mt-auto brand-text"
                    >
                      Learn More
                      <ArrowRightIcon className="btn-arrow-icon-sm" />
                    </Link>
                  </Card>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={4} className="mb-4 mb-lg-0">
              <h2 className="display-6 fw-semibold premium-title mt-0">
                Your Ideas,
                <br />
                Our Craftsmanship
              </h2>

              <p className="text-muted lh-lg">
                Getting your dream furniture is simple. Share your preferences,
                customize the details and let us create a piece that feels truly
                yours.
              </p>

              <Link
                to="/contact"
                className="btn home-btn rounded-pill px-4 py-2"
              >
                Customize Your Furniture
                <ArrowRightIcon className="btn-arrow-icon" />
              </Link>
            </Col>

            <Col lg={8}>
              <Row className="g-4">
                {steps.map((step) => (
                  <Col md={6} key={step.number}>
                    <div className="border-top pt-4">
                      <span className="badge rounded-circle bg-white text-dark p-3 mb-3">
                        {step.number}
                      </span>

                      <h4 className="h5 fw-semibold">{step.title}</h4>

                      <p className="text-muted small lh-lg mb-0">{step.text}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="position-relative overflow-hidden">
        <img
          src="/images/servicesbottom.png"
          alt="Elegant modern furniture interior"
          fetchPriority="low"
          loading="lazy"
          decoding="async"
          className="w-100 cta-banner-img"
        />

        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center banner-overlay-dark">
          <Container>
            <Row>
              <Col lg={6} className="text-white">
                <h2 className="display-5 fw-semibold mt-0 mb-3">
                  Your Dream Furniture
                  <br />
                  Starts With an Idea
                </h2>

                <p className="lh-lg mb-4">
                  Tell us what you have in mind. Our team is ready to help you
                  create furniture that reflects your style, space and
                  preferences.
                </p>

                <Link
                  to="/contact"
                  className="btn bg-white text-dark rounded-pill px-4 py-2"
                >
                  Contact Us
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
