import axiosInstance from "./axiosInstance";

/* ================= CREATE CATEGORY ================= */
export const createCategory = async (data) => {
  try {
    const response = await axiosInstance.post(
      "/categories",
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

/* ================= GET ALL CATEGORIES ================= */
export const getAllCategories = async () => {
  try {
    const response = await axiosInstance.get("/categories");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET ALL CATEGORY NAMES ================= */
export const getAllCategoryNames = async () => {
  try {
    const response = await axiosInstance.get("/categories/names/all");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= GET VISIBLE CATEGORIES ================= */
export const getVisibleCategories = async () => {
  try {
    const response = await axiosInstance.get("/categories/visible/all");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/* ================= UPDATE CATEGORY ================= */
export const updateCategory = async (id, data) => {
  try {
    const response = await axiosInstance.put(
      `/categories/${id}`,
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

/* ================= DELETE CATEGORY ================= */
export const deleteCategory = async (id) => {
  try {
    const response = await axiosInstance.delete(
      `/categories/${id}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
