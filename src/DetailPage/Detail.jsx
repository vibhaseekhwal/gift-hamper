import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productRoute";

export default function Detail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({});
  const [isZoomed, setIsZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const imageRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product)
    return <p className="text-center py-20 text-gray-500">Loading...</p>;

  const images = product.images || [];

  const nextSlide = () =>
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );

  const prevSlide = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;

    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2)",
    });
  };

  const resetZoom = () => {
    setZoomStyle({ transform: "scale(1)" });
    setIsZoomed(false);
  };

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen py-12 px-4 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">

        {/* ================= IMAGE SECTION ================= */}
        <div className="flex flex-col gap-6">

          {/* DESKTOP */}
          <div className="hidden md:flex gap-6">

            {images.length > 1 && (
              <div className="flex flex-col gap-4">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img.url}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-20 h-24 object-cover rounded-lg cursor-pointer border transition
                      ${
                        currentIndex === index
                          ? "border-pink-600 scale-105"
                          : "border-gray-200 hover:border-pink-400"
                      }`}
                    alt=""
                  />
                ))}
              </div>
            )}

            <div className="relative flex-1 overflow-hidden rounded-2xl shadow-xl bg-white">
              <img
                ref={imageRef}
                src={images[currentIndex]?.url}
                alt={product.name}
                style={isZoomed ? zoomStyle : {}}
                className="w-full h-[500px] object-cover transition duration-300 cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={resetZoom}
                onClick={() => setFullscreen(true)}
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md p-3 rounded-full"
                  >
                    ‹
                  </button>

                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md p-3 rounded-full"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          </div>

          {/* MOBILE */}
          <div className="md:hidden flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-xl shadow bg-white">
              <img
                ref={imageRef}
                src={images[currentIndex]?.url}
                alt={product.name}
                style={isZoomed ? zoomStyle : {}}
                className="w-full h-[380px] object-cover transition duration-300 cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={resetZoom}
                onClick={() => setFullscreen(true)}
              />

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 shadow p-2 rounded-full"
                  >
                    ‹
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 shadow p-2 rounded-full"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img.url}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-16 h-20 object-cover rounded-lg cursor-pointer border
                      ${
                        currentIndex === index
                          ? "border-pink-600"
                          : "border-gray-200"
                      }`}
                    alt=""
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ================= RIGHT DETAILS SECTION ================= */}
        <div className="flex flex-col justify-center">

          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900">
            {product.name}
          </h2>

          <div className="flex items-center gap-3 mt-3">
            <div className="text-yellow-500 text-lg">
              {"★".repeat(product.averageRating || 0)}
              {"☆".repeat(5 - (product.averageRating || 0))}
            </div>
            <span className="text-gray-500 text-sm">
              ({product.totalRatings || 0} reviews)
            </span>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <span className="text-3xl font-bold text-pink-600">
              ₹{product.discountPrice}
            </span>
            <span className="line-through text-gray-400 text-lg">
              ₹{product.actualPrice}
            </span>
          </div>

          <p className="text-green-600 mt-4 font-medium">
            Free Delivery in {product.deliveryDays} working days
          </p>

          {/* Quantity + Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center border rounded-full overflow-hidden shadow-sm">
              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="px-4 py-2 hover:bg-gray-100 transition"
              >
                -
              </button>
              <span className="px-6 py-2 border-x text-lg font-medium">
                {qty}
              </span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-2 hover:bg-gray-100 transition"
              >
                +
              </button>
            </div>

            <button className="bg-pink-600 hover:bg-pink-700 text-white px-10 py-3 rounded-full shadow-lg transition w-full sm:w-auto">
              ADD TO CART
            </button>
          </div>

          <button className="mt-4 border border-pink-600 text-pink-600 py-3 rounded-full hover:bg-pink-50 transition w-full sm:w-auto">
            CUSTOMIZE NOW
          </button>

          {/* Description */}
          <div className="mt-10 border-t pt-6">
            <h4 className="font-semibold text-lg mb-3 text-gray-800">
              Product Description
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3 text-gray-800">
                Hamper Includes
              </h4>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                {product.moreDetails}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FULLSCREEN */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xl"
            onClick={() => setFullscreen(false)}
          ></div>

          <img
            src={images[currentIndex]?.url}
            alt=""
            className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
