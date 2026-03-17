import { deleteProduct } from "../../../api/productRoute";
import { toast } from "react-toastify";

const DeleteModal = ({
  deleteOpen,
  setDeleteOpen,
  deleteId,
  fetchProducts,
}) => {
  if (!deleteOpen) return null;

  const confirmDelete = async () => {
    await deleteProduct(deleteId);
    toast.success("Deleted ✅");
    setDeleteOpen(false);
    fetchProducts();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded text-center">
        <p className="mb-4">
          Are you sure you want to delete?
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() =>
              setDeleteOpen(false)
            }
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={confirmDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
