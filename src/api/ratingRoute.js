import axiosInstance from "./axiosInstance";

/* ================= CREATE RATING ================= */
export const createRating = async (productId, data) => {
  const response = await axiosInstance.post(
    `/ratings/${productId}`,
    data
  );
  return response.data;
};

/* ================= GET PRODUCT RATINGS ================= */
export const getProductRatings = async (productId) => {
  const response = await axiosInstance.get(
    `/ratings/${productId}`
  );
  return response.data;
};

/* ================= DELETE RATING ================= */
export const deleteRating = async (ratingId) => {
  const response = await axiosInstance.delete(
    `/ratings/delete/${ratingId}`
  );
  return response.data;
};
