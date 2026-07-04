import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [favourites, setFavourites] = useState([]);

  const navigate = useNavigate();

  const categories = [
    "Electronics",
    "Mobile Phone",
    "Laptop",
    "Accessories",
    "Headphone",
    "Food",
    "Book",
    "Sport",
    "Outdoor",
    "Home",
  ];

  useEffect(() => {
    getProducts();
    getFavourites();
  }, [search, category]);

  const getProducts = async () => {
    try {
      let res;

      if (search) {
        res = await API.get(`/products/search?keyword=${search}`);
      } else if (category) {
        res = await API.get(`/products/category?cat=${category}`);
      } else {
        res = await API.get(`/products`);
      }

      setProducts(res.data.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  const getFavourites = async () => {
    try {
      const res = await API.get("/favourite");
      setFavourites(res.data.products.map((p) => p._id));
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavourite = async (productId) => {
    try {
      await API.post("/favourite", { productId });

      if (favourites.includes(productId)) {
        setFavourites(favourites.filter((id) => id !== productId));
      } else {
        setFavourites([...favourites, productId]);
      }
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-4 py-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-6">
          Our Products
        </h1>

        <div className="flex justify-center mb-6">
          <input
            type="search"
            placeholder="Search your product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-xl px-4 py-3 rounded-xl border border-blue-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <button
            onClick={() => setCategory("")}
            className={`px-4 py-2 rounded-full border ${
              category === ""
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-300"
            }`}
          >
            All
          </button>

          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full border ${
                category === c
                  ? "bg-blue-600 text-white"
                  : "bg-white text-blue-600 border-blue-300 hover:bg-blue-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No products found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => {
              const isFav = favourites.includes(p._id);

              return (
                <div
                  key={p._id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition overflow-hidden border border-blue-100"
                >
                  {/* Navigate to Product Details */}
                  <div
                    onClick={() => navigate(`/dashboard/product/${p._id}`)}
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

                      <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                        {p.Name}
                      </h2>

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
                          p.Stock > 0
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {p.Stock > 0
                          ? `In Stock: ${p.Stock}`
                          : "Out of Stock"}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 flex justify-between items-center">
                    <button
                      onClick={() => addcart(p._id)}
                      disabled={p.Stock === 0}
                      className={`px-4 py-2 rounded-lg text-white font-medium ${
                        p.Stock === 0
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      Add Cart
                    </button>

                    <button
                      onClick={() => toggleFavourite(p._id)}
                      className="text-2xl"
                    >
                      <span style={{ color: isFav ? "red" : "gray" }}>
                        ♥
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}