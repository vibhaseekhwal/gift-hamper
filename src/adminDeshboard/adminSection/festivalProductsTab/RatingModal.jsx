import { useEffect, useState } from "react";
import {
  createRating,
  getProductRatings,
  deleteRating,
} from "../../../api/ratingRoute";
import { FiStar, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";

const RatingModal = ({
  isOpen,
  setIsOpen,
  productId,
}) => {
  const [ratings, setRatings] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    rating: "",
    message: "",
    image: null,
  });

  const fetchRatings = async () => {
    try {
      const data = await getProductRatings(productId);
      setRatings(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isOpen && productId) {
      fetchRatings();
    }
  }, [isOpen, productId]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.message || !formData.rating) {
      toast.error("All fields are required");
      return;
    }

    try {
      const data = new FormData();
      data.append("userName", formData.name);
      data.append("userDescription", formData.message);
      data.append("rating", Number(formData.rating));

      if (formData.image) {
        data.append("userImage", formData.image);
      }

      await createRating(productId, data);

      toast.success("Rating Created");
      fetchRatings();

      setFormData({
        name: "",
        rating: "",
        message: "",
        image: null,
      });

    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteRating(id);
      toast.success("Deleted");
      fetchRatings();
    } catch (err) {
      toast.error("Delete Failed");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 relative">

        <h2 className="text-xl font-semibold mb-4">
          Product Ratings
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="User Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating (1-5)"
            value={formData.rating}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          <input
            type="file"
            name="image"
            onChange={handleChange}
          />

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white w-full py-2 rounded"
          >
            Create Rating
          </button>
        </div>

        <div className="mt-6 space-y-4 max-h-60 overflow-y-auto">
          {ratings?.map((r) => (
            <div
              key={r._id}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{r.userName}</p>
                <p className="flex items-center gap-1 text-yellow-500">
                  <FiStar /> {r.rating}
                </p>
                <p className="text-sm text-gray-600">
                  {r.userDescription}
                </p>
              </div>

              <button
                onClick={() => handleDelete(r._id)}
                className="text-red-600"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-3 text-gray-500"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default RatingModal;
