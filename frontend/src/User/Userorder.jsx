import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Userorder() {
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState({
    address: "",
    phoneno: "",
  });

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const res = await API.get("/orders/myorders");
      setOrders(res.data || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!form.address.trim()) {
      alert("Address is required");
      return;
    }

    if (!form.phoneno.trim()) {
      alert("Phone number is required");
      return;
    }

    if (form.phoneno.length < 10) {
      alert("Enter valid phone number");
      return;
    }

    try {
      await API.post("/orders", form);
      alert("Order placed successfully");

      setForm({
        address: "",
        phoneno: "",
      });

      getOrders();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Order failed");
    }
  };

  const handlePay = async (orderId) => {
    try {
      await API.put(`/orders/pay/${orderId}`);
      alert("Payment successful");
      getOrders();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Payment failed");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-6">
      <div className="max-w-6xl mx-auto">
        {/* Place Order Form */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-blue-100">
          <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            Place Order
          </h2>

          <form onSubmit={placeOrder} className="space-y-4">
            <input
              type="text"
              name="address"
              placeholder="Enter address"
              value={form.address}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              name="phoneno"
              placeholder="Enter phone number"
              value={form.phoneno}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* My Orders */}
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          My Orders
        </h2>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">No orders found</p>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-md p-6 border border-blue-100"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Order ID: <span className="text-blue-700">{order._id}</span>
                    </h3>

                    <p className="text-gray-600">
                      <span className="font-semibold">User Name:</span>{" "}
                      {order.user?.name || "User"}
                    </p>

                    <p className="text-gray-600">
                      <span className="font-semibold">Email:</span>{" "}
                      {order.user?.email || "No email"}
                    </p>

                    <p className="text-gray-600">
                      <span className="font-semibold">Address:</span> {order.address}
                    </p>

                    <p className="text-gray-600">
                      <span className="font-semibold">Phone:</span> {order.phoneno}
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p className="text-gray-600 mb-1">
                      <span className="font-semibold">Status:</span>{" "}
                      <span className="text-blue-600">{order.status}</span>
                    </p>

                    <p className="text-gray-600 mb-1">
                      <span className="font-semibold">Payment Status:</span>{" "}
                      <span
                        className={
                          order.paymentStatus === "paid"
                            ? "text-green-600 font-semibold"
                            : order.paymentStatus === "failed"
                            ? "text-red-500 font-semibold"
                            : "text-yellow-500 font-semibold"
                        }
                      >
                        {order.paymentStatus}
                      </span>
                    </p>

                    <p className="text-2xl font-bold text-blue-700 mt-2">
                      ₹{order.totalprice}
                    </p>

                    {order.paymentStatus === "pending" && (
                      <button
                        onClick={() => handlePay(order._id)}
                        className="mt-4 px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                      >
                        Pay Now
                      </button>
                    )}
                  </div>
                </div>

                <h4 className="text-lg font-bold text-blue-700 mb-4">Products</h4>

                <div className="space-y-4">
                  {order.products.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col md:flex-row gap-4 items-center bg-blue-50 rounded-xl p-4"
                    >
                      <div
                        className="w-full md:w-28 h-28 cursor-pointer"
                        onClick={() => item.product && setSelectedProduct(item.product)}
                      >
                        <img
                          src={item.product?.Image || "https://via.placeholder.com/150"}
                          alt={item.product?.Name || "Product"}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      <div
                        className="flex-1 w-full cursor-pointer"
                        onClick={() => item.product && setSelectedProduct(item.product)}
                      >
                        <p className="text-lg font-bold text-gray-800">
                          {item.product?.Name || "Product not found"}
                        </p>

                        <p className="text-gray-600">
                          Price: ₹{item.product?.Price || 0}
                        </p>

                        <p className="text-gray-600">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-blue-700 font-semibold">
                          Subtotal: ₹{(item.product?.Price || 0) * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Detail Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-600 text-3xl font-bold"
              >
                ×
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-blue-50 p-6 flex items-center justify-center">
                  <img
                    src={selectedProduct.Image || "https://via.placeholder.com/300"}
                    alt={selectedProduct.Name}
                    className="w-full max-h-[400px] object-contain rounded-xl"
                  />
                </div>

                <div className="p-6">
                  <p className="text-blue-600 font-semibold mb-2">
                    {selectedProduct.Category}
                  </p>

                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    {selectedProduct.Name}
                  </h2>

                  <p className="text-gray-600 mb-4 leading-7">
                    {selectedProduct.Description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <p className="text-3xl font-bold text-blue-700">
                      ₹{selectedProduct.Price}
                    </p>

                    <p className="text-yellow-500 font-semibold text-lg">
                      ⭐ {selectedProduct.averagerating || 0}
                    </p>

                    <p className="text-gray-500">
                      ({selectedProduct.numofreview || 0} reviews)
                    </p>
                  </div>

                  <p
                    className={`mb-4 font-medium ${
                      selectedProduct.Stock > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {selectedProduct.Stock > 0
                      ? `Available Stock: ${selectedProduct.Stock}`
                      : "Out of Stock"}
                  </p>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}