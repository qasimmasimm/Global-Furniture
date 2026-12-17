export default function AdminProductCard() {


  return (
    <div className="gf-row-card d-flex align-items-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3 min-w-0 flex-grow-1">
        {src ? (
          <img
            src={src}
            alt={product.name}
            onError={() => setImgBroken(true)}
            className="gf-thumb"
          />
        ) : (
          <div className="gf-thumb-fallback d-flex align-items-center justify-content-center">
            <ImageIcon size={18} />
          </div>
        )}

        <div className="min-w-0 flex-grow-1">
          <div className="d-flex align-items-center gap-2 mb-0.5">
            <span className="fw-semibold small text-truncate">{product.name}</span>
            {Number(product.discountPercentage) > 0 && (
              <span className="gf-discount-pill flex-shrink-0">
                -{product.discountPercentage}%
              </span>
            )}
          </div>

          <div className="gf-price mb-1">
            Rs. {Number(product.price).toLocaleString("en-PK")}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-1.5">
            {product.Categories?.map((cat) => (
              <span key={cat} className="gf-chip">
                {cat}
              </span>
            ))}
            {product.sizes?.length > 0 && (
              <span className="text-muted" style={{ fontSize: "0.72rem" }}>
                · {product.sizes.join(", ")}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={onEdit}
          title="Edit piece"
          aria-label={`Edit ${product.name}`}
          className="btn btn-sm btn-outline-secondary border-0 gf-icon-btn"
        >
          <PencilSquare size={15} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          title="Delete piece"
          aria-label={`Delete ${product.name}`}
          className="btn btn-sm btn-outline-danger border-0 gf-icon-btn"
        >
          <Trash3 size={15} />
        </button>
      </div>
    </div>
  );
}