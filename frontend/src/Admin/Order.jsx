import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState({});
  const [loading, setLoading] = useState(true);

  const getOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  const handleChange = (id, value) => {
    setStatus({ ...status, [id]: value });
  };

  const updateStatus = async (id) => {
    try {
      await API.put(`/orders/${id}`, {
        status: status[id] || orders.find((o) => o._id === id)?.status,
      });

      alert("Order status updated");
      getOrders();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Failed to update status");
    }
  };

  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/orders/${id}`);
      alert("Order deleted");
      setOrders((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Failed to delete order");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <h1 className="text-2xl font-bold text-blue-700">Loading orders...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-8">
          Customer Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow-md text-center">
            <p className="text-gray-500 text-lg">No orders found</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-blue-100">
            <table className="w-full border-collapse min-w-[1100px]">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Customer</th>
                  <th className="p-4 text-left">Products</th>
                  <th className="p-4 text-left">Total Price</th>
                  <th className="p-4 text-left">Address</th>
                  <th className="p-4 text-left">Phone</th>
                  <th className="p-4 text-left">Payment</th>
                  <th className="p-4 text-left">Order Date</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Update Status</th>
                  <th className="p-4 text-left">Delete</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-4">{item?.user?.name || "No name"}</td>

                    <td className="p-4">
                      {item.products?.map((p, index) => (
                        <div key={index} className="mb-1">
                          {p.product?.Name || "Product not found"} (x{p.quantity})
                        </div>
                      ))}
                    </td>

                    <td className="p-4 font-semibold text-blue-700">
                      ₹{item.totalprice}
                    </td>

                    <td className="p-4">{item.address}</td>
                    <td className="p-4">{item.phoneno}</td>

                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          item.paymentStatus === "paid"
                            ? "text-green-600"
                            : item.paymentStatus === "failed"
                            ? "text-red-500"
                            : "text-yellow-500"
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
                    </td>

                    <td className="p-4">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4">
                      <span
                        className={`font-semibold ${
                          item.status === "delivery"
                            ? "text-green-600"
                            : item.status === "shipping"
                            ? "text-yellow-600"
                            : "text-gray-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-col gap-2">
                        <select
                          onChange={(e) => handleChange(item._id, e.target.value)}
                          value={status[item._id] || item.status}
                          className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="pending">pending</option>
                          <option value="shipping">shipping</option>
                          <option value="delivery">delivery</option>
                        </select>

                        <button
                          onClick={() => updateStatus(item._id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                          Update
                        </button>
                      </div>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => deleteOrder(item._id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}