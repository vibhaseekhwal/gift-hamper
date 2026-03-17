import { useEffect, useState } from "react";
import {
  FiEdit2,
  FiTrash2,
  FiStar,
} from "react-icons/fi";
import { ToastContainer } from "react-toastify";
import {
  getAllProducts,
} from "../../../api/productRoute";
import { getAllCategoryNames } from "../../../api/categoryRoute";
import ProductModal from "./ProductModal";
import DeleteModal from "./DeleteModal";
import RatingModal from "./RatingModal";



const FestivalProducts = () => {

  const [ratingOpen, setRatingOpen] =
  useState(false);
const [ratingProductId, setRatingProductId] =
  useState(null);
  const [products, setProducts] =
    useState([]);
  const [categories, setCategories] =
    useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [isOpen, setIsOpen] =
    useState(false);
  const [isEditMode, setIsEditMode] =
    useState(false);
  const [selectedId, setSelectedId] =
    useState(null);
  const [initialData, setInitialData] =
    useState(null);

  const [deleteOpen, setDeleteOpen] =
    useState(false);
  const [deleteId, setDeleteId] =
    useState(null);

  const fetchProducts = async () => {
    const data = await getAllProducts();
    setProducts(data);
  };

  const fetchCategories = async () => {
    const data = await getAllCategoryNames();
    setCategories(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) =>
            (p.categoryName ||
              p.category?.name) ===
            selectedCategory
        );

  return (
    <>
      <ToastContainer />

      <div className="flex justify-between px-4 md:px-10 py-8">
        <h2 className="text-2xl md:text-4xl font-semibold">
          Festival Products
        </h2>

        <button
          onClick={() => {
            setIsOpen(true);
            setIsEditMode(false);
            setInitialData(null);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Product
        </button>
      </div>

      {/* FILTER BUTTONS SAME */}
      <div className="px-4 md:px-10 mb-6 flex gap-3 flex-wrap">
        <button
          onClick={() =>
            setSelectedCategory("All")
          }
          className={`px-4 py-1 rounded ${
            selectedCategory === "All"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          All
        </button>

        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() =>
              setSelectedCategory(cat.name)
            }
            className={`px-4 py-1 rounded ${
              selectedCategory === cat.name
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

   <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 md:px-10">
  {filteredProducts.map((product) => (
    <div
      key={product._id}
      className="relative group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
    >
      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={
            product.images?.[0]?.url ||
            product.images?.[0]
          }
          className="h-80 w-full object-cover group-hover:scale-105 transition duration-300"
          alt={product.name}
        />
      </div>

      {/* CONTENT */}
      <div className="p-2 text-center">
        <h3 className="text-lg font-semibold tracking-wide uppercase">
          {product.name}
        </h3>

        {/* PRICE SECTION */}
        <div className="mt-2 flex items-center justify-center gap-4">
          <div>
          {product.actualPrice && (
            <span className="line-through text-gray-400 text-sm">
              ₹{product.actualPrice}
            </span>
          )}

          <span className="text-lg font-bold text-black ml-2">
            ₹{product.discountPrice}
          </span>
          
          </div>

          {/* IS SHOW */}
          <span
            className={`text-xs font-medium ml-2 ${
              product.isShow === true ||
              product.isShow === "true"
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {product.isShow === true ||
            product.isShow === "true"
              ? "Is Show"
              : "Not Show"}
          </span>
        </div>
      </div>

      {/* ACTION ICONS */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
        
        {/* RATING ICON */}
       
        <button
  onClick={() => {
    setRatingProductId(product._id);
    setRatingOpen(true);
  }}
  className="bg-yellow-400 text-white p-2 rounded-full shadow"
>
  <FiStar />
</button>

        {/* EDIT */}
        <button
          onClick={() => {
            setIsEditMode(true);
            setSelectedId(product._id);

            const categoryValue =
              product.categoryName ||
              product.category?.name ||
              "";

            setInitialData({
              categoryName: categoryValue,
              name: product.name || "",
              gender: product.gender || "",
              newArrival: product.newArrival || false,
              bestSeller: product.bestSeller || false,
              actualPrice: product.actualPrice || "",
              discountPrice: product.discountPrice || "",
              deliveryDays: product.deliveryDays || "",
              description: product.description || "",
              moreDetails: product.moreDetails || "",
              shippingInformation:
                product.shippingInformation || "",
              isShow: String(product.isShow),
            });

            setIsOpen(true);
          }}
          className="bg-white p-2 rounded-full shadow"
        >
          <FiEdit2 />
        </button>

        {/* DELETE */}
        <button
          onClick={() => {
            setDeleteId(product._id);
            setDeleteOpen(true);
          }}
          className="bg-red-500 text-white p-2 rounded-full shadow"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  ))}
</div>

      <ProductModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        isEditMode={isEditMode}
        selectedId={selectedId}
        categories={categories}
        fetchProducts={fetchProducts}
        initialData={initialData}
      />

      <DeleteModal
        deleteOpen={deleteOpen}
        setDeleteOpen={setDeleteOpen}
        deleteId={deleteId}
        fetchProducts={fetchProducts}
      />

      <RatingModal
  isOpen={ratingOpen}
  setIsOpen={setRatingOpen}
  productId={ratingProductId}
/>
    </>
    
  );
};

export default FestivalProducts;
