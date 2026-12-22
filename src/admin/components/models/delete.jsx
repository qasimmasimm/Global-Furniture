
// import { useState } from "react";
// import Button from "react-bootstrap/Button";
// import Modal from "react-bootstrap/Modal";

// export default function DeleteProduct({
//   TrashIcon,
//   product,
//   onDelete,
// }) {
//   const [show, setShow] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   const handleDelete = async () => {
//     setDeleting(true);

//     try {
//       await onDelete(product._id);
//       setShow(false);
//     } finally {
//       setDeleting(false);
//     }
//   };

//   return (
//     <>
//       <button
//         type="button"
//         className="btn btn-light btn-sm"
//         onClick={() => setShow(true)}
//         aria-label="Delete product"
//       >
//         <TrashIcon className="text-danger" width={18} />
//       </button>

//       <Modal show={show} onHide={() => !deleting && setShow(false)} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Delete Product</Modal.Title>
//         </Modal.Header>

//         <Modal.Body>
//           Are you sure you want to delete{" "}
//           <strong>{product?.name}</strong>?
//           <p className="text-muted small mb-0 mt-2">
//             This action cannot be undone.
//           </p>
//         </Modal.Body>

//         <Modal.Footer>
//           <Button
//             variant="light"
//             onClick={() => setShow(false)}
//             disabled={deleting}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="danger"
//             onClick={handleDelete}
//             disabled={deleting}
//           >
//             {deleting ? "Deleting..." : "Delete Product"}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }
