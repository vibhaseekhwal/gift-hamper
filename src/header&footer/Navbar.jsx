import { useState, useEffect } from "react";
import { Link , useNavigate} from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";
import { getVisibleCategories } from "../api/categoryRoute";

const NavItem = ({ children, to }) => {
  return (
    <Link
      to={to}
      className="group relative px-5 py-2 text-[13px] font-semibold uppercase tracking-wide transition-all duration-300 hover:text-white"
    >
      {/* Ribbon Background */}
      <span className="absolute inset-0 bg-gradient-to-r from-pink-400 to-pink-500 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 rounded"></span>

      {/* Text */}
      <span className="relative z-10">{children}</span>

      {/* Triangle Tail */}
      <span className="absolute right-[-14px] top-1/2 -translate-y-1/2
                       border-t-[18px] border-b-[18px]
                       border-t-transparent border-b-transparent
                       border-l-[14px] border-l-pink-500
                       opacity-0 transition-opacity duration-300
                       group-hover:opacity-100"></span>
    </Link>
  );
};

export default function Navbar({ openAuthModal }) {

  const [categories, setCategories] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const navigate = useNavigate();
  // ✅ USER ICON CLICK
  const handleUserClick = () => {
    const token = localStorage.getItem("userToken");

    if (token) {
      navigate("/user-account");
    } else {
      openAuthModal();
    }
  };

  useEffect(() => {

    const fetchCategories = async () => {
      try {
        const data = await getVisibleCategories();
        setCategories(data);
      } catch (error) {
        console.error("Category Fetch Error:", error);
      }
    };

    fetchCategories();

  }, []);

  const menuItems = [
    { name: "CREATE YOUR OWN BOX", path: "/create-box" },
    { name: "GIFT OF THE MONTH", path: "/gift" },
    { name: "BULK ORDERS", path: "/bulk-orders" },
    { name: "TRACK ORDER", path: "/track" },
  ];

  return (
    <>
      {/* Top Dotted Partition */}
      <div className="w-full border-t-2 border-dotted border-black"></div>

      {/* ================= TOP BAR ================= */}
      <div className="relative z-[999] bg-white  px-5 md:px-12 py-1.5 flex items-center justify-between border-b">

        {/* Mobile Logo */}
        <Link to="/" className="text-xl font-semibold md:hidden">
          Happy<span className="text-pink-600">Gifts</span>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden md:flex items-center gap-6 flex-1 ml-8 whitespace-nowrap">

          <NavItem to="/">HOME</NavItem>

          {/* ================= SHOP MEGA DROPDOWN ================= */}
          <div className="relative group">
            <button className="group relative px-5 py-2 text-[13px] font-semibold uppercase tracking-wide transition-all duration-300 hover:text-white">

              <span className="absolute inset-0 bg-gradient-to-r from-pink-400 to-pink-500 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 rounded"></span>

              <span className="relative z-10 flex items-center gap-1">
                SHOP
                <span className="text-xs transition-transform group-hover:rotate-180">
                  ▼
                </span>
              </span>

              <span className="absolute right-[-14px] top-1/2 -translate-y-1/2
                               border-t-[18px] border-b-[18px]
                               border-t-transparent border-b-transparent
                               border-l-[14px] border-l-pink-500
                               opacity-0 transition-opacity duration-300
                               group-hover:opacity-100"></span>
            </button>

            {/* Styled Mega Dropdown */}
            <div className="absolute left-0 top-full mt-6 
                            w-[800px] bg-white shadow-2xl rounded-xl
                            opacity-0 invisible group-hover:opacity-100
                            group-hover:visible transition-all duration-300
                            z-50 p-8">

              <div className="grid grid-cols-3 gap-10 text-sm">

                {/* Column 1 */}
                <div>
                  <h3 className="font-bold text-pink-600 mb-4 uppercase tracking-wide text-xs">
                    Shop By Category
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li><Link to="/shop" className="hover:text-pink-600 font-semibold">All Gifts</Link></li>
                    <li><Link to="/shop?newArrival=true" className="hover:text-pink-600 font-semibold">New Arrivals</Link></li>
                    <li><Link to="/shop?bestSeller=true" className="hover:text-pink-600 font-semibold">Best Sellers</Link></li>
                  </ul>
                </div>

                {/* Column 2 */}
                <div>
                  <h3 className="font-bold text-pink-600 mb-4 uppercase tracking-wide text-xs">
                    Recipients
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li><Link to="/shop?gender=male" className="hover:text-pink-600 font-semibold">Him</Link></li>
                    <li><Link to="/shop?gender=female" className="hover:text-pink-600 font-semibold">Her</Link></li>
                    <li><Link to="/shop?gender=unisex" className="hover:text-pink-600 font-semibold">both</Link></li>
                  </ul>
                </div>

                {/* Column 3 */}
                <div>
                  <h3 className="font-bold text-pink-600 mb-4 uppercase tracking-wide text-xs text-center">
                    Festival
                  </h3>
                  <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-gray-600">
                    {categories.length > 0 ? (
                      categories.map((cat) => (
                        <li key={cat._id}>
                          <Link
                            to={`/festival/category/${cat._id}`}
                            className="hover:text-pink-600 font-semibold whitespace-nowrap"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))
                    ) : (
                      <li>Loading...</li>
                    )}
                  </ul>
                </div>

              </div>
            </div>
          </div>

          {menuItems.map((item, i) => (
            <NavItem key={i} to={item.path}>
              {item.name}
            </NavItem>
          ))}
        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/cart" className="relative hover:text-pink-600 transition">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs px-1.5 rounded-full">
              0
            </span>
          </Link>
        <button
  onClick={handleUserClick}
  className="hover:text-pink-600 transition"
>
  <User size={20} />
</button>
        </div>

        {/* Mobile Hamburger */}
        <div
          className="md:hidden cursor-pointer text-2xl"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= MOBILE SIDEBAR ================= */}
      <div className={`fixed top-0 left-0 h-full w-[280px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>

        <div className="flex justify-between items-center p-5 border-b">
          <span className="text-lg font-semibold">Menu</span>
          <button onClick={() => setSidebarOpen(false)}>✕</button>
        </div>

        <div className="p-5 flex flex-col gap-4 text-sm">
          <Link to="/" onClick={() => setSidebarOpen(false)}>Home</Link>

          {menuItems.map((item, i) => (
            <Link key={i} to={item.path} onClick={() => setSidebarOpen(false)}>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
