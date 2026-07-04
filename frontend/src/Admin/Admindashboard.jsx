import { Routes, Route, useNavigate } from "react-router-dom";
import Admincreate from "./Admincreate.jsx";
import Adminupdate from "./Adminupdate.jsx";
import Admindelete from "./Admindelete.jsx";
import ProductsList from "./ProductList.jsx";
import Order from "./Order.jsx";

export default function Admindashboard() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <div className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md">

        <h1
          className="text-2xl font-bold cursor-pointer"
          onClick={() => navigate("/admindashboard/home")}
        >
          Admin Panel
        </h1>

        <div className="flex gap-6 font-medium">

          <button onClick={() => navigate("/admindashboard/home")}>
            Products
          </button>

          <button onClick={() => navigate("/admindashboard/add")}>
            Add
          </button>

          <button onClick={() => navigate("/admindashboard/update")}>
            Update
          </button>

          <button onClick={() => navigate("/admindashboard/delete")}>
            Delete
          </button>

          <button onClick={() => navigate("/admindashboard/orderdetail")}>
            Orders
          </button>

        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
          className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>

      </div>

      {/* CONTENT */}
      <div className="p-6">

        <Routes>

          {/* DEFAULT */}
          <Route path="/" element={<ProductsList />} />
          <Route path="home" element={<ProductsList />} />

          <Route path="add" element={<Admincreate />} />
          <Route path="update" element={<Adminupdate />} />
          <Route path="delete" element={<Admindelete />} />
          <Route path="orderdetail" element={<Order />} />

        </Routes>

      </div>

    </div>
  );
}