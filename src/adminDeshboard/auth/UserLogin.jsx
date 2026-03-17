import React, { useState, useRef, useEffect } from "react";
import AuthModal from "../auth/UserModal";
import { toast } from "react-toastify";

import {
  registerUser,
  verifyUserEmail,
  resendUserOtp,
  loginUser,
} from "../../api/userAuthRoute";

// Yeh line add kar dena (path apne project ke hisab se sahi kar lena)
import ForgotPasswordReset from "../auth/ForgotPassword";  // ya "../auth/ForgotPasswordReset"

const UserLogin = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState("login");
  const [showOtp, setShowOtp] = useState(false);

  // Yeh naya state Forgot Password modal ke liye
  const [showForgotReset, setShowForgotReset] = useState(false);

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: ""
  });

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const otpRefs = useRef([]);

  useEffect(() => {
    while (otpRefs.current.length < 6) {
      otpRefs.current.push(React.createRef());
    }
  }, []);

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (!showOtp || timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [showOtp, timer]);

  useEffect(() => {
    if (timer === 0) setCanResend(true);
  }, [timer]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;

    if (value !== "" && !/^[0-9]$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] !== "") return;

      if (index > 0) {
        e.preventDefault();
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        otpRefs.current[index - 1].current?.focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      otpRefs.current[index - 1].current?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      e.preventDefault();
      otpRefs.current[index + 1].current?.focus();
    }
  };

  const handleOtpPaste = (e, index) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!text) return;

    const digits = text.slice(0, 6 - index).split("");
    const newOtp = [...otp];

    digits.forEach((d, i) => {
      if (index + i < 6) newOtp[index + i] = d;
    });

    setOtp(newOtp);

    const nextFocus = Math.min(index + digits.length, 5);
    otpRefs.current[nextFocus].current?.focus();
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      const res = await loginUser({
        email: form.email,
        password: form.password
      });
      localStorage.setItem("userToken", res.token);
      toast.success("Login Successful 🎉");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);
      const res = await registerUser(form);

      setEmail(form.email);
      toast.success(res.message || "OTP Sent Successfully");

      setForm({
        fullName: "",
        email: "",
        phone: "",
        password: ""
      });

      setShowOtp(true);
      setTimer(30);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    try {
      setOtpLoading(true);
      const res = await verifyUserEmail({
        email,
        otp: otp.join("")
      });
      toast.success(res.message || "Email Verified 🎉");
      setShowOtp(false);
      setMode("login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    } finally {
      setOtpLoading(false);
    }
  };

  const resendOtp = async () => {
    if (!canResend) return;

    try {
      setResendLoading(true);
      const res = await resendUserOtp({
        type: "signup",
        email
      });
      toast.success(res.message || "OTP Resent");
      setTimer(30);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Resend Failed");
    } finally {
      setResendLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AuthModal isOpen={isOpen} onClose={onClose}>
      {!showOtp ? (
        <>
          <h2 className="text-2xl font-bold text-center mb-6">
            {mode === "login" ? "Login" : "Create Account"}
          </h2>

          {mode === "register" && (
            <>
              <input
                placeholder="Full Name"
                className="border w-full p-3 rounded-lg mb-3"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <input
                placeholder="Phone"
                className="border w-full p-3 rounded-lg mb-3"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </>
          )}

          <input
            placeholder="Email"
            className="border w-full p-3 rounded-lg mb-3"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border w-full p-3 rounded-lg mb-4"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          {/* Forgot Password link – sirf login mode mein */}
          {mode === "login" && (
            <p className="text-right text-sm mb-4 -mt-2">
              <span
                className="text-pink-600 cursor-pointer hover:underline"
                onClick={() => setShowForgotReset(true)}
              >
                Forgot Password?
              </span>
            </p>
          )}

          {mode === "login" ? (
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          ) : (
            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700 transition disabled:opacity-60"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          )}

          <p className="text-center mt-4 text-sm">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}
            <span
              className="text-pink-600 cursor-pointer ml-2"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "Register" : "Login"}
            </span>
          </p>
        </>
      ) : (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-6">Verify OTP</h2>

          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={otpRefs.current[i]}
                value={digit}
                onChange={(e) => handleOtpChange(e, i)}
                onKeyDown={(e) => handleOtpKeyDown(e, i)}
                onPaste={(e) => handleOtpPaste(e, i)}
                className="w-12 h-12 border text-center text-xl font-medium rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                maxLength={1}
                inputMode="numeric"
                autoFocus={i === 0}
              />
            ))}
          </div>

          <button
            onClick={verifyOtp}
            disabled={otpLoading}
            className="bg-green-600 text-white px-6 py-3 rounded-lg w-full mb-4 hover:bg-green-700 transition disabled:opacity-60"
          >
            {otpLoading ? "Verifying..." : "Verify OTP"}
          </button>

          <div className="text-sm">
            {canResend ? (
              <button
                onClick={resendOtp}
                disabled={resendLoading}
                className="text-pink-600 hover:underline disabled:opacity-60"
              >
                {resendLoading ? "Sending..." : "Resend OTP"}
              </button>
            ) : (
              <span className="text-gray-500">Resend in {timer}s</span>
            )}
          </div>
        </div>
      )}

      {/* Forgot Password Reset Modal */}
      {showForgotReset && (
        <ForgotPasswordReset
          isOpen={showForgotReset}
          onClose={() => setShowForgotReset(false)}
          onBackToLogin={() => {
            setShowForgotReset(false);
            // optional: mode ko login pe wapas set karna ho to
            // setMode("login");
          }}
        />
      )}
    </AuthModal>
  );
};

export default UserLogin;