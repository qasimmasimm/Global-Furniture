import { Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ProductCard({
  product,
  fetchPriority = "low",
  loading = "lazy",
}) {
  return (
    <Col xs={12} sm={6} lg={3}>
      <Link
        to={`/furniture/product/${product.id}`}
        className="text-decoration-none text-dark d-block h-100"
      >
        <div className="furniture-card bg-white h-100">
          <div className="position-relative">
            <img
              src={product.images?.[0] || product.image}
              alt={product.name}
              fetchPriority={fetchPriority}
              loading={loading}
              decoding="async"
              className="w-100 product-card-img"
            />
            {product.discount > 0 && (
              <small className="discount-badge bg-danger text-light position-absolute top-0 end-0 m-2 px-2 py-1 d-flex align-items-center justify-content-center rounded-1 fw-lighter">
                {product.discount}% OFF
              </small>
            )}
          </div>
          <article className="p-2 p-md-3">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <small className="fw-semibold">PKR:</small>
              <span className="fw-bold">
                {product.price.toLocaleString("en-PK")}
              </span>
              {product.oldPrice && (
                <small className="text-decoration-line-through text-muted">
                  {product.oldPrice.toLocaleString("en-PK")}
                </small>
              )}
            </div>
            <span className="d-block fw-semibold mt-1">{product.name}</span>
          </article>
        </div>
      </Link>
    </Col>
  );
}
