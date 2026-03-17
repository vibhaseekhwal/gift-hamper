import axiosInstance from "./axiosInstance";

/* ================= CREATE BULK ORDER ================= */
export const createBulkOrder = async (data) => {
  const response = await axiosInstance.post(
    "/bulk-orders",
    data
  );
  return response.data;
};

/* ================= GET ALL BULK ORDERS ================= */
export const getAllBulkOrders = async () => {
  const response = await axiosInstance.get(
    "/bulk-orders"
  );
  return response.data;
};

/* ================= DELETE BULK ORDER ================= */
export const deleteBulkOrder = async (id) => {
  const response = await axiosInstance.delete(
    `/bulk-orders/${id}`
  );
  return response.data;
};
