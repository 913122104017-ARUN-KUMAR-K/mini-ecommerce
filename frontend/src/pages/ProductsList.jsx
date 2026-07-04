import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function ProductsList() {
  const [product, setproduct] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setproduct(res.data.product);
        console.log(res.data.product);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      {product.map((p, i) => (
        <li key={i}>
          <h1>{p.Name}</h1>
        </li>
      ))}
    </div>
  );
}