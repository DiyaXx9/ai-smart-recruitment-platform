import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white flex flex-col">
      
      {/* Logo */}
      <div className="p-5 text-2xl font-bold border-b border-gray-700">
        HireAI
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        <Link
          to="/dashboard"
          className="block px-4 py-2 rounded-lg hover:bg-gray-700"
        >
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="block px-4 py-2 rounded-lg hover:bg-gray-700"
        >
          Upload Resume
        </Link>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 text-sm">
        © 2026 HireAI
      </div>
    </div>
  );
};

export default Sidebar;