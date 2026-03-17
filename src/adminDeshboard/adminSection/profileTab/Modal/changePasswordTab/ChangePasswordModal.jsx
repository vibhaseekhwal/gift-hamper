// src/components/admin/dashboardSections/changePasswordTab/ChangePasswordModal.jsx
import React, { useState } from 'react';
import { FiX, FiLoader } from 'react-icons/fi';
import { requestAdminChangePassword } from '../../../../../api/adminAuthRoute';
import { toast } from 'react-toastify';
import { createPortal } from 'react-dom';


const ChangePasswordModal = ({ isOpen, onClose, onOtpModalOpen }) => {
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!newPassword.trim()) {
    toast.error('Please enter a new password');
    return;
  }

  setIsLoading(true);
  try {
    // Wrap in object
    await requestAdminChangePassword({ newPassword });
    toast.success('OTP sent to your email');
    setNewPassword('');
    onClose();
    onOtpModalOpen();
  } catch (error) {
    toast.error(error.response?.data?.message || 'Failed to send OTP');
  } finally {
    setIsLoading(false);
  }
};

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Change Password</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={28} />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-5">
          Enter your new password. An OTP will be sent to your registered email.
        </p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            disabled={isLoading}
            required
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg flex items-center gap-2 transition ${
                isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:from-yellow-600 hover:to-orange-600'
              }`}
              disabled={isLoading}
            >
              {isLoading && <FiLoader className="animate-spin" />}
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>,
  document.body
  );
};

export default ChangePasswordModal;