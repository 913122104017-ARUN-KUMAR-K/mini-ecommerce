import React, { useState, useEffect } from "react";
import API from "../api/api.js";

export default function Adminupdate() {
  const [products, setproducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // GET PRODUCTS
  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await API.get("/products");
        setproducts(res.data.products || []);
      } catch (error) {
        console.log(error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // DELETE PRODUCT
  const handledelete = async (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await API.delete(`/products/${id}`);

      // REMOVE FROM UI
      setproducts((prev) => prev.filter((item) => item._id !== id));

      alert("Product deleted successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-blue-50">
        <h2 className="text-xl font-bold text-blue-700">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          Delete Products
        </h2>

        {products.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <p>No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {products.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={item.Image}
                  alt={item.Name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800">
                    {item.Name}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    {item.Category}
                  </p>

                  <p className="text-blue-700 font-semibold mt-2">
                    ₹{item.Price}
                  </p>

                  <button
                    onClick={() => handledelete(item._id)}
                    disabled={deletingId === item._id}
                    className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition disabled:bg-gray-400"
                  >
                    {deletingId === item._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}