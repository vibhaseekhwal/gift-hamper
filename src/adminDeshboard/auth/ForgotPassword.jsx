import React, { useState, useRef, useEffect } from "react";
import AuthModal from "../auth/UserModal";
import { toast } from "react-toastify";
import {
  forgotUserPassword,
  resetUserPassword,
  resendUserOtp,
} from "../../api/userAuthRoute";

const ForgotPassword = ({ isOpen, onClose, onBackToLogin }) => {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState(null); // ← Yeh naya state add kiya
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const otpRefs = useRef([]);

  useEffect(() => {
    while (otpRefs.current.length < 6) {
      otpRefs.current.push(React.createRef());
    }
  }, []);

  useEffect(() => {
    if (timer > 0 && step === "otp-reset") {
      const interval = setInterval(() => setTimer((p) => p - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      setCanResend(true);
    }
  }, [timer, step]);

  // OTP handlers (same)
  const handleOtpChange = (e, index) => {
    const val = e.target.value;
    if (val !== "" && !/^[0-9]$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (val && index < 5) otpRefs.current[index + 1].current?.focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      e.preventDefault();
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      otpRefs.current[index - 1].current?.focus();
    }
  };

  // Send OTP
  const handleSendOtp = async () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.warn("Sahi email daalo bhai");
      return;
    }

    try {
      setLoading(true);
      const res = await forgotUserPassword({ email });

      // ←←← Yeh line sabse important – backend se userId le rahe hain
      if (!res.userId) {
        throw new Error("Backend se userId nahi mila");
      }

      toast.success(res.message || "OTP bhej diya gaya hai!");
      setUserId(res.userId);           // userId save kar lo
      setStep("otp-reset");
      setTimer(30);
      setCanResend(false);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "OTP nahi bhej paaye");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP (same)
  const handleResendOtp = async () => {
    if (!canResend) return;

    try {
      setResendLoading(true);
      const res = await resendUserOtp({ email, type: "forgot-password" });
      toast.success(res.message || "Naya OTP bhej diya!");
      setTimer(30);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Resend nahi ho paya");
    } finally {
      setResendLoading(false);
    }
  };

  // Reset password – ab userId ke saath bhej rahe hain
  const handleResetPassword = async () => {
    const otpStr = otp.join("");
    if (otpStr.length !== 6) {
      toast.warn("Pura 6 digit OTP daalo");
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      toast.warn("Password kam se kam 6 characters ka hona chahiye");
      return;
    }
    if (!userId) {
      toast.error("User ID nahi mila, fir se OTP mang lo");
      return;
    }

    try {
      setLoading(true);
      const res = await resetUserPassword({
        userId,           // ← Yeh zaroori tha backend ke liye
        otp: otpStr,
        newPassword,
      });
      toast.success(res.message || "Password badal diya gaya! Ab login kar sakte ho");
      onBackToLogin?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Password reset nahi ho paya");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthModal isOpen={isOpen} onClose={onClose}>
      <div className="p-2">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {step === "email" ? "Password Bhool Gaye?" : "Reset Password"}
        </h2>

        {step === "email" ? (
          <>
            <p className="text-center text-gray-600 mb-8">
              Apna registered email daalo, OTP bhej denge
            </p>

            <input
              type="email"
              placeholder="Email address"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 mb-6"
              value={email}
              onChange={(e) => setEmail(e.target.value.trim())}
            />

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-medium text-white transition-all ${
                loading ? "bg-pink-400 cursor-not-allowed" : "bg-pink-600 hover:bg-pink-700"
              }`}
            >
              {loading ? "Bhej rahe hain..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <p className="text-center text-gray-600 mb-2">OTP bheja gaya hai</p>
            <p className="text-center font-medium text-pink-600 mb-6">{email}</p>

            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={otpRefs.current[i]}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(e, i)}
                  onKeyDown={(e) => handleOtpKeyDown(e, i)}
                  className="w-12 h-12 text-center text-2xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition"
                  inputMode="numeric"
                  autoFocus={i === 0}
                />
              ))}
            </div>

            <input
              type="password"
              placeholder="Naya password"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 mb-6"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button
              onClick={handleResetPassword}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-medium text-white transition-all ${
                loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Reset ho raha hai..." : "Reset Password"}
            </button>

            <div className="text-center mt-6 text-sm">
              {canResend ? (
                <button
                  onClick={handleResendOtp}
                  disabled={resendLoading}
                  className={`font-medium ${
                    resendLoading ? "text-gray-400" : "text-pink-600 hover:underline"
                  }`}
                >
                  {resendLoading ? "Bhej rahe hain..." : "Resend OTP"}
                </button>
              ) : (
                <span className="text-gray-500">Resend OTP in {timer}s</span>
              )}
            </div>
          </>
        )}

        <p className="text-center mt-8 text-sm text-gray-600">
          Yaad aa gaya password?{" "}
          <button
            onClick={onBackToLogin || onClose}
            className="text-pink-600 font-medium hover:underline"
          >
            Login karo
          </button>
        </p>
      </div>
    </AuthModal>
  );
};

export default ForgotPassword;