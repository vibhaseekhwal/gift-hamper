import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVisibleProductsByCategory } from "../api/productRoute";

const RelatedProducts = ({ product }) => {
  const navigate = useNavigate();
  const [related, setRelated] = useState([]);

  if (!product) return null;

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const data = await getVisibleProductsByCategory(
          product.category?._id
        );

        const filtered = data
          .filter((p) => p._id !== product._id)
          .slice(0, 4);

        setRelated(filtered);
      } catch (err) {
        console.error(err);
      }
    };

    if (product.category?._id) {
      fetchRelated();
    }
  }, [product]);

  if (related.length === 0) return null;

  const calculateDiscount = (actual, discount) => {
    return Math.round(((actual - discount) / actual) * 100);
  };

  return (
    <div className=" bg-gradient-to-b from-white to-gray-50 py-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-14">
          <h3 className="text-3xl md:text-4xl font-serif tracking-[4px] text-gray-900 uppercase">
            Related Products
          </h3>
          <div className="w-20 h-[2px] bg-pink-600 mx-auto mt-4"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {related.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(`/product/${item._id}`)}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col"
            >
              
              {/* Image Section */}
              <div className="relative h-[280px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Discount Badge */}
                <div className="absolute top-4 left-4 bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {calculateDiscount(item.actualPrice, item.discountPrice)}% OFF
                </div>
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h4 className="text-base md:text-lg font-semibold uppercase text-gray-800 mb-2 leading-snug">
                  {item.name}
                </h4>

                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-400 line-through text-sm">
                    ₹{item.actualPrice}
                  </span>

                  <span className="text-lg font-bold text-pink-600">
                    ₹{item.discountPrice}
                  </span>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;
