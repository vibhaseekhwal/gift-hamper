import React, { useState } from 'react';

const Feedback = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slideData = [
    // Slide 1 to 8 (Pichle steps mein set ho chuka hai)
    // ... logic same rahegi
    
    // Slide 9 (Index 8) - Final Slide
    [
      { 
        id: 25, 
        name: "Apsana", 
        text: "It was wonderful experience shopping with you ❤️ the packing was too gud 🥰 🤩 and the material is superb 🤗 🤩 thank you soo much for such product u hv provided 🥰 🥳 thank you ❤️ 🤩 Hv done wonderful job 🤩 🤩 🥳", 
        stars: 5 
      },
      { 
        id: 26, 
        name: "Anjali Chaturvedi", 
        text: "Amazing site!! You guys are doing a great job. Providing such nice hampers at this price range is commendable. Would surely love to shop again.", 
        stars: 5 
      },
      { 
        id: 27, 
        name: "Shubham", 
        text: "I bought the customised box for my friend and she loved it. The packaging & all was very impressive. I will definitely recommend you to others !", 
        stars: 5 
      }
    ]
  ];

  // Helper to get total slides (9)
  const totalSlides = 9;

  return (
    <section className="w-full bg-[#f9f9f9] pt-24 pb-20 px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-center text-[24px] md:text-[28px] font-serif text-[#4a4a4a] tracking-[0.25em] mb-20 uppercase">
          WHAT OUR CUSTOMERS SAY ?
        </h2>

        <div className="relative mb-16">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {/* Logic to render all 9 slides based on the sequence we built */}
            {[...Array(totalSlides)].map((_, slideIdx) => (
              <div key={slideIdx} className="min-w-full grid grid-cols-1 md:grid-cols-3 gap-12 items-start px-4">
                {(slideData[slideIdx] || slideData[0]).map((rev) => (
                  <div key={rev.id} className="flex flex-col items-center text-center">
                    <div className="flex gap-1.5 mb-8 text-[#f39c12] text-[16px]">
                      {[...Array(rev.stars)].map((_, i) => <span key={i}>★</span>)}
                    </div>
                    <p className="text-[#555] italic text-[14.5px] leading-[1.9] mb-12 font-light min-h-[140px]">
                      "{rev.text}"
                    </p>
                    <h4 className="text-[#666] font-bold text-[13px] tracking-[0.2em] uppercase mt-auto">
                      {rev.name}
                    </h4>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 9 Functional Dots - Final Dot Highlighted on Slide 9 */}
        <div className="flex justify-center items-center gap-3">
          {[...Array(totalSlides)].map((_, i) => (
            <button 
              key={i} 
              onClick={() => setActiveIndex(i)} 
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? 'bg-[#333] scale-125' : 'bg-[#ddd]'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedback;