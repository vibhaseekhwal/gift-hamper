import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { getFilteredProducts } from "../api/productRoute";

export default function TopHeader() {

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // 🔥 Fetch all products once
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getFilteredProducts("");
        if (Array.isArray(data)) {
          setAllProducts(data);
        } else if (Array.isArray(data?.products)) {
          setAllProducts(data.products);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, []);

  // 🔥 Filter logic
  useEffect(() => {
    if (search.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = allProducts.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

    setResults(filtered.slice(0, 6)); // show only 6 max
  }, [search, allProducts]);

  // 🔥 Close dropdown when click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="hidden lg:flex items-center justify-between px-16 py-6 bg-white relative">

      {/* LEFT - Social Icons */}
      <div className="flex items-center gap-6 text-black text-lg">
        <FaFacebookF className="cursor-pointer hover:text-pink-600" />
        <FaInstagram className="cursor-pointer hover:text-pink-600" />
        <FaTwitter className="cursor-pointer hover:text-pink-600" />
        <FaLinkedinIn className="cursor-pointer hover:text-pink-600" />
        <FaPinterestP className="cursor-pointer hover:text-pink-600" />
      </div>

      {/* CENTER LOGO */}
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white text-xl transition-all duration-300 group-hover:scale-110">
          🎁
        </div>
        <h1 className="text-3xl font-semibold tracking-wide">
          Happy
          <span className="text-pink-600 group-hover:text-black transition">
            Gifts
          </span>
        </h1>
      </Link>

      {/* RIGHT - SEARCH */}
      <div ref={wrapperRef} className="relative w-80">

        <div className="flex items-center gap-3 border-b border-gray-400 pb-1">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            className="bg-transparent outline-none flex-1 text-sm"
          />
          <FiSearch className="text-lg text-gray-600" />
        </div>

        {/* 🔥 SEARCH RESULTS DROPDOWN */}
        {open && results.length > 0 && (
          <div className="absolute top-full mt-3 w-full bg-white shadow-2xl rounded-xl max-h-96 overflow-y-auto z-50">

            {results.map((item) => (
              <div
                key={item._id}
                onClick={() => {
                  navigate(`/product/${item._id}`);
                  setOpen(false);
                  setSearch("");
                }}
                className="flex items-center gap-4 p-4 hover:bg-gray-100 cursor-pointer transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-800">
                    {item.name}
                  </h4>

                  <div className="text-xs text-gray-500">
                    ₹{item.discountPrice}
                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}
