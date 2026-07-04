import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await API.get("/products");
      console.log("products response:", res.data);

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.products)
        ? res.data.products
        : [];

      setProducts(data);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <h2 className="text-2xl font-bold text-blue-700">Loading products...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          All Products
        </h1>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <p className="text-gray-500 text-lg">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl shadow-md border border-blue-100 overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={item.Image || "https://via.placeholder.com/300"}
                  alt={item.Name}
                  className="w-full h-52 object-cover"
                />

                <div className="p-4">
                  <p className="text-sm text-blue-600 font-medium mb-1">
                    {item.Category}
                  </p>

                  <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {item.Name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {item.Description}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <p className="text-xl font-bold text-blue-700">
                      ₹{item.Price}
                    </p>

                    <p
                      className={`text-sm font-medium ${
                        item.Stock > 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {item.Stock > 0 ? `Stock: ${item.Stock}` : "Out of Stock"}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-yellow-500 font-semibold">
                      ⭐ {item.averagerating || 0}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {item.numofreview || 0} reviews
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}