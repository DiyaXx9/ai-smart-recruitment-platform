import React from "react";

const Navbar = () => {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      
      {/* Title */}
      <h1 className="text-xl font-semibold text-gray-700">
        Dashboard
      </h1>

      {/* User */}
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">👤 Recruiter</span>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 text-white px-3 py-1 rounded-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;