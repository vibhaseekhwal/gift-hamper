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

      <style>
  {`
   .some-class {
     color:red;
   }
  `}
</style>
    </div>
  );
};

export default HeroSaction;