import { useState } from "react";
import {
  FiUser,
  FiShoppingBag,
  FiHeart,
  FiLock,
  FiHelpCircle,
  FiLogOut,
  FiMenu,
  FiX,
  FiArrowLeft,
} from "react-icons/fi";

/* ================= SIMPLE TABS ================= */

const DashboardTab = () => (
  <>
    <h2 className="text-3xl font-semibold mb-4">Welcome Back 👋</h2>
    <p className="text-gray-600">
      Manage your orders, wishlist and profile details easily from here.
    </p>
  </>
);

const OrdersTab = () => (
  <div className="py-10 text-center">
    <h2 className="text-2xl font-semibold mb-4">Order History</h2>
    <p className="text-gray-500 mb-6">No Orders Found</p>
    <button className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
      <FiArrowLeft className="inline mr-2" />
      SHOP NOW
    </button>
  </div>
);

const WishlistTab = () => (
  <div className="py-10 text-center">
    <h2 className="text-2xl font-semibold mb-4">Wishlist</h2>
    <p className="text-gray-500 mb-6">No Items Found</p>
    <button className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
      <FiArrowLeft className="inline mr-2" />
      EXPLORE GIFTS
    </button>
  </div>
);

const ProfileTab = () => (
  <div>
    <h2 className="text-2xl font-semibold mb-6">Edit Profile</h2>

    <div className="grid md:grid-cols-2 gap-6">
      <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="Name" />
      <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="Username" />
      <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="Email" />
      <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="Phone" />
    </div>

    <button className="mt-8 px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
      SAVE PROFILE
    </button>
  </div>
);

const SecurityTab = () => (
  <div>
    <h2 className="text-2xl font-semibold mb-6">Password & Security</h2>

    <div className="space-y-5">
      <input className="border p-3 w-full focus:outline-none focus:border-red-500" placeholder="Old Password" />
      <div className="grid md:grid-cols-2 gap-5">
        <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="New Password" />
        <input className="border p-3 focus:outline-none focus:border-red-500" placeholder="Confirm Password" />
      </div>

      <button className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition">
        CHANGE PASSWORD
      </button>
    </div>
  </div>
);

const SupportTab = () => (
  <div className="py-10 text-center">
    <h2 className="text-2xl font-semibold mb-4">Help & Support</h2>
    <p className="text-gray-600">📧 hello@happygifts.in</p>
    <p className="text-gray-600">📞 +91-8619451634</p>
  </div>
);

/* ================= MAIN COMPONENT ================= */

export default function UserAccount() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FiUser /> },
    { id: "orders", label: "Orders", icon: <FiShoppingBag /> },
    { id: "wishlist", label: "Wishlist", icon: <FiHeart /> },
    { id: "profile", label: "Profile", icon: <FiUser /> },
    { id: "security", label: "Security", icon: <FiLock /> },
    { id: "support", label: "Support", icon: <FiHelpCircle /> },
    { id: "logout", label: "Logout", icon: <FiLogOut /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "orders": return <OrdersTab />;
      case "wishlist": return <WishlistTab />;
      case "profile": return <ProfileTab />;
      case "security": return <SecurityTab />;
      case "support": return <SupportTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <div className="min-h-screen pt-5 bg-white">

      <div className="flex relative">

        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed md:relative top-0 left-0 h-full w-64 bg-gray-100 border-r z-50 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0`}
        >
          <div className="md:hidden flex justify-end p-4">
            <button onClick={() => setIsOpen(false)}>
              <FiX size={22} />
            </button>
          </div>

          <div className="px-6 py-6 text-lg font-semibold border-b">
            My Account
          </div>

          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`w-full text-left px-6 py-4 flex items-center gap-3 transition
              ${
                activeTab === item.id
                  ? "bg-red-100 text-red-600 font-semibold"
                  : "hover:bg-gray-200 text-gray-700"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-10">
          {renderContent()}
        </div>

      </div>

      {/* Hamburger */}
      <button
        className="md:hidden fixed top-24 right-4 bg-white shadow-lg p-2 rounded-full z-50"
        onClick={() => setIsOpen(true)}
      >
        <FiMenu size={22} />
      </button>

    </div>
  );
}