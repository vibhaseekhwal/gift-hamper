import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; // ← yeh import add karna
import { forgotAdminPassword, resetAdminPassword } from "../../api/adminAuthRoute";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [adminId, setAdminId] = useState(""); // ← yahan setAdminId sahi se lowercase

  const navigate = useNavigate(); // ← redirect ke liye

  // Step 1: Send OTP
  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    toast.promise(
      forgotAdminPassword({ email })
        .then((res) => {
          setAdminId(res.adminId); // ← yahan set kar rahe ho
          setShowModal(true);
          return res; // toast ke liye
        })
        .catch((error) => {
          throw error?.response?.data?.message || "Failed to send OTP";
        }),
      {
        pending: "Sending OTP...",
        success: "OTP sent successfully ✅",
        error: {
          render({ data }) {
            return data || "Failed to send OTP ❌";
          },
        },
      }
    );
  };

  // Step 2: Reset password
  const handleResetPassword = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match ❌");
      return;
    }

    if (!adminId) {
      toast.error("Admin ID missing. Please try again.");
      return;
    }

    toast.promise(
      resetAdminPassword({
        adminId,
        email,
        otp,
        newPassword: password,
        confirmPassword,
      })
        .then((res) => {
          setShowModal(false);
          setEmail("");
          setOtp("");
          setPassword("");
          setConfirmPassword("");
          setAdminId("");
          setTimeout(() => {
            navigate("/admin/login");
          }, 3000);

          return res;
        })
        .catch((error) => {
          throw error?.response?.data?.message || "Invalid OTP or failed";
        }),
      {
        pending: "Resetting password...",
        success: "Password reset successfully ✅",
        error: {
          render({ data }) {
            return data || "Invalid OTP or failed ❌";
          },
        },
      }
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-gradient-to-br from-indigo-50 to-purple-50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl backdrop-blur-md border border-indigo-100"
      >
        <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Admin Forgot Password
        </h2>

        <form onSubmit={handleSendEmail} className="space-y-5">
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white transition-all duration-200 hover:from-purple-700 hover:to-indigo-700 focus:ring-4 focus:ring-purple-300"
          >
            Send OTP
          </button>
        </form>
      </motion.div>

      {/* OTP & Reset Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl relative"
            >
              <h3 className="mb-6 text-center text-2xl font-semibold text-gray-800">
                Reset Your Password
              </h3>

              <form onSubmit={handleResetPassword} className="space-y-5">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.trim())}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:outline-none"
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:outline-none"
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:outline-none"
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 py-3 font-semibold text-white transition-all duration-200 hover:from-emerald-700 hover:to-green-700 focus:ring-4 focus:ring-green-300"
                >
                  Reset Password
                </button>
              </form>

              <button
                onClick={() => setShowModal(false)}
                className="mt-4 w-full rounded-lg border border-gray-300 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminForgotPassword;