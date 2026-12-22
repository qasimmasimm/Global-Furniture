// import { useState, useContext } from "react";
// import { useForm } from "react-hook-form";
// import { UserContext } from "../context/UserContext";
// import { ProductsContext } from "../context/ProductContext";
// import AdminProductCard from "./components/productcard";
// import { ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";
// const SIZES_LIST = ["S", "M", "L", "XL"];
// const CATEGORIES_LIST = ["Beds", "Sofas", "Dining", "Accessories"];

// const BRAND = {
//   cardBg: "#FFFFFF",
//   deepTeal: "#143742",
//   tealAccent: "#1F5464",
//   ink: "#162429",
//   muted: "#5C6F75",
//   border: "#DCE6E9",
// };

// export default function Dashboard() {
//   const { logout } = useContext(UserContext);
//   const { products, totalProducts, loading, refreshProducts, API_URL } =
//     useContext(ProductsContext);

//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const [submitting, setSubmitting] = useState(false);
//   const [serverError, setServerError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       name: "",
//       price: "",
//       description: "",
//       size: "",
//       category: "",
//       discountPercentage: 0,
//     },
//   });

//   const discountedCount =
//     products?.filter((p) => Number(p?.discountPercentage) > 0).length || 0;

//   const handleAddProduct = async (formData) => {
//     setServerError("");
//     setSuccessMessage("");
//     if (!selectedFiles.length) {
//       setServerError("Please select at least one product image.");
//       return;
//     }
//     if (selectedFiles.length > 6) {
//       setServerError("You can upload a maximum of 6 images.");
//       return;
//     }
//     setSubmitting(true);
//     try {
//       const formdata = new FormData();
//       formdata.append("name", formData.name.trim());
//       formdata.append("price", String(formData.price));
//       formdata.append("description", formData.description.trim());
//       formdata.append("size", formData.size);
//       formdata.append("category", formData.category);
//       formdata.append(
//         "discountPercentage",
//         String(formData.discountPercentage || 0),
//       );
//       selectedFiles.forEach((file) => {
//         formdata.append("imgs", file);
//       });

//       const response = await fetch(`${API_URL}/api/v1/product/create`, {
//         method: "POST",
//         credentials: "include",
//         body: formdata,
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         throw new Error(data.message || "Failed to create product.");
//       }
//       setSuccessMessage(data.message || "Product created successfully.");
//       reset();
//       setSelectedFiles([]);
//       const fileInput = document.getElementById("product-images");
//       if (fileInput) {
//         fileInput.value = "";
//       }
//       await refreshProducts();
//     } catch (error) {
//       console.error("Create product error:", error);
//       setServerError(error.message || "Unable to connect to the server.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleDeleteProduct = async (id) => {
//     const response = await fetch(`${API_URL}/api/v1/product/delete/${id}`, {
//       method: "DELETE",
//       credentials: "include",
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Failed to delete product.");
//     }

//     await refreshProducts();
//   };

//   const handleUpdateProduct = async (id, formData) => {
//     const response = await fetch(`${API_URL}/api/v1/product/update/${id}`, {
//       method: "PUT",
//       credentials: "include",
//       body: formData,
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Failed to update product.");
//     }

//     await refreshProducts();
//   };

//   return (
//     <div className="min-vh-100 d-flex flex-column bg-light text-body">
//       <div
//         className="w-100 px-4 py-1 d-flex justify-content-between align-items-center small"
//         style={{ backgroundColor: BRAND.deepTeal, color: "#E3EFF2" }}
//       >
//         <span>Global Furniture · Admin Workspace</span>
//         <span>
//           {new Date().toLocaleDateString("en-US", {
//             weekday: "long",
//             year: "numeric",
//             month: "long",
//             day: "numeric",
//           })}
//         </span>
//       </div>
//       <header className="px-4 py-3 d-flex flex-wrap justify-content-between align-items-center gap-3 bg-white border-bottom">
//         <div className="d-flex align-items-center gap-3">
//           <div>
//             <h1
//               className="h4 mb-0 fw-normal"
//               style={{
//                 fontFamily: "Georgia, 'Times New Roman', serif",
//                 color: BRAND.ink,
//               }}
//             >
//               Welcome, Admin
//             </h1>
//             <small style={{ color: BRAND.muted }}>
//               Manage your product collection · Thoughtful spaces for modern
//               living
//             </small>
//           </div>
//         </div>
// <div className="d-flex align-items-center gap-2">
//   <button
//     type="button"
//     className="btn btn-sm rounded-circle p-2 bg-white text-danger border-0"
//     onClick={logout}
//     title="Logout"
//     aria-label="Logout"
//   >
//     <ArrowLeftStartOnRectangleIcon style={{ width: 20, height: 20 }} />
//   </button>
// </div>
//       </header>
//       <main className="container-fluid px-4 py-4 flex-grow-1">
//         <div className="row g-4 align-items-start">
//           <section className="col-12 col-lg-7">
//             <div
//               className="p-4 rounded-3"
//               style={{
//                 backgroundColor: BRAND.cardBg,
//                 border: `1px solid ${BRAND.border}`,
//               }}
//             >
//               <div
//                 className="d-flex justify-content-between align-items-center pb-3 mb-3"
//                 style={{ borderBottom: `1px solid ${BRAND.border}` }}
//               >
//                 <div>
//                   <h2
//                     className="h5 mb-0 fw-normal"
//                     style={{
//                       fontFamily: "Georgia, 'Times New Roman', serif",
//                       color: BRAND.ink,
//                     }}
//                   >
//                     Products
//                   </h2>
//                   <small style={{ color: BRAND.muted }}>
//                     {totalProducts} products available
//                   </small>
//                 </div>
//                 <span
//                   className="badge rounded-pill px-3 py-2"
//                   style={{
//                     backgroundColor: BRAND.tealMist,
//                     color: BRAND.deepTeal,
//                   }}
//                 >
//                   Catalog
//                 </span>
//               </div>

