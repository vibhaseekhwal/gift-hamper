import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react'; // MessageCircle hata diya gaya
import { Link } from 'react-router-dom';

const Faqs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "How can I place an order?",
      answer: "To place an order you can click on shop option and then choose from the variety of options available on the website. You can also curate your own hamper according to your liking and budget."
    },
    {
      question: "How can I customise my hamper?",
      answer: "To create your own hamper follow these simple steps : 1. Go to \"create your own box\" page from the menu. 2. Select box, products & cards you want in your customised box. 3. Add your final box to the cart and then proceed for the checkout."
    },
    {
      question: "Are the gift boxes Reusable?",
      answer: "Yes the gift boxes that we provide are rigid boxes and reusable."
    },
    {
      question: "How long will my order take to reach me?",
      answer: "Express shipping takes 4-5 working days whereas standard shipping will take 6-8 working days. You can also track your order from the link given."
    },
    {
      question: "Do you deliver to my city?",
      answer: "We are shipping pan India. In case none of the shipping company is able to deliver then we ship your order through post."
    },
    {
      question: "How to return my order?",
      answer: "Return is eligible for products that are defective or damaged. To know further about the returns go through the return policy."
    },
    {
      question: "When will I get my refund?",
      answer: "It takes 4-5 working days for amount to be refunded and it takes upto 2-3 days for it to get reflected in your account. Moreover you get refund for the products that fall under the refund policy."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 relative overflow-x-hidden">
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-12">
        
        {/* --- Breadcrumb --- */}
        <nav className="text-[10px] md:text-sm mb-6 md:mb-12 text-gray-500 font-light flex items-center space-x-2">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <span>/</span>
          <span className="font-medium text-black uppercase tracking-wider">FAQ</span>
        </nav>

        {/* --- FAQ Heading Section --- */}
        <h1 className="text-xl md:text-3xl tracking-[0.15em] font-light mb-8 md:mb-16 uppercase text-center text-[#333]">
          POPULAR QUESTIONS
        </h1>

        {/* --- FAQ Accordion List --- */}
        <div className="max-w-5xl mx-auto border-t border-gray-200 mb-16">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => toggleFaq(index)}
                  className={`w-full py-4 md:py-6 flex justify-between items-center text-left transition-all duration-300 px-2 md:px-4 group ${
                    isOpen ? 'bg-[#f4f9ff]' : 'bg-transparent hover:bg-gray-50'
                  }`}
                >
                  <span className={`text-[14px] md:text-[17px] tracking-wide transition-colors leading-snug pr-4 ${
                    isOpen ? 'text-[#a66d6d] font-normal' : 'text-gray-700 font-light group-hover:text-black'
                  }`}>
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-4 h-4 md:w-5 md:h-5 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#a66d6d]' : 'text-gray-400'
                    }`} 
                  />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pt-2 pb-6 md:pb-8 px-4 md:px-8 text-gray-600 font-light leading-relaxed text-[13px] md:text-[16px]">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </main>
    </div>
  );
};

export default Faqs;