// src/pages/ProfilePage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserEdit, FaShareAlt } from "react-icons/fa";

export default function ProfilePage() {
  const navigate = useNavigate();

  // Example hardcoded user (can be replaced with actual auth/user context)
  const user = {
    name: "Daniel",
    email: "daniel@example.com",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    department: "Software Engineering",
    lastSeen: "2 hours ago",
  };

  const handleShare = () => {
    navigator.share
      ? navigator.share({
          title: `${user.name}'s Profile`,
          text: `Check out ${user.name}'s profile!`,
          url: window.location.href,
        })
      : alert("Sharing not supported on this device.");
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Profile</h1>

      {/* Profile Section */}
      <div className="flex flex-col items-center space-y-4 mb-8">
        <img
          src={user.image}
          alt={user.name}
          className="w-28 h-28 rounded-full shadow-md object-cover border-4 border-primary"
        />
        <h2 className="text-xl font-semibold text-dark">{user.name}</h2>
        <p className="text-sm text-gray-600">{user.email}</p>
        <p className="text-sm text-gray-600">Department: {user.department}</p>
        <p className="text-xs text-gray-400">Last seen: {user.lastSeen}</p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col space-y-4">
        <button
          onClick={() => navigate("/account/edit")}
          className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-primary rounded-full text-primary font-medium hover:bg-primary hover:text-white transition"
        >
          <FaUserEdit /> Edit Profile
        </button>

        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-primary rounded-full text-primary font-medium hover:bg-primary hover:text-white transition"
        >
          <FaShareAlt /> Share Profile
        </button>
      </div>
    </div>
  );
}
