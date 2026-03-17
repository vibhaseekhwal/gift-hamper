import { useEffect, useState } from "react";
import { getProductRatings } from "../api/ratingRoute";

const Review = ({ product }) => {
  const [activeTab, setActiveTab] = useState("details");
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  if (!product) return null;

  const fetchReviews = async () => {
    try {
      setLoadingReviews(true);
      const data = await getProductRatings(product._id);
      setReviews(data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    if (activeTab === "reviews") {
      fetchReviews();
    }
  }, [activeTab, product._id]);

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        {/* ===== TAB HEADERS ===== */}
        <div className="flex justify-center gap-6 md:gap-12 border-b border-gray-200 pb-4">
          {["details", "shipping", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative uppercase font-semibold tracking-wide text-sm md:text-base pb-3 transition-all duration-300 ${
                activeTab === tab
                  ? "text-pink-600"
                  : "text-gray-600 hover:text-pink-600"
              }`}
            >
              {tab === "details" && "More Details"}
              {tab === "shipping" && "Shipping Information"}
              {tab === "reviews" && "Reviews"}

              {/* Active underline animation */}
              <span
                className={`absolute left-0 bottom-0 h-[2px] bg-pink-600 transition-all duration-300 ${
                  activeTab === tab ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* ===== TAB CONTENT ===== */}
        <div className="mt-10 text-gray-700 leading-7 text-sm md:text-base">

          {/* ===== DETAILS ===== */}
          {activeTab === "details" && (
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <p>{product.moreDetails || "No details available."}</p>

              {product.description && (
                <>
                  <h4 className="mt-6 font-semibold text-lg text-gray-900">
                    About The Box & Packaging
                  </h4>
                  <p className="mt-2 text-gray-600">
                    {product.description}
                  </p>
                </>
              )}
            </div>
          )}

          {/* ===== SHIPPING ===== */}
          {activeTab === "shipping" && (
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              {product.shippingInformation ? (
                <p>{product.shippingInformation}</p>
              ) : (
                <ul className="list-disc ml-6 space-y-2 text-gray-600">
                  <li>Orders processed within 1-2 business days.</li>
                  <li>Express shipping takes 3-5 days.</li>
                  <li>Free shipping above ₹999.</li>
                  <li>Tracking details sent after dispatch.</li>
                </ul>
              )}
            </div>
          )}

          {/* ===== REVIEWS ===== */}
          {activeTab === "reviews" && (
            <div className="space-y-6">

              {loadingReviews && (
                <p className="text-center text-gray-500">
                  Loading reviews...
                </p>
              )}

              {!loadingReviews && reviews.length === 0 && (
                <p className="text-center text-gray-500">
                  No reviews yet.
                </p>
              )}

              {!loadingReviews &&
                reviews.map((review) => (
                  <div
                    key={review._id}
                    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
                  >
                    <div className="flex items-start gap-4">

                      {/* Avatar */}
                      <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center font-semibold text-lg">
                        {review.userName?.charAt(0).toUpperCase() || "👤"}
                      </div>

                      <div className="flex-1">

                        {/* Stars */}
                        <div className="text-yellow-500 text-lg">
                          {"★".repeat(review.rating)}
                          {"☆".repeat(5 - review.rating)}
                        </div>

                        {/* Review Text */}
                        <p className="mt-2 text-gray-600">
                          {review.userDescription}
                        </p>

                        {/* Name */}
                        <p className="mt-3 font-semibold text-gray-800">
                          {review.userName}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Review;
