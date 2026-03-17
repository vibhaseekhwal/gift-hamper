import axios from "axios";
import axiosInstance from "./axiosInstance.js";

export const loginAdmin = async (credentials) => {
  try {
    const response = await axiosInstance.post(`/admin/login`, credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const forgotAdminPassword = async ({ email }) => {
  try {
    const response = await axiosInstance.post(`/admin/forgot-password`, { email });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resetAdminPassword = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/reset-password`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resendAdminOtp = async (credentials) => {
  try {
    const response = await axiosInstance.post(`/admin/resend-otp`, credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const requestAdminChangePassword = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/change-password/request`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyAdminChangePassword = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/change-password/verify`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const requestAdminEmailChange = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/change-email/request`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyAdminOldEmail = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/change-email/verify-old`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyAdminNewEmail = async (data) => {
  try {
    const response = await axiosInstance.post(`/admin/change-email/verify-new`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getAdminProfile = async () => {
  try {
    const response = await axiosInstance.get(`/admin/profile`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateAdminProfile = async (data) => {
  try {
    const response = await axiosInstance.put(`/admin/profile`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};