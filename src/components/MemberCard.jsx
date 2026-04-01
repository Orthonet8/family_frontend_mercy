// src/components/MemberCard.jsx
import React from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function MemberCard({ member, isFavorite, onFavoriteToggle }) {
  return (
    <div className="relative w-full bg-white rounded-xl shadow p-4 mb-3 flex items-center justify-between hover:shadow-md transition border-2 border-primary">
      {/* Left: Image + last seen */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img
            src={member.image}
            alt={member.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary"
          />
          <p className="text-xs text-gray-500 mt-1 text-center">
            {member.lastSeen}
          </p>
        </div>

        {/* Name + Department */}
        <div>
          <h3 className="font-semibold text-lg text-primary">
            {member.name}
          </h3>
          <p className="text-sm text-gray-600">{member.department}</p>
          <p className="text-sm text-gray-600 italic"> {member.familyName}</p>
          
        </div>
      </div>

      {/* Favorite button */}
      <button
        onClick={onFavoriteToggle}
        className="text-red-500 text-xl mr-2"
      >
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}
