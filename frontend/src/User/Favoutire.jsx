import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Favourite() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchFavourite();
  }, []);

  const fetchFavourite = async () => {
    try {
      const res = await API.get("/favourite");
      setProducts(res.data.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  const addcart = async (productId) => {
    try {
      await API.post("/cart/add", { productId, quantity: 1 });
      alert("Added to cart");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          My Favourite
        </h2>

        {products.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No favourite products found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-blue-100"
              >
                <div
                  onClick={() => setSelectedProduct(p)}
                  className="cursor-pointer"
                >
                  <img
                    src={p.Image}
                    alt={p.Name}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-4">
                    <p className="text-sm text-blue-600 font-medium mb-1">
                      {p.Category}
                    </p>

                    <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                      {p.Name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {p.Description}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xl font-bold text-blue-700">
                        ₹{p.Price}
                      </p>
                      <p className="text-sm text-yellow-500 font-semibold">
                        ⭐ {p.averagerating || 0}
                      </p>
                    </div>

                    <p
                      className={`mt-2 text-sm font-medium ${
                        p.Stock > 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {p.Stock > 0 ? `In Stock: ${p.Stock}` : "Out of Stock"}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <button
                    onClick={() => addcart(p._id)}
                    disabled={p.Stock === 0}
                    className={`w-full py-2 rounded-lg text-white font-medium transition ${
                      p.Stock === 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-600 text-2xl font-bold"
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

                  <div className="flex items-center gap-4 mb-4">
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

                  <p className="text-sm text-gray-500 mb-6">
                    Created By: {selectedProduct.Createdby || "Admin"}
                  </p>

                  <button
                    onClick={() => addcart(selectedProduct._id)}
                    disabled={selectedProduct.Stock === 0}
                    className={`px-6 py-3 rounded-xl text-white font-semibold transition ${
                      selectedProduct.Stock === 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    Add to Cart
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