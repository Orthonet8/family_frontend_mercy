import React from "react";
import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-white px-4 py-6">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-primary text-2xl font-bold focus:outline-none"
      >
        &lt;
      </button>

      <div className="mt-10">{children}</div>
    </div>
  );
}
