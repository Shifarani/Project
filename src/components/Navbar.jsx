import {
  Bell,
  Search,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({
  searchTerm,
  setSearchTerm,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [profileImage, setProfileImage] = useState("");

  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");

    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm px-8 py-4 flex items-center justify-between">

      {/* Left Side */}
      <div>

        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back,{" "}
          <span className="text-purple-600">Ankit</span> 👋
        </h1>

        <p className="text-gray-500 mt-1">
          Track, manage and grow your career opportunities.
        </p>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search applications..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-80 h-12 rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

        </div>

        {/* Notifications */}
        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className="relative p-2 rounded-xl hover:bg-gray-100 transition"
          >

            <Bell size={24} className="text-gray-700" />

            <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>

          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50">

              <h3 className="font-bold text-gray-800 mb-3">
                Notifications
              </h3>

              <div className="space-y-3 text-sm">

                <div className="bg-gray-50 rounded-xl p-3">
                  📅 Microsoft interview tomorrow at 11:00 AM
                </div>

                <div className="bg-gray-50 rounded-xl p-3">
                  💼 Application submitted to Google
                </div>

                <div className="bg-gray-50 rounded-xl p-3">
                  🎉 Selected for Amazon internship
                </div>

              </div>

            </div>

          )}

        </div>

        {/* Profile */}
        <div className="relative">

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-2"
          >

            <img
              src={
                profileImage ||
                "https://i.pravatar.cc/100"
              }
              alt="profile"
              className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover"
            />

            <ChevronDown size={18} />

          </button>

          {showMenu && (

            <div className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">

              <button
                onClick={() => navigate("/profile")}
                className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
              >
                <User size={18} />
                Profile
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-50"
              >
                <Settings size={18} />
                Settings
              </button>

              <hr />

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-5 py-3 text-red-500 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}