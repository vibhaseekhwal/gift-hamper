import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./header&footer/Navbar";
import "./app.css";
import TopHeader from "./header&footer/TopHeader";
import DetailPage from "../src/Pages/DetailPage"; 
import BulkOrder from "./Pages/BulkOrder"; 
import Footer from "./header&footer/Footer";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Faqs from "./Pages/Faqs"; // 1. Faqs ko import karein
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import ShippingReturnsPolicy from "./Pages/ShippingReturnsPolicy";
import TermsConditions from "./Pages/TermsConditions";
import Dashboard from "./adminDeshboard/Dashboard";
import CategoryProducts from "../src/Pages/CategoryProducts";
import Shop from "../src/Pages/Shop";

export default function App() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <TopHeader />}
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        
        {/* 2. Path ko /about kar diya taaki Footer link se match ho */}
        <Route path="/about" element={<AboutUs />} /> 
        
        {/* 3. FAQ ka missing route add kiya */}
        <Route path="/faqs" element={<Faqs />} /> 
        {/* 4. PrivacyPolicy ka missing route add kiya */}
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} /> 
        {/* 5. ShippingReturnsPolicy ka missing route add kiya */}
        <Route path="/ShippingReturnsPolicy" element={<ShippingReturnsPolicy />} /> 
        {/* 6.TermsConditions  ka missing route add kiya */}
        <Route path="/TermsConditions" element={<TermsConditions/>} /> 
        
        <Route path="/product/:id" element={<DetailPage />} />
        <Route path="/bulk-orders" element={<BulkOrder />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/festival/category/:id" element={<CategoryProducts />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}