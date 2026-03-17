import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      
      {/* Breadcrumbs - Responsive text and padding */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 pt-6 md:pt-10">
        <nav className="text-[12px] sm:text-[14px] tracking-wide text-gray-500">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-black font-bold">Privacy policy</span>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 py-8 md:py-12">
        
        {/* Title - Responsive size and letter spacing */}
        <h1 className="text-xl sm:text-2xl md:text-[28px] font-normal tracking-[0.2em] sm:tracking-[0.4em] text-center mb-10 md:mb-16 uppercase text-gray-800">
          PRIVACY POLICY
        </h1>

        {/* Content Wrapper - Left Aligned with responsive text size */}
        <div className="space-y-6 md:space-y-8 leading-[1.6] md:leading-[1.8] text-[#555] font-light text-[14px] md:text-[15px] max-w-5xl text-left">
          
          <p>
            Our Privacy Policy explains how an individual's personal information
            is collected, used, and shared when you visit or make a purchase
            from <span className="text-gray-400">www.happygifts.in</span> .
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Personal Information We Collect:
            </h2>
            <p className="mb-4 md:mb-6">
              When a person visits the Site, we automatically collect information about the used device, including information related to your web browser, IP address, time zone, and some of the cookies that are installed on the device. As when you go through the website, we also collect information about the individual web pages or products that you view, what websites or search terms referred you to our Site, and information on how you interacted with the Site. We call this automatically-collected information as “Device Information”.
            </p>
            
            <p className="mb-3 md:mb-4">
              We collect the Device Information by using the following techniques:
            </p>
            <p className="mb-4 md:mb-6">
              “Cookies” are data files which are placed on your device or computer and includes an anonymous unique identifier. Thus when you make a purchase or attempt to make a purchase through the Site, we collect certain information from you like your name, address, mobile number etc. We call this information as “Order Information”.
            </p>
            <p>
              When we talk about “Personal Information” in this Privacy Policy, we are talking about Device Information and Order Information.
            </p>
          </section>

          {/* Section 2 - How We Use Your Personal Information? */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              How We Use Your Personal Information?
            </h2>
            <p className="mb-3 md:mb-4">
              The Order Information that we collect is generally to complete the orders placed through the Site. We use the Order Information to:
            </p>
            <div className="space-y-1 mb-4 md:mb-6 ml-1 text-sm md:text-base">
              <p>- Communicate with the Client;</p>
              <p>- Scan our orders for potential risk or fraud; and</p>
              <p>- When in accordance with the preferences you have shared, we provide you with desired results.</p>
            </div>
            <p>
              We use the Device Information that we have collected to help us screen for potential risk and fraud (in particular, your IP address), and generally to enhance and optimize our Site.
            </p>
          </section>

          {/* Section 3 - Sharing */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Sharing Your Personal Information:
            </h2>
            <p className="mb-3 md:mb-4">
              We share the given Personal Information with the third parties to help us use your Personal Information. For example: We use Google Analytics to help us understand how our customers are using the Site.
            </p>
            <p>
              We might also share your Personal Information to comply with the laws and regulations applied.
            </p>
          </section>

          {/* Section 4 - Advertising */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Behavioural Advertising:
            </h2>
            <p>
              We use your Personal Information to provide you the aimed advertisements that may be of interest to you.
            </p>
          </section>

          {/* Section 5 - Do Not Track */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Do Not Track:
            </h2>
            <p>
              Please note that we never alter the website’s data collection. We never use practices when we see a Do Not Track signal on your browser.
            </p>
          </section>

          {/* Section 6 - Data Retention */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Data Retention:
            </h2>
            <p>
              When an order is placed through the Site, we try to maintain the Order Information given by you for our records unless and until you want us to delete this information.
            </p>
          </section>

          {/* Section 7 - Changes */}
          <section className="pb-16 md:pb-20">
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-3 md:mb-4">
              Changes:
            </h2>
            <p>
              We can update and upgrade this privacy policy from time to time in order to reflect changes in our practices.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;