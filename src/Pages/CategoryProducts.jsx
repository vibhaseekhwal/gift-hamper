import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getVisibleProductsByCategory } from "../api/productRoute";

const CategoryProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getVisibleProductsByCategory(id);

        if (Array.isArray(data)) {
          setProducts(data);
        } else if (Array.isArray(data?.products)) {
          setProducts(data.products);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error(error);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [id]);

  // 🔥 Sorting
  const sortedProducts = useMemo(() => {
    let sorted = [...products];

    switch (sortOption) {
      case "price-low":
        return sorted.sort((a, b) => a.discountPrice - b.discountPrice);

      case "price-high":
        return sorted.sort((a, b) => b.discountPrice - a.discountPrice);

      case "a-z":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));

      case "z-a":
        return sorted.sort((a, b) => b.name.localeCompare(a.name));

      default:
        return sorted;
    }
  }, [products, sortOption]);

  const calculateDiscount = (actual, discount) => {
    return Math.round(((actual - discount) / actual) * 100);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto bg-gradient-to-b from-white to-gray-50">

      {/* Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        
        <h2 className="text-3xl md:text-4xl font-serif text-gray-900 tracking-[4px] uppercase">
          Category ({sortedProducts.length})
        </h2>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
        >
          <option value="default">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="a-z">Alphabet: A to Z</option>
          <option value="z-a">Alphabet: Z to A</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {sortedProducts.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No Products Found
          </p>
        ) : (
          sortedProducts.map((product) => (
            <div
              key={product._id}
              onClick={() => navigate(`/product/${product._id}`)}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col"
            >
              
              {/* Image */}
              <div className="relative h-[300px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Discount Badge */}
                <div className="absolute top-4 left-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {calculateDiscount(product.actualPrice, product.discountPrice)}% OFF
                </div>
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h3 className="text-base md:text-lg font-semibold uppercase text-gray-800 mb-2 leading-snug">
                  {product.name}
                </h3>

                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-400 line-through text-sm">
                    ₹{product.actualPrice}
                  </span>
                  <span className="text-xl font-bold text-yellow-600">
                    ₹{product.discountPrice}
                  </span>
                </div>
              </div>

            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default CategoryProducts;
