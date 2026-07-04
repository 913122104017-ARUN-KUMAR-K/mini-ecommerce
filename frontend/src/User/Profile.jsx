import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Profile() {
  const [user, setUser] = useState({});
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const res = await API.get("/profile");
      setUser(res.data);

      setForm({
        name: res.data.name || "",
        email: res.data.email || "",
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Name is required");
      return;
    }

    if (!form.email.trim()) {
      alert("Email is required");
      return;
    }

    try {
      setLoading(true);
      await API.put("/profile", form);
      alert("Profile updated successfully");
      getProfile();
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          My Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Profile Info */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold mb-4">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                {user.name || "User"}
              </h3>

              <p className="text-gray-500 mt-2">
                {user.email || "No email"}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-gray-700">
                <span className="font-semibold text-blue-700">Name:</span>{" "}
                {user.name}
              </p>

              <p className="text-gray-700">
                <span className="font-semibold text-blue-700">Email:</span>{" "}
                {user.email}
              </p>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              Edit Profile
            </h3>

            <form onSubmit={updateProfile} className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
              >
                {loading ? "Updating..." : "Update Profile"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}