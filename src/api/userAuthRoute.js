import axios from "axios";
import axiosInstance from "./axiosInstance.js";

export const registerUser = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/register`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyUserEmail = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/verify-email`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resendUserOtp = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/resend-otp`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await axiosInstance.post(`/user/login`, credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const forgotUserPassword = async ({ email }) => {
  try {
    const response = await axiosInstance.post(`/user/forgot-password`, { email });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const resetUserPassword = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/reset-password`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const requestUserEmailChange = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/change-email/request`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyUserOldEmail = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/change-email/verify-old`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyUserNewEmail = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/change-email/verify-new`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get(`/user/profile`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserProfile = async (data) => {
  try {
    const response = await axiosInstance.put(`/user/profile`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addUserAddress = async (data) => {
  try {
    const response = await axiosInstance.post(`/user/add-address`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUserAddresses = async () => {
  try {
    const response = await axiosInstance.get(`/user/address`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deleteUserAddress = async (id) => {
  try {
    const response = await axiosInstance.delete(`/user/address/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserAddress = async (id, data) => {
  try {
    const response = await axiosInstance.put(`/user/address/${id}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};