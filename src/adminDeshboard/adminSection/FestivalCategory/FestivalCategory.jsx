import { useEffect, useState } from "react";
import { FiX, FiEdit2, FiTrash2 } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
} from "../../../api/categoryRoute";

const FestivalCategory = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [name, setName] = useState("");
  const [isShow, setIsShow] = useState("true");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Search + Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 12;

  /* ================= FETCH ================= */
  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories", error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ================= FILTER ================= */
  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCards = filteredCategories.length;
  const totalPages = Math.ceil(totalCards / cardsPerPage);

  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;

  const currentCards = filteredCategories.slice(
    indexOfFirst,
    indexOfLast
  );

  /* ================= CREATE + UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      toast.error("Name is required");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("isShow", isShow);

      if (image) {
        formData.append("image", image);
      }

      if (isEditMode) {
        await updateCategory(selectedId, formData);
        toast.success("Category updated successfully ✅");
      } else {
        if (!image) {
          toast.error("Image is required");
          return;
        }
        await createCategory(formData);
        toast.success("Category created successfully ✅");
      }

      setName("");
      setIsShow("true");
      setImage(null);
      setIsOpen(false);
      setIsEditMode(false);
      setSelectedId(null);

      fetchCategories();

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const confirmDelete = async () => {
    try {
      await deleteCategory(deleteId);
      toast.success("Category deleted successfully ✅");
      setDeleteOpen(false);
      fetchCategories();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" />

      {/* HEADER */}
      <div className="flex justify-between items-center py-10 px-10">
        <h2 className="text-4xl font-semibold">
          Festival Categories
        </h2>

        <button
          onClick={() => {
            setIsOpen(true);
            setIsEditMode(false);
            setName("");
            setIsShow("true");
            setImage(null);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Create Category
        </button>
      </div>

      {/* SEARCH + COUNT */}
      <div className="flex justify-between items-center px-10 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="border px-4 py-2 rounded w-64"
        />

        <p className="font-semibold">
          Total Categories: {totalCards}
        </p>
      </div>

      {/* CREATE / UPDATE MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[400px] rounded-lg p-6 relative">

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4"
            >
              <FiX size={20} />
            </button>

            <h3 className="text-xl font-semibold mb-4">
              {isEditMode ? "Update Category" : "Create Category"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                placeholder="Category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />

              <select
                value={isShow}
                onChange={(e) => setIsShow(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="true">True</option>
                <option value="false">False</option>
              </select>

              <input
                type="file"
                onChange={(e) =>
                  setImage(e.target.files[0])
                }
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-2 rounded"
              >
                {loading
                  ? "Saving..."
                  : isEditMode
                  ? "Update Category"
                  : "Save Category"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {deleteOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[350px] rounded-lg p-6 text-center">
            <h3 className="mb-4">
              Are you sure you want to delete?
            </h3>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GRID */}
      <div className="px-10 py-5">
        {fetching ? (
          <p className="text-center">Loading...</p>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {currentCards.map((cat) => (
                <div key={cat._id} className="group relative">

                  <div className="relative overflow-hidden rounded-2xl mb-4 border aspect-square">

                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition"
                    />

                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">

                      <button
                        onClick={() => {
                          setIsEditMode(true);
                          setSelectedId(cat._id);
                          setName(cat.name);
                          setIsShow(String(cat.isShow));
                          setIsOpen(true);
                        }}
                        className="bg-white p-2 rounded-full shadow"
                      >
                        <FiEdit2 size={16} />
                      </button>

                      <button
                        onClick={() => {
                          setDeleteId(cat._id);
                          setDeleteOpen(true);
                        }}
                        className="bg-red-500 text-white p-2 rounded-full shadow"
                      >
                        <FiTrash2 size={16} />
                      </button>

                    </div>
                  </div>

                  <p className="text-xs font-semibold text-center uppercase">
                    {cat.name}
                  </p>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage(currentPage - 1)
                  }
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(index + 1)
                    }
                    className={`px-3 py-1 rounded ${
                      currentPage === index + 1
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage(currentPage + 1)
                  }
                  className="px-3 py-1 bg-gray-300 rounded"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default FestivalCategory;
