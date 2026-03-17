import React from 'react';
// Assets se images import ki gayi hain
import happyCustomerImg from '../assets/img/iconimg.png'; 
import shippingImg from '../assets/img/iconimg2.png';
import qualityImg from '../assets/img/iconimg3.png';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <main className="max-w-6xl mx-auto px-6 py-16 text-center">
        
        {/* 1. ABOUT US Title - */}
        <h1 className="text-3xl md:text-4xl tracking-[0.2em] font-light mb-12 uppercase text-[#333]">
          About Us
        </h1>
        
        {/* 2. Main Text Content - */}
        <div className="space-y-8 text-gray-500 leading-relaxed font-light text-[15px] md:text-[17px] max-w-5xl mx-auto mb-24">
          <p className="uppercase tracking-[0.15em] text-gray-700 font-medium">
            WELCOME TO ' HAPPYGIFTS '- YOUR OWN CUSTOMISED GIFTING STOP FOR ALL OCCASIONS !!
          </p>

          <p>
            India is a land of festivals and traditions. Here celebrating little little joys has been a tradition and a reason to be surrounded by the loved ones. Nowadays people love to express their feelings for their dear ones. They often do this by making them feel special in more than one way. Thus for every occasion and celebration there has to be something special and personalised to be given.
          </p>

          <p>
            We at HappyGifts enjoy creating hampers for every little celebration and achievement of yours and promote this culture of expressing love and warmth to each other.
          </p>

          <p>
            When you do not know what kind of gift you want to give to someone, just hop onto Happygifts.in and viola we have your back!! We have curated hampers for every reason and season. Gift boxes which are filled with goodies that are loved by everyone. These hampers will be worth all your searches. We offer an amazing variety of products that you can choose from to make your loved ones feel special and happy on their special day. From personalized gifts, to gift hampers, we have something for everyone!
          </p>

          <p>
            There are many benefits to shopping with HAPPYGIFTS. One of them is that we have a wide selection of items at competitive prices. Another benefit is that we offer free shipping on all orders over INR 999, which makes it easier for customers who want to send gifts over long distances.
          </p>
        </div>

        {/* 3. WHY HAPPYGIFTS Section - */}
        <div className="mb-12">
          <h2 className="text-3xl tracking-[0.2em] font-light uppercase text-[#333]">
            Why HappyGifts ?
          </h2>
        </div>

        {/* 4. Icons/Benefits Section with Dividers - */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center py-12 border-b border-gray-100 mb-20">
          {/* Benefit 1 */}
          <div className="flex flex-col items-center">
            <div className="w-28 h-24 bg-[#DEE5EF] rounded-[40%_60%_70%_30%/40%_50%_60%_70%] flex items-center justify-center mb-6">
               <img src={happyCustomerImg} alt="Happy Customers" className="w-12 h-12" />
            </div>
            <p className="font-normal tracking-wide text-gray-800">10k+ Happy Customers</p>
          </div>

          {/* Benefit 2 - Dotted Dividers side mein - */}
          <div className="flex flex-col items-center md:border-l md:border-r border-dotted border-gray-300 px-4">
            <div className="w-28 h-24 bg-[#FEF0DB] rounded-[60%_40%_30%_70%/50%_30%_70%_50%] flex items-center justify-center mb-6">
               <img src={shippingImg} alt="Shipping" className="w-12 h-12" />
            </div>
            <p className="font-normal tracking-wide text-gray-800">Shipping Pan India</p>
          </div>

          {/* Benefit 3 */}
          <div className="flex flex-col items-center">
            <div className="w-28 h-24 bg-[#FDE2E2] rounded-[30%_70%_50%_50%/50%_60%_40%_60%] flex items-center justify-center mb-6">
               <img src={qualityImg} alt="Quality" className="w-12 h-12" />
            </div>
            <p className="font-normal tracking-wide text-gray-800">Quality Gift Hampers</p>
          </div>
        </div>

        {/* 5. FROM FOUNDER'S DESK Section - */}
        <div className="mt-10">
          <h2 className="text-3xl tracking-[0.2em] font-light uppercase text-[#333] mb-12">
            From Founder's Desk
          </h2>
          
          <div className="space-y-6 text-gray-500 leading-relaxed font-light text-[16px] md:text-[18px] max-w-4xl mx-auto">
            <p>
              I'm Ruchi Jain, a 28 year old graduate who is always eager to try new things and loves to create things for their loved ones.
            </p>
            <p>
              I always wanted to have a business of my own. Initially I never had HappyGifts in my head, but my urge to give people gifts that are meaningful and just right for them ended up with HappyGifts. My husband being an entrepreneur himself helped me throughout the process of HappyGifts.
            </p>
            <p>
              We have created these hampers with utmost care and just love for you all. We hope these gift hampers are worth the smiles of your loved ones.
            </p>
          </div>
        </div>
        
      </main>
    </div>
  );
};

export default AboutUs;