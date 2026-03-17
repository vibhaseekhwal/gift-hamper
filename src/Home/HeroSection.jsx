import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Images import
import slideimg1 from '../img/homeImg/img1.webp';
import slideimg2 from '../img/homeImg/img2.webp';

const HeroSaction = () => {
  const slides = [
    {
      id: 1,
      image: slideimg1,
      title: 'Gifts For Everyone',
      subtitle: 'EXPLORE OUR UNIQUE GIFT HAMPERS',
      buttonText: 'SHOP NOW',
      link: '/shop',
      textColor: 'text-white',
      btnBg: 'bg-white',
      btnText: 'text-[#8D6E63]' 
    },
    {
      id: 2,
      image: slideimg2,
      title: 'Create Your Own Box',
      subtitle: 'JUST A CLICK AWAY',
      buttonText: 'START NOW',
      link: '/customize',
      textColor: 'text-white',
      btnBg: 'bg-white',
      btnText: 'text-[#8D6E63]'
    }
  ];

  return (
    <div className="w-full h-[400px] md:h-[500px] overflow-hidden relative">
      
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="relative w-full h-full bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="text-center px-4 max-w-xl flex flex-col items-center justify-center ">
                
                {/* Title */}
                <h1 className={`text-3xl md:text-4xl font-bold mb-3 ${slide.textColor} animate-slide-right`}>
                  {slide.title}
                </h1>
                
                {/* Subtitle - Fast Depth Motion (Go Deep and Back) */}
                <p className={`text-xs md:text-sm tracking-[0.3em] font-medium mb-10 ${slide.textColor} animate-depth-snap`}>
                  {slide.subtitle}
                </p>

                {/* Animated Button */}
                <a 
                  href={slide.link} 
                  className={`relative inline-block px-8 py-2 font-bold uppercase tracking-widest transition-colors duration-300 delay-[450ms] group ${slide.btnBg} ${slide.btnText} hover:bg-[#8D6E63] hover:text-white shadow-xl`}
                >
                  <span className="absolute top-0 left-0 w-0 h-[2px] bg-[#8D6E63] transition-all duration-150 ease-linear group-hover:w-full"></span>
                  <span className="absolute top-0 right-0 w-[2px] h-0 bg-[#8D6E63] transition-all duration-150 ease-linear delay-[150ms] group-hover:h-full"></span>
                  <span className="absolute bottom-0 right-0 w-0 h-[2px] bg-[#8D6E63] transition-all duration-150 ease-linear delay-[300ms] group-hover:w-full"></span>
                  <span className="absolute bottom-0 left-0 w-[2px] h-0 bg-[#8D6E63] transition-all duration-150 ease-linear delay-[450ms] group-hover:h-full"></span>
                  
                  {slide.buttonText}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .swiper-button-next, .swiper-button-prev { color: rgba(255,255,255,0.4) !important; transform: scale(0.4); }
        .swiper-pagination-bullet-active { background: white !important; }

        .swiper-slide-active .animate-slide-right {
          animation: slideIn 0.8s ease-out forwards;
        }

        @keyframes slideIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* Subtitle: Depth Snap Animation */
        .swiper-slide-active .animate-depth-snap {
          animation: depthSnap 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          animation-delay: 0.6s;
        }

        @keyframes depthSnap {
          0% { 
            opacity: 0; 
            transform: scale(1.5); /* Start close */
            filter: blur(5px);
          }
          50% { 
            opacity: 0.5; 
            transform: scale(0.8); /* Go Deep (Chhota ho gaya) */
            filter: blur(2px);
          }
          100% { 
            opacity: 1; 
            transform: scale(1); /* Back to Normal */
            filter: blur(0);
          }
        }

        .animate-slide-right, .animate-depth-snap {
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default HeroSaction;