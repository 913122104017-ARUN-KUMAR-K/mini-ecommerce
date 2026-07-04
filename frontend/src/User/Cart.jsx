import React, { useEffect, useState, useCallback } from "react";
import API from "../api/api.js";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [totalprice, setTotalprice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [updatingIds, setUpdatingIds] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);

  const calculateTotal = useCallback((items) => {
    return items.reduce((total, item) => {
      const price = item.product?.Price || 0;
      return total + price * item.quantity;
    }, 0);
  }, []);

  const getCart = useCallback(async () => {
    try {
      const res = await API.get("/cart");
      const cartItems = res.data.products || [];

      setProducts(cartItems);
      setTotalprice(calculateTotal(cartItems));
    } catch (error) {
      console.log(error.response?.data || error.message);
      setProducts([]);
      setTotalprice(0);
    } finally {
      setLoading(false);
    }
  }, [calculateTotal]);

  useEffect(() => {
    getCart();
  }, [getCart]);

  const syncBackend = async (productId, quantity) => {
    if (quantity <= 0) {
      return API.delete(`/cart/remove/${productId}`);
    }
    return API.put("/cart/update", { productId, quantity });
  };

  const updateQuantity = async (productId, quantity) => {
    const oldData = [...products];

    const updated =
      quantity <= 0
        ? products.filter((item) => item.product?._id !== productId)
        : products.map((item) =>
            item.product?._id === productId
              ? { ...item, quantity }
              : item
          );

    setProducts(updated);
    setTotalprice(calculateTotal(updated));
    setUpdatingIds((prev) => ({ ...prev, [productId]: true }));

    try {
      await syncBackend(productId, quantity);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setProducts(oldData);
      setTotalprice(calculateTotal(oldData));
    } finally {
      setUpdatingIds((prev) => ({ ...prev, [productId]: false }));
    }
  };

  const clearcart = async () => {
    const oldData = [...products];

    setProducts([]);
    setTotalprice(0);

    try {
      await API.delete("/cart/clear");
    } catch (error) {
      console.log(error.response?.data || error.message);
      setProducts(oldData);
      setTotalprice(calculateTotal(oldData));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <h3 className="text-xl font-semibold text-blue-700">Loading...</h3>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          Cart Items
        </h2>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">Cart is empty</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {products.map((item) => {
                const id = item.product?._id;
                const updating = updatingIds[id];
                const product = item.product;

                return (
                  <div
                    key={item._id}
                    className="bg-white rounded-2xl shadow-md p-4 md:p-6 flex flex-col md:flex-row gap-4 items-center"
                  >
                    <div
                      className="w-full md:w-32 h-32 cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <img
                        src={product?.Image}
                        alt={product?.Name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    <div
                      className="flex-1 w-full cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <h3 className="text-xl font-bold text-gray-800">
                        {product?.Name || "Product not found"}
                      </h3>

                      <p className="text-blue-600 font-semibold mt-1">
                        ₹{product?.Price || 0}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        {product?.Category}
                      </p>

                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {product?.Description}
                      </p>

                      <p className="text-sm text-yellow-500 font-medium mt-2">
                        ⭐ {product?.averagerating || 0}
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          disabled={!id || updating}
                          onClick={() => updateQuantity(id, item.quantity - 1)}
                          className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 font-bold hover:bg-blue-200 disabled:bg-gray-200"
                        >
                          -
                        </button>

                        <span className="text-lg font-semibold w-8 text-center">
                          {item.quantity}
                        </span>

                        <button
                          disabled={!id || updating}
                          onClick={() => updateQuantity(id, item.quantity + 1)}
                          className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 font-bold hover:bg-blue-200 disabled:bg-gray-200"
                        >
                          +
                        </button>
                      </div>

                      <button
                        disabled={!id || updating}
                        onClick={() => updateQuantity(id, 0)}
                        className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:bg-gray-300"
                      >
                        Remove
                      </button>

                      {updating && (
                        <span className="text-sm text-gray-500">Updating...</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Total Price: ₹{totalprice}
              </h3>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={clearcart}
                  className="px-6 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                >
                  Clear Cart
                </button>

                <button
                  onClick={() => navigate("/dashboard/order")}
                  className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                >
                  Order
                </button>
              </div>
            </div>
          </>
        )}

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
                    src={selectedProduct.Image}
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

                  <div className="flex items-center gap-4 mb-4 flex-wrap">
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
                    className={`mb-3 font-medium ${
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