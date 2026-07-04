import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Orderdetail() {
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [rating, setRating] = useState(5);

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [editingRating, setEditingRating] = useState(5);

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

  const openProduct = async (product) => {
    try {
      setSelectedProduct(product);
      setCommentText("");
      setRating(5);
      setEditingId(null);
      setEditingText("");
      setEditingRating(5);

      const res = await API.get(`/review/${product._id}`);
      setReviews(res.data || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setReviews([]);
    }
  };

  const addComment = async () => {
    if (!commentText.trim()) {
      alert("Comment is required");
      return;
    }

    try {
      const res = await API.post("/reviews", {
        productId: selectedProduct._id,
        comment: commentText,
        rating,
      });

      setReviews((prev) => [res.data.review, ...prev]);

      setCommentText("");
      setRating(5);
      alert("Comment added successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add comment");
    }
  };

  const startEdit = (review) => {
    setEditingId(review._id);
    setEditingText(review.comment || "");
    setEditingRating(review.rating || 5);
  };

  const updateComment = async () => {
    if (!editingText.trim()) {
      alert("Comment is required");
      return;
    }

    try {
      const res = await API.put(`/reviews/${editingId}`, {
        comment: editingText,
        rating: editingRating,
      });

      setReviews((prev) =>
        prev.map((r) => (r._id === editingId ? res.data.review : r))
      );

      setEditingId(null);
      setEditingText("");
      setEditingRating(5);

      alert("Comment updated successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to update comment");
    }
  };

  const deleteComment = async (id) => {
    try {
      await API.delete(`/reviews/${id}`);
      setReviews((prev) => prev.filter((r) => r._id !== id));
      alert("Comment deleted successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to delete comment");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          My Order Details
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
                      <span className="font-semibold">Phone Number:</span>{" "}
                      {order.phoneno}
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
                        onClick={() => item.product && openProduct(item.product)}
                      >
                        <img
                          src={
                            item.product?.Image ||
                            "https://via.placeholder.com/150"
                          }
                          alt={item.product?.Name || "Product"}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      <div
                        className="flex-1 w-full cursor-pointer"
                        onClick={() => item.product && openProduct(item.product)}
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

        {selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6 overflow-y-auto">
            <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden relative">
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  setReviews([]);
                  setCommentText("");
                  setEditingId(null);
                  setEditingText("");
                }}
                className="absolute top-4 right-4 text-gray-600 text-3xl font-bold"
              >
                ×
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-blue-50 p-6 flex items-center justify-center">
                  <img
                    src={
                      selectedProduct.Image || "https://via.placeholder.com/300"
                    }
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
                    className={`mb-6 font-medium ${
                      selectedProduct.Stock > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {selectedProduct.Stock > 0
                      ? `Available Stock: ${selectedProduct.Stock}`
                      : "Out of Stock"}
                  </p>

                  <div className="border-t pt-5">
                    <h3 className="text-xl font-bold text-blue-700 mb-3">
                      Add Comment
                    </h3>

                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write your comment..."
                      className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      rows="3"
                    />

                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value={1}>1 Star</option>
                      <option value={2}>2 Star</option>
                      <option value={3}>3 Star</option>
                      <option value={4}>4 Star</option>
                      <option value={5}>5 Star</option>
                    </select>

                    <button
                      onClick={addComment}
                      className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Add Comment
                    </button>
                  </div>

                  <div className="border-t mt-6 pt-5">
                    <h3 className="text-xl font-bold text-blue-700 mb-3">
                      All Comments
                    </h3>

                    {reviews.length === 0 ? (
                      <p className="text-gray-500">No comments yet</p>
                    ) : (
                      <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                        {reviews.map((review) => (
                          <div
                            key={review._id}
                            className="bg-blue-50 rounded-xl p-4 border border-blue-100"
                          >
                            {editingId === review._id ? (
                              <>
                                <textarea
                                  value={editingText}
                                  onChange={(e) => setEditingText(e.target.value)}
                                  className="w-full border rounded-lg px-3 py-2 mb-3"
                                  rows="3"
                                />

                                <select
                                  value={editingRating}
                                  onChange={(e) =>
                                    setEditingRating(Number(e.target.value))
                                  }
                                  className="w-full border rounded-lg px-3 py-2 mb-3"
                                >
                                  <option value={1}>1 Star</option>
                                  <option value={2}>2 Star</option>
                                  <option value={3}>3 Star</option>
                                  <option value={4}>4 Star</option>
                                  <option value={5}>5 Star</option>
                                </select>

                                <div className="flex gap-2">
                                  <button
                                    onClick={updateComment}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => {
                                      setEditingId(null);
                                      setEditingText("");
                                      setEditingRating(5);
                                    }}
                                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </>
                            ) : (
                              <>
                                <p className="text-gray-800 font-medium">
                                  {review.user?.name || "User"}
                                </p>
                                <p className="text-yellow-500 mb-2">
                                  {"⭐".repeat(review.rating || 0)}
                                </p>
                                <p className="text-gray-700">{review.comment}</p>

                                <div className="flex gap-2 mt-3">
                                  <button
                                    onClick={() => startEdit(review)}
                                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                                  >
                                    Edit
                                  </button>

                                  <button
                                    onClick={() => deleteComment(review._id)}
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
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