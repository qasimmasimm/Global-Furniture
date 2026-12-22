
// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import Button from "react-bootstrap/Button";
// import Modal from "react-bootstrap/Modal";

// const SIZES_LIST = ["S", "M", "L", "XL"];
// const CATEGORIES_LIST = ["Beds", "Sofas", "Dining", "Accessories"];

// export default function EditProduct({
//   PencilSquareIcon,
//   product,
//   onUpdate,
//   API_URL,
// }) {
//   const [show, setShow] = useState(false);
//   const [files, setFiles] = useState([]);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const handleShow = () => {
//     reset({
//       name: product?.name || "",
//       price: product?.price || "",
//       description: product?.description || "",
//       size: product?.size || "",
//       category: product?.category || "",
//       discountPercentage: product?.discountPercentage || 0,
//     });

//     setFiles([]);
//     setError("");
//     setShow(true);
//   };

//   const handleClose = () => {
//     if (submitting) return;
//     setShow(false);
//   };

//   const submitEdit = async (data) => {
//     setSubmitting(true);
//     setError("");

//     try {
//       const formData = new FormData();

//       formData.append("name", data.name.trim());
//       formData.append("price", String(data.price));
//       formData.append("description", data.description.trim());
//       formData.append("size", data.size);
//       formData.append("category", data.category);
//       formData.append(
//         "discountPercentage",
//         String(data.discountPercentage || 0)
//       );

//       files.forEach((file) => {
//         formData.append("imgs", file);
//       });

//       await onUpdate(product._id, formData);

//       setShow(false);
//     } catch (err) {
//       setError(err.message || "Unable to update product.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <button
//         type="button"
//         className="btn btn-light btn-sm"
//         onClick={handleShow}
//         aria-label="Edit product"
//       >
//         <PencilSquareIcon className="text-primary" width={18} />
//       </button>

//       <Modal
//         show={show}
//         onHide={handleClose}
//         centered
//         scrollable
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>Edit Product</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           {error && (
//             <div className="alert alert-danger py-2">
//               {error}
//             </div>
//           )}

//           <form id="edit-product-form" onSubmit={handleSubmit(submitEdit)}>
//             <div className="row g-3">

//               <div className="col-12">
//                 <label className="form-label">Product Name</label>
//                 <input
//                   className={`form-control ${errors.name ? "is-invalid" : ""}`}
//                   {...register("name", {
//                     required: "Product name is required",
//                     minLength: {
//                       value: 3,
//                       message: "Minimum 3 characters",
//                     },
//                     maxLength: {
//                       value: 25,
//                       message: "Maximum 25 characters",
//                     },
//                   })}
//                 />
//                 {errors.name && (
//                   <small className="text-danger">
//                     {errors.name.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-6">
//                 <label className="form-label">Price</label>
//                 <input
//                   type="number"
//                   min="1"
//                   className={`form-control ${errors.price ? "is-invalid" : ""}`}
//                   {...register("price", {
//                     required: "Price is required",
//                     valueAsNumber: true,
//                     min: {
//                       value: 1,
//                       message: "Price must be greater than 0",
//                     },
//                   })}
//                 />
//                 {errors.price && (
//                   <small className="text-danger">
//                     {errors.price.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-6">
//                 <label className="form-label">Discount (%)</label>
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   className={`form-control ${errors.discountPercentage ? "is-invalid" : ""}`}
//                   {...register("discountPercentage", {
//                     valueAsNumber: true,
//                     min: {
//                       value: 0,
//                       message: "Minimum 0%",
//                     },
//                     max: {
//                       value: 100,
//                       message: "Maximum 100%",
//                     },
//                   })}
//                 />
//                 {errors.discountPercentage && (
//                   <small className="text-danger">
//                     {errors.discountPercentage.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-12">
//                 <label className="form-label">Description</label>
//                 <textarea
//                   rows={3}
//                   className={`form-control ${errors.description ? "is-invalid" : ""}`}
//                   {...register("description", {
//                     required: "Description is required",
//                     minLength: {
//                       value: 10,
//                       message: "Minimum 10 characters",
//                     },
//                     maxLength: {
//                       value: 2000,
//                       message: "Maximum 2000 characters",
//                     },
//                   })}
//                 />
//                 {errors.description && (
//                   <small className="text-danger">
//                     {errors.description.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-12">
//                 <label className="form-label">Size</label>
//                 <div className="d-flex flex-wrap gap-3">
//                   {SIZES_LIST.map((size) => (
//                     <label className="form-check" key={size}>
//                       <input
//                         type="radio"
//                         value={size}
//                         className="form-check-input"
//                         {...register("size", {
//                           required: "Select a size",
//                         })}
//                       />
//                       <span className="form-check-label">{size}</span>
//                     </label>
//                   ))}
//                 </div>
//                 {errors.size && (
//                   <small className="text-danger">
//                     {errors.size.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-12">
//                 <label className="form-label">Category</label>
//                 <div className="d-flex flex-wrap gap-3">
//                   {CATEGORIES_LIST.map((category) => (
//                     <label className="form-check" key={category}>
//                       <input
//                         type="radio"
//                         value={category}
//                         className="form-check-input"
//                         {...register("category", {
//                           required: "Select a category",
//                         })}
//                       />
//                       <span className="form-check-label">{category}</span>
//                     </label>
//                   ))}
//                 </div>
//                 {errors.category && (
//                   <small className="text-danger">
//                     {errors.category.message}
//                   </small>
//                 )}
//               </div>

//               <div className="col-12">
//                 <label className="form-label">Replace Images (Optional)</label>
//                 <input
//                   type="file"
//                   accept="image/jpeg,image/png,image/webp"
//                   multiple
//                   className="form-control"
//                   onChange={(e) => {
//                     const selected = Array.from(e.target.files || []);

//                     if (selected.length > 6) {
//                       setError("Maximum 6 images allowed.");
//                       e.target.value = "";
//                       setFiles([]);
//                       return;
//                     }

//                     setError("");
//                     setFiles(selected);
//                   }}
//                 />
//                 <small className="text-muted">
//                   Leave empty to keep existing images.
//                 </small>
//               </div>

//             </div>
//           </form>
//         </Modal.Body>

//         <Modal.Footer>
//           <Button
//             variant="light"
//             onClick={handleClose}
//             disabled={submitting}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="dark"
//             type="submit"
//             form="edit-product-form"
//             disabled={submitting}
//           >
//             {submitting ? "Saving..." : "Save Changes"}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }
