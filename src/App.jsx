import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";

import Navbar from "./header&footer/Navbar";
import "./app.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import TopHeader from "./header&footer/TopHeader";
import Footer from "./header&footer/Footer";

import DetailPage from "./Pages/DetailPage";
import BulkOrder from "./Pages/BulkOrder";
import Home from "./Pages/Home";
import AboutUs from "./Pages/About";
import Faqs from "./Pages/Faqs";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import ShippingReturnsPolicy from "./Pages/ShippingReturnsPolicy";
import TermsConditions from "./Pages/TermsConditions";
import CategoryProducts from "./Pages/CategoryProducts";
import Shop from "./Pages/Shop";

import Dashboard from "./adminDeshboard/Dashboard";
import AdminLogin from "./adminDeshboard/auth/AdminLogin";
import AdminForgotPassword from "./adminDeshboard/auth/AdminForgotPassword";

import UserAccount from "./UserDashboard/UserAccount";

// ✅ IMPORT AUTH MODAL PAGE
import UserLogin from "./adminDeshboard/auth/UserLogin";

export default function App() {

  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");

  // ✅ AUTH MODAL STATE
  const [openAuth, setOpenAuth] = useState(false);

  return (
    <>
      {!hideLayout && <TopHeader />}

      {/* Navbar ko prop bhej rahe hain */}
      {!hideLayout && <Navbar openAuthModal={() => setOpenAuth(true)} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
        <Route path="/ShippingReturnsPolicy" element={<ShippingReturnsPolicy />} />
        <Route path="/TermsConditions" element={<TermsConditions />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<DetailPage />} />
        <Route path="/bulk-orders" element={<BulkOrder />} />
        <Route path="/festival/category/:id" element={<CategoryProducts />} />

        {/* ADMIN */}
        <Route path="/admin-dashboard" element={<Dashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin-forgot-password" element={<AdminForgotPassword />} />

        {/* USER */}
        <Route path="/user-account" element={<UserAccount />} />
      </Routes>

      {!hideLayout && <Footer />}

      {/* ✅ AUTH MODAL */}
     // AUTH MODAL
<UserLogin
  isOpen={openAuth}
  onClose={() => setOpenAuth(false)}
/>

      {/* Toast */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}