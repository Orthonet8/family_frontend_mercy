import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../../assets/IMG_5216.JPG"
const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-12 text-center">
      <img src={logo} alt="Family Connect Logo" className="w-28 h-28 mb-6" />

      <h1 className="text-2xl font-bold text-primary mb-2">Family Connect</h1>
      <p className="text-gray-600 mb-8 text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil officiis sed, dolor consectetur quis provident culpa alias neque vel commodi accusamus rerum tempore fuga perspiciatis, numquam libero molestiae quae placeat.
      </p>

      <div className="flex flex-col space-y-4 w-full max-w-xs">
        <Link to="/login">
          <button className="w-full bg-primary text-white py-3 rounded-full text-sm font-medium">
            Login
          </button>
        </Link>
        <Link to="/signup">
          <button className="w-full border bg-primary text-white py-3 rounded-full text-sm font-medium">
            Sign Up
          </button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;