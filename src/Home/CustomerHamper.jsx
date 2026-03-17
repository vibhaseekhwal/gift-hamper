import React from 'react';
import customerBg from '../img/homeImg/customerimg.webp';

const CustomHamper = () => {
  return (
    <section 
      className="w-full h-[400px] md:h-[550px] bg-cover bg-center bg-no-repeat flex items-center relative overflow-hidden"
      style={{ backgroundImage: `url(${customerBg})` }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center">
        
        {/* Left side empty space (kyunki image mein left side pe gift box hai) */}
        <div className="hidden md:block md:w-1/2"></div>

        {/* Right Side Content - Styling as per SS */}
        <div className="w-full md:w-1/2 text-center md:text-left md:pl-12">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-4 leading-tight">
            Customise Your Own Hamper
          </h2>
          
          <div className="space-y-1 mb-8">
            <p className="text-[#8c5a5a] text-sm md:text-lg font-medium">
              Select box then products and lastly greeting card.
            </p>
            <p className="text-[#8c5a5a] text-sm md:text-lg font-medium">
              And your gift hamper is ready.
            </p>
          </div>
          
          {/* Button Styling: White background, Maroon Border/Text */}
          <button className="bg-white text-[#8c5a5a] border border-[#8c5a5a] px-10 py-2.5 text-sm md:text-base font-medium tracking-widest uppercase hover:bg-[#8c5a5a] hover:text-white transition-all duration-300">
            CREATE NOW
          </button>
        </div>

      </div>
    </section>
  );
};

export default CustomHamper;