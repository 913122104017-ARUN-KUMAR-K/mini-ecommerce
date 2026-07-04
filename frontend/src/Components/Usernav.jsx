import { Link, useLocation } from "react-router-dom";

function Usernav() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/dashboard/home" },
    { name: "Favourite", path: "/dashboard/favourite" },
    { name: "Cart", path: "/dashboard/cart" },
    { name: "Orders", path: "/dashboard/orderdetail" },
    { name: "Profile", path: "/dashboard/profile" },
  ];

  return (
    <div className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* 🔹 Logo */}
        <h1 className="text-2xl font-bold text-blue-700">
          🛒 ArunStore
        </h1>

        {/* 🔹 Navigation Links */}
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-medium transition ${
                location.pathname === item.path
                  ? "text-blue-700 border-b-2 border-blue-700"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* 🔹 Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            window.location.href = "/";
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Usernav;