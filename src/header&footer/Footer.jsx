import React from "react";
import { Link } from "react-router-dom"; 
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPinterestP, FaWhatsapp } from "react-icons/fa"; // FaWhatsapp import kiya

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-6 relative">
      
      {/* Top Footer Grid */}
      <div className="px-8 sm:px-15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Get in touch */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            GET IN TOUCH
          </h3>
          <p className="text-md text-gray-400 leading-relaxed mb-6">
            If you have any query, please feel free to reach us. We will get back
            to you as soon as we can.
          </p>

          <Link to="/contact">
            <button className="bg-white text-red-500 px-6 py-3 tracking-widest text-sm hover:bg-red-500 hover:text-white transition">
              CONTACT US
            </button>
          </Link>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            SHOP
          </h3>
          <ul className="space-y-3 text-md text-gray-400">
            <li className="hover:text-white cursor-pointer"><Link to="/shop">All Gifts</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/gift-of-the-month">Gift Of The Month</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/create-your-box">Create Your Own Box</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/new-arrivals">New Arrivals</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/best-sellers">Best Sellers</Link></li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            QUICK LINKS
          </h3>
          <ul className="space-y-3 text-md text-gray-400">
            <li className="hover:text-white cursor-pointer">
              <Link to="/about">About Us</Link>
            </li>
            <li className="hover:text-white cursor-pointer"><Link to="/blogs">Blogs</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/track-order">Track Order</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/bulk-orders">Bulk Orders</Link></li>
            <li className="hover:text-white cursor-pointer">
              <Link to="/faqs">FAQs</Link>
            </li>
            <li className="hover:text-white cursor-pointer"><Link to="/PrivacyPolicy">Privacy Policy</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/ShippingReturnsPolicy">ShippingReturnsPolicy</Link></li>
            <li className="hover:text-white cursor-pointer"><Link to="/TermsConditions">TermsConditions</Link></li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            SUBSCRIBE
          </h3>
          <p className="text-md text-gray-400 mb-4">For News & Special Offers</p>

          <input
            type="email"
            placeholder="Enter Email..."
            className="w-full bg-transparent border-b-2 border-gray-100 py-2 outline-none placeholder-gray-500"
          />

          <button className="text-red-200 mt-4 border-b-2 border-dotted border-red-300">
            Subscribe
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t-4 border-dotted border-gray-200 my-10"></div>

      {/* Bottom footer */}
      <div className="px-8 sm:px-15 mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <p className="text-md">
          Copyright© 2026 Happy Gifts. All Rights Reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4">
          <SocialIcon icon={<FaFacebookF />} />
          <SocialIcon icon={<FaInstagram />} />
          <SocialIcon icon={<FaTwitter />} />
          <SocialIcon icon={<FaLinkedinIn />} />
          <SocialIcon icon={<FaPinterestP />} />
        </div>
      </div>

      {/* WhatsApp floating - SS ke jaisa styling */}
      <a
        href="https://wa.me/918619451634"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-40 left-0 z-50 transition-transform hover:scale-110 drop-shadow-md"
      >
        <FaWhatsapp size={50} color="#25D366" />
      </a>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 bg-gray-600 flex items-center justify-center rounded hover:bg-gray-500 cursor-pointer transition">
    {icon}
  </div>
);

export default Footer;