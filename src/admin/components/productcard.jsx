// import { TrashIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
// import EditProduct from "./models/edit";
// import DeleteProduct from "./models/delete";

// export default function AdminProductCard({
//   product,
//   API_URL,
//   onDelete,
//   onUpdate,
// }) {
//   return (
//     <div className="card bg-light border-0 rounded-3 mb-2">
//       <div className="card-body py-2 px-3">
//         <div className="d-flex align-items-center gap-3">
//           <img
//             src={`${API_URL}/${product?.images?.[0]}`}
//             alt={product?.name}
//             className="rounded-3 flex-shrink-0 object-fit-cover border bg-white"
//             width="56"
//             height="56"
//           />

//           <div className="flex-grow-1 overflow-hidden">
//             <h6 className="mb-0 fw-semibold text-dark text-truncate">
//               {product?.name}
//             </h6>
//             <small className="text-muted">
//               {product?.category} · Size: {product?.size}
//             </small>
//           </div>

//           <div className="text-end flex-shrink-0">
//             <div className="fw-semibold small text-dark">
//               Rs. {product?.price}
//             </div>

//             {product?.discountPercentage > 0 && (
//               <span className="badge bg-danger-subtle text-danger">
//                 {product.discountPercentage}% OFF
//               </span>
//             )}
//           </div>

//           <div className="d-flex gap-1 flex-shrink-0">
//             <EditProduct
//               product={product}
//               PencilSquareIcon={PencilSquareIcon}
//               onUpdate={onUpdate}
//               API_URL={API_URL}
//             />

//             <DeleteProduct
//               product={product}
//               TrashIcon={TrashIcon}
//               onDelete={onDelete}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }