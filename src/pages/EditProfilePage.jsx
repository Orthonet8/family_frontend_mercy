// src/pages/EditProfilePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera } from "react-icons/fa";
import Layout from "../components/LayOut";

export default function EditProfilePage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    name: "Daniel",
    email: "daniel@example.com",
    password: "",
    dob: "2000-01-01",
    year: "Freshman",
    phone: "0912345678",
  });

  const academicYears = [
    "Freshman",
    "2nd Year",
    "3rd Year",
    "4th Year",
    "5th Year",
    "Graduate",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Updated user data:", formData);
    // Save to API or localStorage here
    navigate("/account");
  };

  return (
    <Layout>
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Edit Profile</h1>

      <form onSubmit={handleSave} className="space-y-6 max-w-md mx-auto">
        {/* Profile Picture Upload */}
        <div className="relative w-28 h-28 mx-auto">
          <img
            src={formData.image}
            alt="Profile"
            className="w-full h-full rounded-full object-cover border-4 border-primary"
          />
          <label htmlFor="imageUpload">
            <div className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer">
              <FaCamera size={16} />
            </div>
          </label>
          <input
            type="file"
            id="imageUpload"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-primary  rounded-md"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-primary  rounded-md"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter new password"
            className="w-full px-4 py-2 border border-primary  rounded-md"
          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-primary  rounded-md"
          />
        </div>

        {/* Academic Year */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Academic Year</label>
          <select
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-primary  rounded-md"
          >
            {academicYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-primary rounded-md"
          />
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full bg-primary text-white font-semibold py-2 rounded-md hover:bg-red-700 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
   </Layout>
  );
}
