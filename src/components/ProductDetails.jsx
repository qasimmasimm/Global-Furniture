
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import products from "../data/productData";

export default function ProductDetails() {
  const { id } = useParams();
  const [selection, setSelection] = useState({ id, image: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <Container className="product-not-found d-flex flex-column align-items-center justify-content-center text-center py-5">
        <h2>Product Not Found</h2>
        <p className="text-muted mb-4">
          The product you are looking for does not exist.
        </p>
        <Link
          to="/furniture"
          className="home-btn rounded-pill text-decoration-none"
        >
          Back to Furniture
        </Link>
      </Container>
    );
  }

  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const selectedImage =
    selection.id === id && selection.image
      ? selection.image
      : images[0] || "";

  // Direct public image URL
  const imageUrl = selectedImage
    ? new URL(selectedImage, window.location.origin).href
    : "";

  const hasDiscount = product.discount > 0;

  // WhatsApp order details with clickable image URL
  const detailsLines = [
    "Hello Global Furniture, I want to order this product:",
    "",
    `Product Name: ${product.name}`,
    `Product ID: ${product.id}`,
    `Price: PKR ${product.price.toLocaleString("en-PK")}`,
    "",
    "PRODUCT IMAGE - CLICK TO VIEW:",
    imageUrl || "Image not available",
    "",
    `Product Page: ${window.location.href}`,
  ];

  const whatsappLink = `https://wa.me/923295810323?text=${encodeURIComponent(
    detailsLines.join("\n")
  )}`;

  return (
    <Container className="product-details-page py-4 py-md-5">
      <Row className="g-4">
        {/* Product Images */}
        <Col lg={7} md={6}>
          <div className="product-main-image">
            {selectedImage && (
              <img
                src={selectedImage}
                alt={product.name}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
              />
            )}
          </div>

          <div className="product-thumbnails">
            {images.slice(0, 6).map((image, index) => (
              <button
                type="button"
                key={index}
                className={`thumbnail ${
                  selectedImage === image ? "active" : ""
                }`}
                onClick={() => setSelection({ id, image })}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </Col>

        {/* Product Information */}
        <Col lg={5} md={6}>
          <div className="product-info">
            <h1 className="product-detail-name">
              {product.name}
            </h1>

            <div className="product-detail-price">
              <span>
                PKR {product.price.toLocaleString("en-PK")}
              </span>

              {product.oldPrice && (
                <del>
                  PKR {product.oldPrice.toLocaleString("en-PK")}
                </del>
              )}
            </div>

            {hasDiscount && (
              <p className="product-discount">
                {product.discount}% OFF
              </p>
            )}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-order-btn"
            >
              Inquire on WhatsApp
            </a>

            {/* Product Description */}
            <div className="product-description">
              <h4>Description</h4>

              {typeof product.description === "string" ? (
                <p>{product.description}</p>
              ) : (
                <>
                  <p className="description-intro">
                    {product.description.intro}
                  </p>

                  <div className="description-section">
                    <h5>Key Features</h5>
                    <ul>
                      {product.description.highlights.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="description-section">
                    <h5>Material & Specifications</h5>
                    <ul className="specification-list">
                      {product.description.specifications.map(
                        ([label, value], index) => (
                          <li key={index}>
                            <strong>{label}:</strong> {value}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="description-section">
                    <h5>Available Bed Sizes</h5>
                    <ul className="size-list">
                      {product.description.sizes.map(
                        ([label, value], index) => (
                          <li key={index}>
                            <strong>{label}:</strong> {value}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="description-section">
                    <h5>Available Packages</h5>
                    <ul>
                      {product.description.packages.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="description-note">
                    <strong>Customization Available</strong>
                    <p>{product.description.note}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
