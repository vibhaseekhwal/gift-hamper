



import React, { useState } from "react";
import { createBulkOrder } from "../api/bulkOrderRoute";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BulkOrder = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    quantity: 1,
    occasion: "",
  });

  const [loading, setLoading] = useState(false);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "quantity" && Number(value) < 1) {
      setFormData({ ...formData, quantity: 1 });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.quantity < 1) {
      toast.error("Minimum order quantity must be at least 1");
      return;
    }

    try {
      setLoading(true);
      await createBulkOrder(formData);

      toast.success("Bulk order submitted successfully 🎉");

      // reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        quantity: 1,
        occasion: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Submission failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-24">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-1xl md:text-2xl font-semibold tracking-wide text-gray-800">
          BULK ORDERS
        </h1>
        <p className="text-gray-500 mt-3 text-sm md:text-[18px] leading-relaxed">
         Got to celebrate on a large scale? Do not worry. We have got you sorted.
We accept bulk orders and that too at affordable prices. So quickly fill in a few details here and we will reach out to you.!!
        </p>
      </div>

      <div className="md:px-15 px-0 mx-auto">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <div>
            <label className="text-sm">Name <span className="text-red-800">*</span></label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div>
            <label className="text-sm">Email <span className="text-red-800">*</span></label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div>
            <label className="text-sm">Phone <span className="text-red-800">*</span></label>
            <input
              type="text"
              name="phone"
              required
              placeholder="Enter your phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div>
            <label className="text-sm">Company</label>
            <input
              type="text"
              name="company"
              placeholder="Enter company name"
              value={formData.company}
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div>
            <label className="text-sm">
              Min. Order Quantity <span className="text-red-800">*</span>
            </label>
            <input
              type="number"
              name="quantity"
              min="1"
              required
              placeholder="Enter quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div>
            <label className="text-sm">Occasion</label>
            <input
              type="text"
              name="occasion"
              value={formData.occasion}
              placeholder="Enter occasion"
              onChange={handleChange}
              className="w-full border border-gray-300 px-6 py-1"
            />
          </div>

          <div className="sm:col-span-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="border border-red-600 text-red-600 px-6 py-2 tracking-widest hover:bg-red-500 hover:text-white transition"
            >
              {loading ? "Submitting..." : "SUBMIT"}
            </button>
          </div>
        </form>
      </div>

         {/* Contact Section */}
      <div className="text-center mt-20">
        <h2 className="text-xl md:text-2xl tracking-wide text-gray-700">
          IN A HURRY ? CONTACT US RIGHT AWAY
        </h2>

        <div className="mt-6 text-gray-600 space-y-5">
          <p>Email : hello@happygifts.in</p>
          <p>Phone : +91-8619451634</p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918619451634"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 bg-green-500 w-14 h-14 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          className="w-7 h-7"
        >
          <path d="M16.001 3C8.82 3 3 8.821 3 16c0 2.877.937 5.534 2.528 7.686L4 29l5.475-1.438A12.94 12.94 0 0016 29c7.18 0 13-5.821 13-13S23.181 3 16.001 3zm0 23.5c-2.29 0-4.46-.663-6.31-1.92l-.45-.285-3.25.853.868-3.17-.294-.463A10.42 10.42 0 015.5 16c0-5.79 4.71-10.5 10.501-10.5C21.79 5.5 26.5 10.21 26.5 16S21.79 26.5 16.001 26.5zm5.73-7.77c-.312-.156-1.847-.91-2.134-1.015-.286-.104-.494-.156-.702.156s-.807 1.015-.99 1.224c-.182.208-.364.234-.676.078-.312-.156-1.317-.485-2.51-1.546-.927-.826-1.553-1.847-1.735-2.159-.182-.312-.019-.48.137-.635.14-.139.312-.364.468-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.702-1.692-.962-2.315-.252-.606-.508-.523-.702-.533l-.598-.01c-.208 0-.546.078-.832.39s-1.092 1.066-1.092 2.6c0 1.534 1.118 3.015 1.274 3.223.156.208 2.202 3.364 5.335 4.716.746.322 1.327.514 1.78.658.748.238 1.429.204 1.967.124.6-.089 1.847-.754 2.108-1.48.26-.728.26-1.352.182-1.48-.078-.13-.286-.208-.598-.364z" />
        </svg>
      </a>

      <ToastContainer />
    </div>
  );
};

export default BulkOrder;
