import { useEffect, useState } from "react";
import { FiTrash2, FiUsers, FiX } from "react-icons/fi";
import {
  getAllBulkOrders,
  deleteBulkOrder,
} from "../api/bulkOrderRoute";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BulkOrderDetail = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  /* ================= GET BULK ORDERS ================= */
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getAllBulkOrders();
      setOrders([...data].reverse());
    } catch (error) {
      console.error(error);
      toast.error("Failed to load bulk orders ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* ================= OPEN DELETE MODAL ================= */
  const openDeleteModal = (order) => {
    setSelectedOrder(order);
    setShowDeleteModal(true);
  };

  const closeModal = () => {
    setShowDeleteModal(false);
    setSelectedOrder(null);
  };

  /* ================= CONFIRM DELETE ================= */
  const confirmDelete = async () => {
    try {
      await deleteBulkOrder(selectedOrder._id);

      setOrders((prev) =>
        prev.filter((o) => o._id !== selectedOrder._id)
      );

      toast.success("Bulk order deleted 🗑️");
      closeModal();
    } catch (error) {
      console.error(error);
      toast.error("Delete failed ❌");
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-600">
        Loading bulk orders...
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-[#833ab4] mb-6 flex items-center gap-3">
        <FiUsers className="text-[#20c997]" size={32} />
        Bulk Orders
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-[#833ab4] text-white">
            <tr>
              <th className="px-4 py-3 text-left">SNo.</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-left">Quantity</th>
              <th className="px-4 py-3 text-left">Occasion</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  No bulk orders found
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (
                <tr key={order._id} className="border-b hover:bg-gray-100">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{order.name}</td>
                  <td className="px-4 py-3">{order.email}</td>
                  <td className="px-4 py-3">{order.phone}</td>
                  <td className="px-4 py-3">{order.company || "-"}</td>
                  <td className="px-4 py-3">{order.quantity}</td>
                  <td className="px-4 py-3">{order.occasion || "-"}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => openDeleteModal(order)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= DELETE MODAL ================= */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-sm rounded-lg p-6 shadow-lg relative">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              <FiX size={20} />
            </button>

            <h2 className="text-xl font-bold text-red-600 mb-3">
              Delete Bulk Order
            </h2>

            <p className="text-gray-600">
              Are you sure you want to delete order from{" "}
              <span className="font-semibold">
                {selectedOrder?.name}
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeModal}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default BulkOrderDetail;
