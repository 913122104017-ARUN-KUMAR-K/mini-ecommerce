import { useState } from "react";
import Adminlogin from "../Admin/Adminlogin.jsx";
import Userlogin from "../User/Userlogin.jsx";

export default function LoginPage() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">

      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">

        {/* 🔹 Toggle Buttons */}
        <div className="flex mb-6 border rounded-lg overflow-hidden">

          <button
            onClick={() => setIsAdmin(false)}
            className={`w-1/2 py-2 font-semibold transition ${
              !isAdmin
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600"
            }`}
          >
            User Login
          </button>

          <button
            onClick={() => setIsAdmin(true)}
            className={`w-1/2 py-2 font-semibold transition ${
              isAdmin
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600"
            }`}
          >
            Admin Login
          </button>
        </div>
        {/* 🔹 Login Form */}
        <div>
          {isAdmin ? <Adminlogin /> : <Userlogin />}
        </div>
      </div>
    </div>
  );
}