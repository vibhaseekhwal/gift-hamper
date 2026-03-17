import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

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

          <button className="bg-white text-red-500 px-6 py-3 tracking-widest text-sm hover:bg-red-500 hover:text-white transition">
            CONTACT US
          </button>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            SHOP
          </h3>
          <ul className="space-y-3 text-md text-gray-400">
            <li className="hover:text-white cursor-pointer">All Gifts</li>
            <li className="hover:text-white cursor-pointer">Gift Of The Month</li>
            <li className="hover:text-white cursor-pointer">Create Your Own Box</li>
            <li className="hover:text-white cursor-pointer">New Arrivals</li>
            <li className="hover:text-white cursor-pointer">Best Sellers</li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white text-lg font-semibold tracking-wide mb-4">
            QUICK LINKS
          </h3>
       <ul className="space-y-3 text-md text-gray-400">
  
  <li>
    <Link to="/about" className="hover:text-white cursor-pointer">
      About Us
    </Link>
  </li>

  <li>
    <Link to="/blogs" className="hover:text-white cursor-pointer">
      Blogs
    </Link>
  </li>

  <li>
    <Link to="/track" className="hover:text-white cursor-pointer">
      Track Order
    </Link>
  </li>

  <li>
    <Link to="/bulk-orders" className="hover:text-white cursor-pointer">
      Bulk Orders
    </Link>
  </li>

  <li>
    <Link to="/faqs" className="hover:text-white cursor-pointer">
      FAQs
    </Link>
  </li>

  <li>
    <Link to="/PrivacyPolicy" className="hover:text-white cursor-pointer">
      Privacy Policy
    </Link>
  </li>

  <li>
    <Link to="/ShippingReturnsPolicy" className="hover:text-white cursor-pointer">
      Shipping & Returns Policy
    </Link>
  </li>

  <li>
    <Link to="/TermsConditions" className="hover:text-white cursor-pointer">
      Terms & Conditions
    </Link>
  </li>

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

      {/* WhatsApp floating */}
      <a
        href="https://wa.me/918619451634"
        className="fixed bottom-6 left-6 bg-green-500 w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
      >
        <svg viewBox="0 0 32 32" fill="white" className="w-7 h-7">
          <path d="M16.001 3C8.82 3 3 8.821 3 16c0 2.877.937 5.534 2.528 7.686L4 29l5.475-1.438A12.94 12.94 0 0016 29c7.18 0 13-5.821 13-13S23.181 3 16.001 3zm0 23.5c-2.29 0-4.46-.663-6.31-1.92l-.45-.285-3.25.853.868-3.17-.294-.463A10.42 10.42 0 015.5 16c0-5.79 4.71-10.5 10.501-10.5C21.79 5.5 26.5 10.21 26.5 16S21.79 26.5 16.001 26.5z" />
        </svg>
      </a>
    </footer>
  );
};

const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 bg-gray-600 flex items-center justify-center rounded hover:bg-gray-500 cursor-pointer">
    {icon}
  </div>
);

export default Footer;