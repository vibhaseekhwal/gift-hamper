import React from "react";

import card1Bg from "../img/homeImg/grid1.webp";
import card2Bg from "../img/homeImg/grid2.webp";

const PromoGrid = () => {

  const handleNavigation = (path) => {
    window.open(path, "_blank");
  };

  return (
    <section className="w-full py-10 bg-white">
      
      {/* Full width container */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 px-6">

        {/* Left Banner */}
        <div
          className="relative h-[260px] md:h-[320px] overflow-hidden flex items-center px-8 md:px-12 bg-cover bg-center group cursor-pointer"
          style={{ backgroundImage: `url(${card1Bg})` }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 w-full md:w-1/2 text-white">
            <p className="text-sm italic mb-2 tracking-wide text-yellow-300">
              * Special Offer *
            </p>

            <h2 className="text-2xl md:text-4xl font-serif mb-5 leading-tight">
              Best Selling
            </h2>

            <button
              onClick={() => handleNavigation("/shop/best-selling")}
              className="border border-white text-white px-6 py-2 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              BUY NOW
            </button>
          </div>
        </div>

        {/* Right Banner */}
        <div
          className="relative h-[260px] md:h-[320px] overflow-hidden flex items-center px-8 md:px-12 bg-cover bg-center group cursor-pointer"
          style={{ backgroundImage: `url(${card2Bg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

          <div className="relative z-10 w-full md:w-1/2 text-white">
            <p className="text-sm italic mb-2 tracking-wide text-yellow-300">
              * All Season *
            </p>

            <h2 className="text-2xl md:text-4xl font-serif mb-5 leading-tight">
              Unique Gifts
            </h2>

            <button
              onClick={() => handleNavigation("/shop/unique-gifts")}
              className="border border-white text-white px-6 py-2 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              SHOP NOW
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PromoGrid;
