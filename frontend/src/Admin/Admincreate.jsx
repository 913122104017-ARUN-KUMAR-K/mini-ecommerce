import React, { useState } from "react";
import API from "../api/api.js";

export default function Admincreate() {
  const [error, seterror] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const [product, setproduct] = useState({
    Name: "",
    Price: "",
    Description: "",
    Category: "",
    Stock: "",
    Image: null,
  });

  const handleChange = (e) => {
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleimage = (e) => {
    setproduct({ ...product, Image: e.target.files[0] });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    seterror("");
    setSuccess("");

    const formData = new FormData();
    formData.append("Name", product.Name);
    formData.append("Price", product.Price);
    formData.append("Description", product.Description);
    formData.append("Category", product.Category);
    formData.append("Stock", product.Stock);
    formData.append("Image", product.Image);

    try {
      setLoading(true);

      const res = await API.post("/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Product added:", res.data);

      setSuccess("Product added successfully");

      setproduct({
        Name: "",
        Price: "",
        Description: "",
        Category: "",
        Stock: "",
        Image: null,
      });
    } catch (error) {
      console.log(error);
      seterror("Something went wrong while adding product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-blue-100">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-8">
          Add Product
        </h2>

        <form onSubmit={handlesubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Product Name
            </label>
            <input
              name="Name"
              type="text"
              placeholder="Product name"
              value={product.Name}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Price
            </label>
            <input
              name="Price"
              type="number"
              placeholder="Product price"
              value={product.Price}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="Description"
              placeholder="Description"
              value={product.Description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Category
            </label>
            <select
              name="Category"
              value={product.Category}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Mobile Phone">Mobile Phone</option>
              <option value="Laptop">Laptop</option>
              <option value="Accessories">Accessories</option>
              <option value="Headphone">Headphone</option>
              <option value="Food">Food</option>
              <option value="Book">Book</option>
              <option value="Sport">Sport</option>
              <option value="Outdoor">Outdoor</option>
              <option value="Home">Home</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Stock
            </label>
            <input
              name="Stock"
              type="number"
              placeholder="Stock"
              value={product.Stock}
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Product Image
            </label>
            <input
              name="Image"
              type="file"
              onChange={handleimage}
              required
              className="w-full border rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {product.Image && (
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                Selected file: <span className="font-semibold">{product.Image.name}</span>
              </p>
            </div>
          )}

          {error && (
            <p className="text-red-500 font-medium text-center">{error}</p>
          )}

          {success && (
            <p className="text-green-600 font-medium text-center">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}