//               {loading && products.length === 0 ? (
//                 <div className="text-center py-5">
//                   <div
//                     className="spinner-border spinner-border-sm"
//                     style={{ color: BRAND.deepTeal }}
//                   />
//                   <p className="small mt-2 mb-0" style={{ color: BRAND.muted }}>
//                     Loading products...
//                   </p>
//                 </div>
//               ) : products?.length > 0 ? (
//                 <div>
//                   {products.map((product) => (
//                     <AdminProductCard
//                       key={product._id}
//                       product={product}
//                       API_URL={API_URL}
//                       onDelete={handleDeleteProduct}
//                       onUpdate={handleUpdateProduct}
//                     />
//                   ))}
//                 </div>
//               ) : (
//                 <div
//                   className="text-center py-5 rounded-3"
//                   style={{
//                     backgroundColor: BRAND.pageBg,
//                     border: `1px dashed ${BRAND.border}`,
//                   }}
//                 >
//                   <p className="mb-0 small" style={{ color: BRAND.muted }}>
//                     No products available.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </section>

//           {/* Right Column: Create Product Form */}
//           <section className="col-12 col-lg-5">
//             <div
//               className="p-4 rounded-3"
//               style={{
//                 backgroundColor: BRAND.cardBg,
//                 border: `1px solid ${BRAND.border}`,
//               }}
//             >
//               <div
//                 className="pb-3 mb-3"
//                 style={{ borderBottom: `1px solid ${BRAND.border}` }}
//               >
//                 <h2
//                   className="h5 mb-1 fw-normal"
//                   style={{
//                     fontFamily: "Georgia, 'Times New Roman', serif",
//                     color: BRAND.ink,
//                   }}
//                 >
//                   Add Product
//                 </h2>
//                 <small style={{ color: BRAND.muted }}>
//                   Add a new product to your collection.
//                 </small>
//               </div>

//               {serverError && (
//                 <div className="alert alert-danger py-2 small">
//                   {serverError}
//                 </div>
//               )}

//               {successMessage && (
//                 <div
//                   className="alert py-2 small"
//                   style={{
//                     backgroundColor: BRAND.tealMist,
//                     color: BRAND.deepTeal,
//                     border: `1px solid ${BRAND.heroAqua}`,
//                   }}
//                 >
//                   {successMessage}
//                 </div>
//               )}

