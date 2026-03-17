// src/components/admin/AdminProfileCard.jsx
import React, { useState, useEffect, useRef } from "react";
import { getAdminProfile, updateAdminProfile } from "../../../api/adminAuthRoute";
import { toast } from "react-toastify";
import {
  Mail,
  Phone,
  Calendar,
  User,
  Save,
  X,
  MoreVertical
} from "lucide-react";

/* ✅ SAME MODALS AS SIDEBAR */
import ChangePasswordModal from "./Modal/changePasswordTab/ChangePasswordModal";
import OtpVerificationModal from "./Modal/changePasswordTab/OtpVerificationModal";
import ChangeEmailModal from "./Modal/changeEmailTab/ChangeEmailModal";
import VerifyOldEmailOtpModal from "./Modal/changeEmailTab/VerifyOldEmailOtpModal";
import VerifyNewEmailOtpModal from "./Modal/changeEmailTab/VerifyNewEmailOtpModal";

const AdminProfileCard = () => {

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNameModalOpen, setIsNameModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [saving, setSaving] = useState(false);

  /* ✅ SAME STATES AS SIDEBAR */
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);

  const [isChangeEmailOpen, setIsChangeEmailOpen] = useState(false);
  const [isOldOtpModalOpen, setIsOldOtpModalOpen] = useState(false);
  const [isNewOtpModalOpen, setIsNewOtpModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");

  const menuRef = useRef();

  // Close dropdown outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getAdminProfile();
        setProfile(res.data);
        setNewName(res.data.fullName);
      } catch (err) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Update Name
  const handleUpdateName = async () => {
    if (!newName.trim() || newName === profile.fullName) {
      toast.info("No changes detected");
      return;
    }

    setSaving(true);
    try {
      const res = await updateAdminProfile({ fullName: newName.trim() });
      setProfile(res.data);
      setIsNameModalOpen(false);
      toast.success("Name updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update name");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      {/* PROFILE CARD */}
      <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 p-1 mx-5 mt-15 md:m-10 rounded-3xl shadow-2xl">
        <div className="bg-white rounded-3xl p-10 relative">

          {/* 3 DOT MENU */}
          <div className="absolute top-6 right-6" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <MoreVertical size={24} />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white shadow-2xl rounded-2xl border border-gray-200 py-2 z-50">

                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-100"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsChangeEmailOpen(true);
                  }}
                >
                  Change Email
                </button>

                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-100"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsChangePasswordOpen(true);
                  }}
                >
                  Change Password
                </button>

                <button
                  className="w-full text-left px-4 py-3 hover:bg-gray-100"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsNameModalOpen(true);
                  }}
                >
                  Change Name
                </button>

              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-2xl border-4 border-white">
              {profile.fullName.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 text-center sm:text-left space-y-6">
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3 justify-center sm:justify-start">
                <User className="text-indigo-600" />
                {profile.fullName}
              </h2>

              <div className="flex gap-6 justify-center sm:justify-start">
                <div className="flex items-center gap-2">
                  <Mail className="text-indigo-600" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="text-purple-600" />
                  {profile.phone}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHANGE NAME MODAL */}
      {isNameModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md">
            <div className="flex justify-between mb-4">
              <h3 className="text-xl font-bold">Update Name</h3>
              <button onClick={() => setIsNameModalOpen(false)}>
                <X />
              </button>
            </div>

            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full border-2 p-3 rounded-xl mb-4"
            />

            <button
              onClick={handleUpdateName}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* 🔥 SAME 5 MODALS AS SIDEBAR */}

      <ChangePasswordModal
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
        onOtpModalOpen={() => setIsOtpModalOpen(true)}
      />

      <OtpVerificationModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
      />

      <ChangeEmailModal
        isOpen={isChangeEmailOpen}
        onClose={() => setIsChangeEmailOpen(false)}
        onOldOtpModalOpen={(email) => {
          setNewEmail(email);
          setIsOldOtpModalOpen(true);
        }}
      />

      <VerifyOldEmailOtpModal
        isOpen={isOldOtpModalOpen}
        onClose={() => setIsOldOtpModalOpen(false)}
        onNewOtpModalOpen={() => setIsNewOtpModalOpen(true)}
        newEmail={newEmail}
      />

      <VerifyNewEmailOtpModal
  isOpen={isNewOtpModalOpen}
  onClose={() => setIsNewOtpModalOpen(false)}
  newEmail={newEmail}
  onEmailChanged={async () => {
    // Fetch latest admin profile
    try {
      const res = await getAdminProfile();
      setProfile(res.data);
    
    } catch (err) {
      console.error("Failed to update email"); // sirf console me error
    }
  }}
/>

    </>
  );
};

export default AdminProfileCard;