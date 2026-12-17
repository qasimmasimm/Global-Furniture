import { useState, useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import AdminProductCard from "./components/productcard";
import {
  PlusLg,
  BoxArrowRight,
  Image as ImageIcon,
} from "react-bootstrap-icons";

import { UserContext } from "../context/UserContext";
import { ProductsContext } from "../context/ProductContext";


const SIZES_LIST = ["S", "M", "L", "XL"];
const CATEGORIES_LIST = ["Beds", "Sofas", "Dining", "Accessories"];


export default function Dashboard() {
  const { logout } = useContext(UserContext);
  const {
    products,
    totalProducts,
    loading,
    loadingMore,
    hasMore,
    refreshProducts,
    API_URL
  } = useContext(ProductsContext);

  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      const result = await logout();
      if (result) {
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
  };

  const handleAddProduct = async (formData) => {
    setServerError("");
    setSuccessMessage("");

    if (!selectedFiles.length) {
      setServerError("Please select at least one product image.");
      return;
    }
    if (selectedFiles.length > 6) {
      setServerError("You can upload up to 6 images per product.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", formData.name.trim());
      payload.append("price", String(Number(formData.price)));
      payload.append("description", formData.description.trim());
      payload.append("sizes", JSON.stringify(formData.sizes));
      payload.append("Categories", JSON.stringify(formData.Categories));
      payload.append(
        "discountPercentage",
        String(Number(formData.discountPercentage || 0)),
      );

      selectedFiles.forEach((file) => {
        payload.append("imgs", file);
      });

      const response = await fetch(`${API_URL}/api/v1/product/create`, {
        method: "POST",
        credentials: "include",
        body: payload,
      });

      const text = await response.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error("Server returned an invalid response.");
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to create product.");
      }

      setSuccessMessage(data.message || "Piece added to catalog.");
      reset({
        name: "",
        price: "",
        description: "",
        sizes: ["S", "M", "L", "XL"],
        Categories: [],
        discountPercentage: 0,
      });
      setSelectedFiles([]);
      const fileInput = document.getElementById("product-imgs-input");
      if (fileInput) fileInput.value = "";

      await refreshProducts();
    } catch (error) {
      console.error("Add product error:", error);
      setServerError(error.message || "Unable to connect to the server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="gf-page vh-100 d-flex flex-column overflow-hidden">
      <header className="gf-header-wrap flex-shrink-0">
        <div className="gf-top-strip d-flex justify-content-between align-items-center px-3 px-md-5 py-1">
          <span className="gf-strip-text d-none d-sm-inline">
            Thoughtful Spaces · Studio Management
          </span>
          <div className="d-flex align-items-center gap-3 ms-auto gf-strip-text">
            <span>{totalProducts} Catalog Pieces</span>
            <span className="opacity-50">|</span>
            <Link to="/" className="gf-strip-link">
              View Storefront
            </Link>
          </div>
        </div>
        <div className="gf-main-nav d-flex justify-content-between align-items-center px-3 px-md-5 py-2.5 bg-white">
          <div className="d-flex align-items-center gap-2.5">
            <span className="gf-serif gf-brand-title">Global Furniture</span>
            <span className="gf-studio-tag">Studio</span>
          </div>
          <nav className="d-none d-md-flex align-items-center gap-4">
            <span className="gf-nav-item active">CATALOG</span>
            <Link to="/" className="gf-nav-item">
              STOREFRONT
            </Link>
          </nav>
          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutLoading}
            className="btn gf-btn-primary d-inline-flex align-items-center gap-2 px-3.5 py-1.5"
          >
            <BoxArrowRight size={14} />
            <span>{logoutLoading ? "Signing out..." : "Logout"}</span>
          </button>
        </div>
      </header>
      <main className="flex-grow-1 overflow-hidden p-3 p-md-4">
        <div className="row g-3 g-lg-4 h-100">
          <div className="col-lg-5 h-100">
            <section className="gf-panel h-100 overflow-auto p-3 p-md-4">
              <div className="gf-section-head">
                <h1 className="gf-serif h5 mb-1" style={{ color: "#123847" }}>
                  Add Piece
                </h1>
                <p className="text-muted small mb-0">
                  Add a new furniture piece to the collection.
                </p>
              </div>
              {serverError && (
                <div className="alert alert-danger py-2 px-3 small mb-3 rounded-2">
                  {serverError}
                </div>
              )}
              {successMessage && (
                <div className="alert alert-success py-2 px-3 small mb-3 rounded-2">
                  {successMessage}
                </div>
              )}
              <form onSubmit={handleSubmit(handleAddProduct)} noValidate>
                <div className="gf-field-group">
                  <label className="gf-label">
                    Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control gf-input ${errors.name ? "is-invalid" : ""}`}
                    {...register("name", {
                      required: "Title is required",
                      minLength: { value: 3, message: "At least 3 characters" },
                      maxLength: {
                        value: 100,
                        message: "At most 100 characters",
                      },
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback d-block small">
                      {errors.name.message}
                    </div>
                  )}
                </div>
                <div className="row g-3 gf-field-group">
                  <div className="col-7">
                    <label className="gf-label">
                      Price (PKR) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      className={`form-control gf-input ${
                        errors.price ? "is-invalid" : ""
                      }`}
                      {...register("price", {
                        required: "Price is required",
                        valueAsNumber: true,
                        min: { value: 1, message: "Must be greater than 0" },
                      })}
                    />
                    {errors.price && (
                      <div className="invalid-feedback d-block small">
                        {errors.price.message}
                      </div>
                    )}
                  </div>
                  <div className="col-5">
                    <label className="gf-label">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className={`form-control gf-input ${
                        errors.discountPercentage ? "is-invalid" : ""
                      }`}
                      {...register("discountPercentage", {
                        valueAsNumber: true,
                        min: { value: 0, message: "0% min" },
                        max: { value: 100, message: "100% max" },
                      })}
                    />
                  </div>
                </div>
                <div className="gf-field-group">
                  <label className="gf-label">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    rows="2"
                    className={`form-control gf-input ${
                      errors.description ? "is-invalid" : ""
                    }`}
                    {...register("description", {
                      required: "Description is required",
                      minLength: {
                        value: 10,
                        message: "At least 10 characters",
                      },
                      maxLength: {
                        value: 2000,
                        message: "At most 2000 characters",
                      },
                    })}
                  />
                  {errors.description && (
                    <div className="invalid-feedback d-block small">
                      {errors.description.message}
                    </div>
                  )}
                </div>
                <div className="gf-field-group">
                  <label className="gf-label">
                    Sizes <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex flex-wrap gap-3">
                    {SIZES_LIST.map((size) => (
                      <div className="form-check" key={size}>
                        <input
                          type="checkbox"
                          id={`create-size-${size}`}
                          value={size}
                          className="form-check-input"
                          {...register("sizes", {
                            validate: (val) =>
                              val?.length > 0 || "Select at least one size",
                          })}
                        />
                        <label
                          htmlFor={`create-size-${size}`}
                          className="form-check-label small"
                        >
                          {size}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.sizes && (
                    <div className="text-danger small mt-1">
                      {errors.sizes.message}
                    </div>
                  )}
                </div>
                <div className="gf-field-group">
                  <label className="gf-label">
                    Categories <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex flex-wrap gap-3">
                    {CATEGORIES_LIST.map((cat) => (
                      <div className="form-check" key={cat}>
                        <input
                          type="checkbox"
                          id={`create-cat-${cat}`}
                          value={cat}
                          className="form-check-input"
                          {...register("Categories", {
                            validate: (val) =>
                              val?.length > 0 || "Select at least one category",
                          })}
                        />
                        <label
                          htmlFor={`create-cat-${cat}`}
                          className="form-check-label small"
                        >
                          {cat}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.Categories && (
                    <div className="text-danger small mt-1">
                      {errors.Categories.message}
                    </div>
                  )}
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="product-imgs-input"
                    className="gf-label d-flex align-items-center gap-1.5"
                  >
                    <ImageIcon size={13} />
                    <span>Images (1–6, max 2MB each) *</span>
                  </label>
                  <input
                    id="product-imgs-input"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleFileChange}
                    className="form-control gf-input"
                  />
                  {selectedFiles.length > 0 && (
                    <div className="form-text small">
                      {selectedFiles.length} image(s) ready
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn gf-btn-primary w-100 d-inline-flex justify-content-center align-items-center gap-2"
                >
                  <PlusLg size={14} />
                  <span>{submitting ? "Adding..." : "Add Piece"}</span>
                </button>
              </form>
            </section>
          </div>
          <div className="col-lg-7 h-100">
            <section className="gf-panel h-100 d-flex flex-column overflow-hidden p-3 p-md-4">
              <div className="gf-section-head d-flex justify-content-between align-items-end flex-shrink-0">
                <div>
                  <h2 className="gf-serif h5 mb-1" style={{ color: "#123847" }}>
                    Collection
                  </h2>
                  <p className="text-muted small mb-0">
                    {totalProducts} {totalProducts === 1 ? "piece" : "pieces"}{" "}
                    available
                  </p>
                </div>
              </div>
              <div
                className="flex-grow-1 overflow-auto pe-1"
                onScroll={handleProductScroll}
              >
                {loading && products.length === 0 ? (
                  <div className="text-center py-5 text-muted small">
                    <div className="spinner-border spinner-border-sm me-2" />
                    Loading collection...
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="small fw-medium mb-1">No pieces yet</p>
                    <small className="text-muted">
                      Add a piece using the form on the left.
                    </small>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-2.5">
                    {products.map((product) => (
                      <AdminProductCard
                        key={product._id}
                        product={product}
                        onEdit={() => openEditModal(product)}
                      />
                    ))}
                  </div>
                )}
                {loadingMore && (
                  <div className="text-center py-3 text-muted small">
                    <div className="spinner-border spinner-border-sm me-2" />
                    Loading more...
                  </div>
                )}
                {!hasMore && products.length > 0 && (
                  <p className="text-center text-muted small mt-3 mb-0">
                    All pieces displayed
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
