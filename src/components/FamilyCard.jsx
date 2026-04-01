// src/components/FamilyCard.jsx
import React from "react";
import { FaHeart, FaRegHeart, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function FamilyCard({ family, memberCount, isFavorite, onToggleFavorite, onClickFamily }) {
  return (
    <div className="w-full bg-white rounded-xl shadow p-4 flex justify-between items-center hover:shadow-md transition border-2 border-primary">
      <div className="flex items-center space-x-4">
        <div className="bg-primary text-white rounded-full p-3">
          <FaUsers size={20} />
        </div>
        <div>
          <Link to={`/family/${encodeURIComponent(family.name)}`}>
            <h3
  className="text-lg font-semibold text-primary cursor-pointer hover:underline"
  onClick={onClickFamily}
>
  {family.name}
</h3>

          </Link>
          <p className="text-sm text-gray-600">{memberCount}+ members</p>
          <span
            className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-full ${
              family.status === "active"
                ? "bg-yellow-300 text-yellow-900"
                : "bg-gray-300 text-gray-700"
            }`}
          >
            {family.status}
          </span>
        </div>
      </div>
      <button onClick={onToggleFavorite} className="text-red-500 text-xl">
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );
}
