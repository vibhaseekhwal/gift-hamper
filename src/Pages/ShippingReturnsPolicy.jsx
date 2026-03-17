import React from "react";
import { Link } from "react-router-dom";

const ShippingReturnsPolicy = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      
      {/* Breadcrumbs - Responsive Alignment */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 pt-6 md:pt-10">
        <nav className="text-[12px] sm:text-[14px] tracking-wide text-gray-500">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-black font-bold italic">Shipping & Returns</span>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 py-8 md:py-12">
        
        {/* Title - Wide tracking centered as per image_4580b1.png */}
        <h1 className="text-xl sm:text-2xl md:text-[28px] font-normal tracking-[0.3em] text-center mb-12 md:mb-16 uppercase text-gray-800">
          SHIPPING & RETURNS
        </h1>

        {/* Content Wrapper - Left Aligned */}
        <div className="space-y-8 leading-[1.7] md:leading-[1.8] text-[#555] font-light text-[14px] md:text-[15px] max-w-5xl text-left">
          
          <p>
            Thanks for trusting and shopping with HappyGifts.in You are our valued customer and it’s our utmost priority to serve you in the best way possible. Thus, we ensure the following things:
          </p>

          {/* SHIPMENT POLICY */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-4 uppercase tracking-wider">
              SHIPMENT POLICY
            </h2>
            <div className="space-y-3">
              <p>- Happygifts.in is committed to delivering your order within the fastest time frame while ensuring safety with the highest quality packaging.</p>
              <p>- Generally, prepaid orders are dispatched in 2 working days and are delivered within 5-7 working days in all metro cities and within 7-9 working days in the rest of India from the date of dispatch.</p>
              <p>- Orders are shipped on weekdays only and not weekend. In case if there is high volume of orders, few shipments might be delayed by a few days. Thus the delivery is also postponed by a few days accordingly. In case that happens, same will be communicated to you via message and mail.</p>
              <p>- To ensure that the order reaches you in the desired condition, in the shortest span of time, we ship them through the best shipping companies.</p>
              <p>- In case none of the private services delivers in your area, we ship through India-Post (Speed-Post) after getting confirmation by the customers.</p>
            </div>
          </section>

          {/* RETURN & REPLACEMENT POLICY */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-4 uppercase tracking-wider">
              RETURN & REPLACEMENT POLICY:
            </h2>
            <p className="mb-4 font-normal text-gray-700">
              PLEASE NOTE: KINDLY MAKE SURE THAT YOU TAKE AN UNBOXING VIDEO OF THE ORDER RECEIVED IN ORDER TO CLAIM ANY RETURNS, REPLACEMENTS OR REFUNDS.
            </p>
            <div className="space-y-3">
              <p>- To return or exchange a product or report any harm on the way, please reach out to our customer care within 24 hours of delivery.</p>
              <p>- To be eligible for a return, the product must be unused and should be in the same condition in which you received it. It should be in its original packaging.</p>
              <p>- Only defective or damaged products are eligible for returns and refunds. Tampered goods are not eligible for returns and replacements.</p>
              <p>- Do provide your order number, transaction date, delivery address, unboxing video and images of the defective item. Our customer care will investigate the issue and will reach out to you within 48 working hours.</p>
              <p>- Only items sold at MRP may be refunded. unfortunately, items sold in sale cannot be refunded.</p>
              <p>- Additional non-returnable items are:</p>
              <div className="pl-6 space-y-2">
                <p>- Personalised products</p>
                <p>- Intimate or sanitary goods</p>
                <p>- Perishable items like food, flowers etc.</p>
                <p>- Hazardous materials</p>
                <p>- Gift cards</p>
                <p>- Or health and personal care items.</p>
              </div>
            </div>
          </section>

          {/* CANCELLATION POLICY */}
          <section>
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-4 uppercase tracking-wider">
              CANCELLATION POLICY
            </h2>
            <p>
              Any order, paid or unpaid, we do not allow cancellation. For more please contact us via the contact us link.
            </p>
          </section>

          {/* PAYMENTS */}
          <section className="pb-16 md:pb-20">
            <h2 className="text-[16px] md:text-[17px] font-normal text-gray-900 mb-4 uppercase tracking-wider">
              PAYMENTS:
            </h2>
            <p>
              If payment is done by credit card, then refunds will be issued to the original credit card provided at the time of purchase, and in case of payment gateway name payments refund will be processed in the same account.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default ShippingReturnsPolicy;