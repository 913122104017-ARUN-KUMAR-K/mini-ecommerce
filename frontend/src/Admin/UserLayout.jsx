import { Outlet, useNavigate } from "react-router-dom";

export default function UserLayout() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-blue-50">

      {/* NAVBAR */}
      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">

        <h1 
          className="text-2xl font-bold cursor-pointer"
          onClick={() => navigate("/dashboard/home")}
        >
          MyShop
        </h1>

        <div className="flex gap-6 font-medium">

          <button onClick={()=>navigate("/dashboard/home")}>
            Home
          </button>

          <button onClick={()=>navigate("/dashboard/favourite")}>
            Favourite
          </button>

          <button onClick={()=>navigate("/dashboard/cart")}>
            Cart
          </button>

          <button onClick={()=>navigate("/dashboard/orderdetail")}>
            Orders
          </button>

          <button onClick={()=>navigate("/dashboard/profile")}>
            Profile
          </button>

        </div>

        <button
          onClick={()=>{
            localStorage.removeItem("token");
            navigate("/");
          }}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>

      </nav>

      {/* PAGE CONTENT */}
      <div className="p-6">
        <Outlet />
      </div>

    </div>
  );
}