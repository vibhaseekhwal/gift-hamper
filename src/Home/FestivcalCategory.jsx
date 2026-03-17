import React, { useEffect, useState } from "react";
import { getVisibleCategories } from "../api/categoryRoute";
import { useNavigate } from "react-router-dom";

const FestivalCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getVisibleCategories();
        setCategories(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto text-center bg-gradient-to-b from-white to-gray-50">
      
      <h2 className="text-4xl md:text-5xl font-serif mb-16 tracking-[6px] text-gray-900">
        GIFTS BY CATEGORY
      </h2>

      {loading ? (
        <p className="text-gray-400 text-lg">Loading...</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <div
              key={cat._id}
              onClick={() =>
                navigate(`/festival/category/${cat._id}`)
              }
              className="group cursor-pointer"
              style={{
                animation: `fadeUp 0.8s ease forwards`,
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
              }}
            >
              
              <div className="relative h-[360px] rounded-[28px] overflow-hidden 
                              transition-all duration-500 
                              hover:-translate-y-3 
                              hover:shadow-xl">
                
                {/* Subtle Border */}
                <div className="absolute inset-0 rounded-[28px] 
                                border border-gray-200 
                                group-hover:border-yellow-400 
                                transition duration-500 z-10">
                </div>

                {/* Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover 
                             transition-transform duration-700 
                             group-hover:scale-105"
                />

                {/* Soft Overlay */}
                <div className="absolute inset-0 
                                bg-gradient-to-t from-black/50 via-black/10 to-transparent 
                                opacity-70 group-hover:opacity-80 
                                transition duration-500">
                </div>

                {/* Simple Text (No Button Style) */}
                <div className="absolute bottom-6 w-full text-center">
                  <p className="uppercase text-lg md:text-xl tracking-[4px] font-semibold text-white group-hover:text-yellow-300 transition duration-300">
                    {cat.name}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      <style>
        {`
          @keyframes fadeUp {
            from {
              transform: translateY(30px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </section>
  );
};

export default FestivalCategory;
