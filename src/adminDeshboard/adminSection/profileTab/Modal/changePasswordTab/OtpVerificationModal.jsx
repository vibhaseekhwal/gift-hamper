// src/components/admin/dashboardSections/changePasswordTab/OtpVerificationModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FiX, FiLoader } from 'react-icons/fi';
import { verifyAdminChangePassword, resendAdminOtp } from '../../../../../api/adminAuthRoute';
import { toast } from 'react-toastify';
import { createPortal } from 'react-dom';


const OtpVerificationModal = ({ isOpen, onClose }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [loadingResend, setLoadingResend] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (isOpen) {
      setOtp(['', '', '', '', '', '']);
      setTimer(30);
      setCanResend(false);
      inputsRef.current[0]?.focus();
    }

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (paste.length === 6) {
      setOtp(paste.split(''));
      inputsRef.current[5]?.focus();
    }
  };

const handleVerify = async (e) => {
  e.preventDefault();
  const code = otp.join('');
  if (code.length !== 6) return toast.error('Enter 6-digit OTP');

  setLoadingVerify(true);
  try {
    await verifyAdminChangePassword({ otp: code }); // Object
    toast.success('Password changed successfully!');
    onClose();
  } catch (error) {
    toast.error(error.response?.data?.message || 'Invalid OTP');
  } finally {
    setLoadingVerify(false);
  }
};

const handleResend = async () => {
  setLoadingResend(true);

  const adminId = localStorage.getItem('festivalAdminId');
  if (!adminId) {
    toast.error('Admin ID not found');
    setLoadingResend(false);
    return;
  }

  try {
    // Send adminId + type directly in handler
    await resendAdminOtp({ adminId, type: 'changePassword' });

    toast.success('OTP resent successfully!');
    setTimer(30);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    inputsRef.current[0]?.focus();

    // Restart timer
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  } catch (error) {
    toast.error(error.response?.data?.message || 'Failed to resend OTP');
  } finally {
    setLoadingResend(false);
  }
};

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Verify OTP</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" disabled={loadingVerify || loadingResend}>
            <FiX size={28} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          Enter the 6-digit OTP sent to your email.
        </p>
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                ref={(el) => (inputsRef.current[i] = el)}
                className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                disabled={loadingVerify || loadingResend}
              />
            ))}
          </div>

          <div className="text-center text-sm">
            {canResend ? (
              <button
                type="button"
                onClick={handleResend}
                disabled={loadingResend}
                className="text-blue-600 hover:text-blue-800 underline flex items-center justify-center gap-1 mx-auto"
              >
                {loadingResend && <FiLoader className="animate-spin" />}
                Resend OTP
              </button>
            ) : (
              <span className="text-gray-500">Resend in {timer}s</span>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              disabled={loadingVerify || loadingResend}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg flex items-center gap-2 ${
                loadingVerify ? 'opacity-70 cursor-not-allowed' : 'hover:from-yellow-600 hover:to-orange-600'
              }`}
              disabled={loadingVerify}
            >
              {loadingVerify && <FiLoader className="animate-spin" />}
              Verify
            </button>
          </div>
        </form>
      </div>
    </div>,
  document.body
  );
};

export default OtpVerificationModal;