//               <form onSubmit={handleSubmit(handleAddProduct)} noValidate>
//                 <div className="row g-3">
//                   <div className="col-12">
//                     <label
//                       className="form-label small fw-medium mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Product Name *
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter product name"
//                       className={`form-control ${
//                         errors.name ? "is-invalid" : ""
//                       }`}
//                       style={{
//                         borderColor: BRAND.border,
//                         color: BRAND.ink,
//                       }}
//                       {...register("name", {
//                         required: "Product name is required",
//                         minLength: {
//                           value: 3,
//                           message: "Name must be at least 3 characters",
//                         },
//                         maxLength: {
//                           value: 25,
//                           message: "Name cannot exceed 25 characters",
//                         },
//                       })}
//                     />
//                     {errors.name && (
//                       <small className="text-danger">
//                         {errors.name.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-6">
//                     <label
//                       className="form-label small fw-medium mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Price *
//                     </label>
//                     <input
//                       type="number"
//                       min="1"
//                       placeholder="Enter price"
//                       className={`form-control ${
//                         errors.price ? "is-invalid" : ""
//                       }`}
//                       style={{
//                         borderColor: BRAND.border,
//                         color: BRAND.ink,
//                       }}
//                       {...register("price", {
//                         required: "Price is required",
//                         valueAsNumber: true,
//                         min: {
//                           value: 1,
//                           message: "Price must be greater than 0",
//                         },
//                       })}
//                     />
//                     {errors.price && (
//                       <small className="text-danger">
//                         {errors.price.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-6">
//                     <label
//                       className="form-label small fw-medium mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Discount (%)
//                     </label>
//                     <input
//                       type="number"
//                       min="0"
//                       max="100"
//                       placeholder="0"
//                       className={`form-control ${
//                         errors.discountPercentage ? "is-invalid" : ""
//                       }`}
//                       style={{
//                         borderColor: BRAND.border,
//                         color: BRAND.ink,
//                       }}
//                       {...register("discountPercentage", {
//                         valueAsNumber: true,
//                         min: { value: 0, message: "Minimum discount is 0%" },
//                         max: {
//                           value: 100,
//                           message: "Maximum discount is 100%",
//                         },
//                       })}
//                     />
//                     {errors.discountPercentage && (
//                       <small className="text-danger">
//                         {errors.discountPercentage.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-12">
//                     <label
//                       className="form-label small fw-medium mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Description *
//                     </label>
//                     <textarea
//                       rows="3"
//                       placeholder="Enter product description"
//                       className={`form-control ${
//                         errors.description ? "is-invalid" : ""
//                       }`}
//                       style={{
//                         borderColor: BRAND.border,
//                         color: BRAND.ink,
//                       }}
//                       {...register("description", {
//                         required: "Description is required",
//                         minLength: {
//                           value: 10,
//                           message: "Description must be at least 10 characters",
//                         },
//                         maxLength: {
//                           value: 2000,
//                           message: "Description cannot exceed 2000 characters",
//                         },
//                       })}
//                     />
//                     {errors.description && (
//                       <small className="text-danger">
//                         {errors.description.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-12">
//                     <label
//                       className="form-label small fw-medium d-block mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Product Size *
//                     </label>
//                     <div className="d-flex flex-wrap gap-3">
//                       {SIZES_LIST.map((size) => (
//                         <label
//                           key={size}
//                           className="form-check small"
//                           style={{ color: BRAND.ink }}
//                         >
//                           <input
//                             type="radio"
//                             value={size}
//                             className="form-check-input"
//                             {...register("size", {
//                               required: "Please select a size",
//                             })}
//                           />
//                           <span className="form-check-label ms-1">{size}</span>
//                         </label>
//                       ))}
//                     </div>
//                     {errors.size && (
//                       <small className="text-danger">
//                         {errors.size.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-12">
//                     <label
//                       className="form-label small fw-medium d-block mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Product Category *
//                     </label>
//                     <div className="d-flex flex-wrap gap-3">
//                       {CATEGORIES_LIST.map((category) => (
//                         <label
//                           key={category}
//                           className="form-check small"
//                           style={{ color: BRAND.ink }}
//                         >
//                           <input
//                             type="radio"
//                             value={category}
//                             className="form-check-input"
//                             {...register("category", {
//                               required: "Please select a category",
//                             })}
//                           />
//                           <span className="form-check-label ms-1">
//                             {category}
//                           </span>
//                         </label>
//                       ))}
//                     </div>
//                     {errors.category && (
//                       <small className="text-danger">
//                         {errors.category.message}
//                       </small>
//                     )}
//                   </div>

//                   <div className="col-12">
//                     <label
//                       className="form-label small fw-medium mb-1"
//                       style={{ color: BRAND.ink }}
//                     >
//                       Product Images * (1-6)
//                     </label>
//                     <input
//                       id="product-images"
//                       type="file"
//                       accept="image/jpeg,image/png,image/webp"
//                       multiple
//                       className="form-control"
//                       style={{
//                         borderColor: BRAND.border,
//                         color: BRAND.ink,
//                       }}
//                       onChange={(e) => {
//                         setSelectedFiles(Array.from(e.target.files || []));
//                       }}
//                     />
//                     <small style={{ color: BRAND.muted }}>
//                       {selectedFiles.length} image(s) selected. Maximum 1MB per
//                       image.
//                     </small>
//                   </div>
//                   <div className="col-12 pt-1">
//                     <button
//                       type="submit"
//                       disabled={submitting}
//                       className="btn rounded-pill w-100 py-2 fw-medium text-white border-0"
//                       style={{ backgroundColor: BRAND.deepTeal }}
//                     >
//                       {submitting ? "Creating Product..." : "Create Product"}
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }
