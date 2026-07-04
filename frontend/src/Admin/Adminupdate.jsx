import React, { useState, useEffect } from "react";
import API from "../api/api.js";

export default function Adminupdate() {
  const [error, seterror] = useState("");
  const [success, setSuccess] = useState("");
  const [id, setid] = useState("");
  const [products, setproducts] = useState([]);

  const [product, setproduct] = useState({
    Name: "",
    Price: "",
    Description: "",
    Category: "",
    Stock: "",
    Image: null,
  });

  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await API.get("/products");
      setproducts(res.data.products || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      seterror("Failed to load products");
    }
  };

  const handleChange = (e) => {
    setproduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleimage = (e) => {
    const file = e.target.files[0];
    setproduct({ ...product, Image: file });
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleedit = (item) => {
    setproduct({
      Name: item.Name || "",
      Price: item.Price || "",
      Description: item.Description || "",
      Category: item.Category || "",
      Stock: item.Stock || "",
      Image: null,
    });

    setPreviewImage(item.Image || "");
    setid(item._id);
    seterror("");
    setSuccess("");
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      seterror("Please select a product to edit");
      return;
    }

    seterror("");
    setSuccess("");

    const formData = new FormData();
    formData.append("Name", product.Name);
    formData.append("Price", product.Price);
    formData.append("Description", product.Description);
    formData.append("Category", product.Category);
    formData.append("Stock", product.Stock);

    if (product.Image) {
      formData.append("Image", product.Image);
    }

    try {
      const res = await API.put(`/products/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Product updated:", res.data);

      setSuccess("Product updated successfully");

      setproduct({
        Name: "",
        Price: "",
        Description: "",
        Category: "",
        Stock: "",
        Image: null,
      });

      setPreviewImage("");
      setid("");

      getProducts();
    } catch (error) {
      console.log(error.response?.data || error.message);
      seterror("Something went wrong while updating product");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            Update Product
          </h2>

          <form onSubmit={handlesubmit} className="space-y-4">
            <input
              name="Name"
              value={product.Name}
              type="text"
              placeholder="Product name"
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="Price"
              value={product.Price}
              type="number"
              placeholder="Product price"
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="Description"
              value={product.Description}
              type="text"
              placeholder="Description"
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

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

            <input
              name="Stock"
              type="number"
              value={product.Stock}
              placeholder="Stock"
              onChange={handleChange}
              required
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              name="Image"
              type="file"
              onChange={handleimage}
              className="w-full border rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {previewImage && (
              <img
                src={previewImage}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-xl border"
              />
            )}

            {error && <p className="text-red-500">{error}</p>}
            {success && <p className="text-green-600">{success}</p>}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Update Product
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            All Products
          </h2>

          <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2">
            {products.map((item) => (
              <div
                key={item._id}
                className="border rounded-xl p-4 flex gap-4 items-center"
              >
                <img
                  src={item.Image}
                  alt={item.Name}
                  className="w-24 h-24 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800">
                    {item.Name}
                  </h3>
                  <p className="text-gray-600">₹{item.Price}</p>
                  <p className="text-sm text-gray-500">{item.Category}</p>
                  <p className="text-sm text-gray-500">Stock: {item.Stock}</p>
                </div>

                <button
                  onClick={() => handleedit(item)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}