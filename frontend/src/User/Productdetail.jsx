import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api.js";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data.product);
    } catch (err) {
      console.log(err);
    }
  };

  const addCart = async () => {
    try {
      await API.post("/cart/add", {
        productId: product._id,
        quantity: 1,
      });

      alert("Added to Cart");
    } catch (err) {
      console.log(err);
    }
  };

  if (!product) {
    return (
      <div className="text-center mt-20 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 py-10 px-5">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 grid md:grid-cols-2 gap-10">

        <div className="flex justify-center">
          <img
            src={product.Image}
            alt={product.Name}
            className="h-[450px] object-contain"
          />
        </div>

        <div>

          <p className="text-blue-600 font-semibold">
            {product.Category}
          </p>

          <h1 className="text-4xl font-bold mt-2">
            {product.Name}
          </h1>

          <p className="mt-5 text-gray-600">
            {product.Description}
          </p>

          <h2 className="text-4xl text-blue-700 font-bold mt-6">
            ₹{product.Price}
          </h2>

          <p className="mt-4">
            ⭐ {product.averagerating || 0}
          </p>

          <p>
            {product.numofreview || 0} Reviews
          </p>

          <p
            className={`mt-5 font-semibold ${
              product.Stock > 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {product.Stock > 0
              ? `Available Stock : ${product.Stock}`
              : "Out of Stock"}
          </p>

          <button
            onClick={addCart}
            disabled={product.Stock === 0}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;