import React from "react";
import { Link } from "react-router-dom";

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      
      {/* Breadcrumbs - Matches image_45f911.png */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 pt-6 md:pt-10">
        <nav className="text-[12px] sm:text-[14px] tracking-wide text-gray-500">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-black font-bold">Terms & Conditions</span>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 py-8 md:py-12">
        
        {/* Title - Centered with tracking as per image_45f911.png */}
        <h1 className="text-xl sm:text-2xl md:text-[28px] font-normal tracking-[0.3em] text-center mb-10 md:mb-16 uppercase text-gray-800">
          TERMS & CONDITIONS
        </h1>

        {/* Content Wrapper - Left Aligned */}
        <div className="space-y-6 md:space-y-8 leading-[1.7] md:leading-[1.9] text-[#555] font-light text-[14px] md:text-[15px] max-w-6xl text-left">
          
          <p>
            By using Happygifts.in, you indicate that you have understood these Terms and Conditions and accept them as the legal equivalent of a signed, written contract, binding you to these Terms and Conditions. Happygifts.in recommends that you carefully read the Terms and Conditions each time you visit the Website as the Terms & Conditions may affect your rights.
          </p>

          <p>
            If you find any discrepancy you may reach us at <span className="text-gray-600">hello@happygifts.in</span> or do not use the Website for its intended usage.
          </p>

          <p>
            Happygifts cannot be held responsible for incorrect product selection. The client acknowledges that it is their sole responsibility to determine that the products ordered are appropriate for the purpose for which they are intended. Happygifts.in cannot be held liable for incorrect item selection. The order is only accepted by Happygifts.in once it has been confirmed through our Order page.
          </p>

          <p>
            When you make an order, you are making an offer to purchase, and such an offer is subject to acceptance of Happygifts.in. Your receipt of an order confirmation from Happygitfs.in does not signify our acceptance of your order, nor does it constitute confirmation of our offer to sell. Happygifts.in reserves the right at any time after receipt of your order to accept or decline or cancel your order (in whole or in part) for any reason whatsoever. Happygifts.in shall be entitled to reasonably refuse any order placed by the customer. Happygifts.in shall under no circumstances be liable to the customer in any way if for any reason it fails to deliver or fails to deliver on time any order or part of an order placed with us.
          </p>

          {/* image_45fbd8.png Content */}
          <p>
            If it is not mentioned, your order does not include freight insurance.
          </p>

          <p>
            The delivery address should be easily accessible for the couriers. Courier drop off will be at the front door of the address provided to us. Generally it takes about 3-5 working days for delivery from the day of dispatch. If in case it takes more time to reach your destination due to valid reasons like Distant Geographical Location or Non-Serviceable Code, it will be communicated to you. In some cases the products can also be delayed due to some situational lags that strike over in the process unexpectedly. If time taken to deliver the parcel increases due to any such reasons, then we are not to be held responsible and the order still remains active, serviceable, and payable.
          </p>

          <p>
            Our return policy allows you to claim for returns within 3 days after the delivery. You can get in touch with our customer executive to apply for returns in the case of any damage, inconsistency, wrong product or defect. If you are claiming it after the 3 days have bygone then it will be considered as sold and will not be entertained for returns.
          </p>

          <p>
            Any order is subject to cancellation by Happygifts.in due to Acts beyond their control including but not limited to: inability to secure materials, supplies or power, riots, strikes, lockouts, labour disputes, civil disturbance, acts of God or fire.
          </p>

          {/* image_45fbff.png Content */}
          <p>
            Happygifts.in and its affiliates attempt to be as accurate as possible. However, HappyGifts.in does not warrant that product descriptions or other content on this site are accurate, complete, reliable, current, or error-free. If a product is not as described, your sole remedy will be to return the item in an unused condition in compliance to the terms and conditions as outlined above.
          </p>

          <p>
            Product prices and details for the products are subject to change without notice. We reserve the right to change or discontinue the service (or any part or content thereof) without any notice at any time. Also, we shall not be liable to you or to any third-party for any upgradation, price change, suspension or discontinuance of the Service. All the prices of the products mentioned on the site are in Indian Rupees and are inclusive of all taxes.
          </p>

          <p className="pb-16 md:pb-20">
            All rights, including copyright, in this website are owned by or licensed to HappyGifts.in. Any use of the website or its contents, including copying/storing it in whole or part, other than for your personal, non-commercial use, is prohibited. You shall not modify, distribute or repost anything on the website for any purpose.
          </p>

        </div>
      </div>
    </div>
  );
};

export default TermsConditions;