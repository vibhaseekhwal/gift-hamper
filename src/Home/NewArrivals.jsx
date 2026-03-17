import React, { useEffect, useState } from "react";
import { getFilteredProducts } from "../api/productRoute";
import { useNavigate } from "react-router-dom";

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNewArrivals();
  }, []);

  const fetchNewArrivals = async () => {
    try {
      const data = await getFilteredProducts("?newArrival=true");
      setProducts(data);
    } catch (error) {
      console.error("New Arrivals Fetch Error:", error);
    }
  };

  const calculateDiscount = (actual, discount) => {
    return Math.round(((actual - discount) / actual) * 100);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-gradient-to-b from-white to-gray-50">

      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 tracking-[6px] uppercase mb-4">
          NEW ARRIVALS
        </h2>
        <p className="text-gray-500 italic">
          Thoughtfully curated hampers to show some love
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {products.length > 0 ? (
          products.map((product) => (
            <div
              key={product._id}
              onClick={() => navigate(`/product/${product._id}`)}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col"
            >
              
              {/* Image Section */}
              <div className="relative h-[300px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  NEW
                </div>

                <div className="absolute top-4 right-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {calculateDiscount(
                    product.actualPrice,
                    product.discountPrice
                  )}% OFF
                </div>
              </div>

              {/* Content Section (Gap Reduced) */}
              <div className="p-4 text-center">

                {/* Bigger Product Name */}
                <h3 className="text-base md:text-lg font-semibold uppercase text-gray-800 mb-2 leading-snug">
                  {product.name}
                </h3>

                {/* Bigger Price */}
                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-400 line-through text-sm md:text-base">
                    ₹{product.actualPrice}
                  </span>
                  <span className="text-xl font-bold text-yellow-600">
                    ₹{product.discountPrice}
                  </span>
                </div>

              </div>

            </div>
          ))
        ) : (
          <p className="text-center col-span-4 text-gray-500">
            No products found
          </p>
        )}
      </div>
    </section>
  );
};

export default NewArrivals;
