import axiosInstance from "./axiosInstance";

/* ================= CREATE PRODUCT ================= */
export const createProduct = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/products",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET ALL PRODUCTS ================= */
export const getAllProducts = async () => {
  try {
    const response = await axiosInstance.get("/products");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET ALL VISIBLE PRODUCTS ================= */
export const getAllVisibleProducts = async () => {
  try {
    const response = await axiosInstance.get("/products/visible");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET VISIBLE BY CATEGORY ================= */
export const getVisibleProductsByCategory = async (categoryId) => {
  try {
    const response = await axiosInstance.get(
      `/products/visible/${categoryId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET PRODUCT BY ID ================= */
export const getProductById = async (id) => {
  try {
    const response = await axiosInstance.get(
      `/products/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= UPDATE PRODUCT ================= */
export const updateProduct = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/products/${id}`,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= DELETE PRODUCT ================= */
export const deleteProduct = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/products/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= FILTER PRODUCTS ================= */
export const getFilteredProducts = async (query = "") => {
  try {
    const response = await axiosInstance.get(
      `/products/filter${query}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
