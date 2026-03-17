import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import {
  createProduct,
  updateProduct,
} from "../../../api/productRoute";

const ProductModal = ({
  isOpen,
  setIsOpen,
  isEditMode,
  selectedId,
  categories,
  fetchProducts,
  initialData,
}) => {
  const emptyForm = {
    categoryName: "",
    name: "",
    gender: "",
    newArrival: false, // ✅ default boolean
    actualPrice: "",
    discountPrice: "",
    deliveryDays: "",
    description: "",
    moreDetails: "",
    shippingInformation: "",
    isShow: "true",
  };

  const [formDataState, setFormDataState] = useState(emptyForm);
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (isEditMode && initialData) {
      setFormDataState({
        ...emptyForm,
        ...initialData,
        gender: initialData.gender || "",
        newArrival: Boolean(initialData.newArrival), // ✅ force boolean
      });
    } else {
      setFormDataState(emptyForm);
    }
  }, [initialData, isEditMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // ✅ Boolean safe append
    Object.keys(formDataState).forEach((key) => {
      if (typeof formDataState[key] === "boolean") {
        formData.append(key, formDataState[key] ? "true" : "false");
      } else {
        formData.append(key, formDataState[key]);
      }
    });

    if (images.length > 0) {
      images.forEach((img) =>
        formData.append("images", img)
      );
    }

    try {
      if (isEditMode) {
        await updateProduct(selectedId, formData);
        toast.success("Product Updated ✅");
      } else {
        await createProduct(formData);
        toast.success("Product Created ✅");
      }

      setIsOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[95%] md:w-[700px] p-6 rounded">
        <div className="flex justify-between mb-4">
          <h3 className="text-xl font-semibold">
            {isEditMode
              ? "Update Product"
              : "Create Product"}
          </h3>
          <FiX
            onClick={() => setIsOpen(false)}
            className="cursor-pointer"
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Category */}
          <select
            value={formDataState.categoryName}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                categoryName: e.target.value,
              })
            }
            className="border p-2"
          >
            <option value="">Select Category</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Product Name */}
          <input
            type="text"
            placeholder="Product Name"
            value={formDataState.name}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                name: e.target.value,
              })
            }
            className="border p-2"
          />

          {/* Gender */}
          <select
            value={formDataState.gender}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                gender: e.target.value,
              })
            }
            className="border p-2"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="unisex">Unisex</option>
          </select>

          {/* Actual Price */}
          <input
            type="number"
            placeholder="Actual Price"
            value={formDataState.actualPrice}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                actualPrice: e.target.value,
              })
            }
            className="border p-2"
          />

          {/* Discount Price */}
          <input
            type="number"
            placeholder="Discount Price"
            value={formDataState.discountPrice}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                discountPrice: e.target.value,
              })
            }
            className="border p-2"
          />

          {/* Delivery Days */}
          <input
            type="number"
            placeholder="Delivery Days"
            value={formDataState.deliveryDays}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                deliveryDays: e.target.value,
              })
            }
            className="border p-2"
          />

          {/* Show / Hide */}
          <select
            value={formDataState.isShow}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                isShow: e.target.value,
              })
            }
            className="border p-2"
          >
            <option value="true">Show</option>
            <option value="false">Not Show</option>
          </select>

          {/* ✅ New Arrival FIXED */}
          <select
            value={formDataState.newArrival ? "true" : "false"}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                newArrival: e.target.value === "true",
              })
            }
            className="border p-2"
          >
            <option value="false">Normal</option>
            <option value="true">New Arrival</option>
          </select>

            {/* ✅ Best Seller */}
          <select
            value={formDataState.bestSeller ? "true" : "false"}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                bestSeller: e.target.value === "true",
              })
            }
            className="border p-2"
          >
            <option value="false">Normal</option>
            <option value="true">Best Seller</option>
          </select>

          

          {/* Description */}
          <textarea
            placeholder="Description"
            value={formDataState.description}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                description: e.target.value,
              })
            }
            className="border p-2 "
          />

          {/* More Details */}
          <textarea
            placeholder="More Details"
            value={formDataState.moreDetails}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                moreDetails: e.target.value,
              })
            }
            className="border p-2 md:col-span-2"
          />

          {/* Shipping Info */}
          <textarea
            placeholder="Shipping Info"
            value={formDataState.shippingInformation}
            onChange={(e) =>
              setFormDataState({
                ...formDataState,
                shippingInformation: e.target.value,
              })
            }
            className="border p-2 md:col-span-2"
          />

          {/* Images */}
          <input
            type="file"
            multiple
            onChange={(e) =>
              setImages(Array.from(e.target.files))
            }
            className="md:col-span-2"
          />

          <button className="bg-blue-600 text-white py-2 rounded md:col-span-2">
            {isEditMode
              ? "Update Product"
              : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
