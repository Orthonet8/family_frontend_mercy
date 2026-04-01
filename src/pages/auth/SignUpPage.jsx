import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import logo from "../../assets/IMG_5216.JPG"
import Layout from "../../components/LayOut";


export default function SignUpPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    dob: "",
    mobile: "",
    acceptedTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.acceptedTerms) {
      alert("You must accept the terms and privacy policy.");
      return;
    }

    alert("Sign up submitted!");
  };

  return (
    <Layout>
    <div className="max-w-md mx-auto mt-16 p-6 rounded-xl bg-white shadow-lg font-sans text-center">
      <h2 className="text-3xl font-semibold mb-6 text-dark">Create Account</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
        <div>
          <label htmlFor="fullName" className="text-sm text-dark mb-1 block">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
             placeholder="example"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-primary focus:outline-none text-dark text-base"
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm text-dark mb-1 block">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
             placeholder="example@gmail.com"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-primary focus:outline-none text-dark text-base"
          />
        </div>

        <div>
          <label htmlFor="password" className="text-sm text-dark mb-1 block">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
             placeholder="password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-primary focus:outline-none text-dark text-base"
          />
        </div>

        <div>
          <label htmlFor="dob" className="text-sm text-dark mb-1 block">
            Date of Birth
          </label>
          <input
            id="dob"
            name="dob"
            type="date"
            
            value={form.dob}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-primary focus:outline-none text-dark text-base"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="text-sm text-dark mb-1 block">
            Mobile Number
          </label>
          <input
            id="mobile"
            name="mobile"
             placeholder="your mobile"
            type="tel"
            value={form.mobile}
            onChange={handleChange}
            required
            pattern="[0-9]{10,15}"
            title="Please enter a valid phone number"
            className="w-full px-4 py-3 rounded-lg border border-primary focus:outline-none text-dark text-base"
          />
        </div>

        <div className="flex items-start gap-2 text-sm text-dark">
          <input
            id="acceptedTerms"
            name="acceptedTerms"
            type="checkbox"
            checked={form.acceptedTerms}
            onChange={handleChange}
            required
            className="mt-1"
          />
          <label htmlFor="acceptedTerms">
            By signing up, you agree to our{" "}
            <a href="/terms" target="_blank" className="text-primary font-medium underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" target="_blank" className="text-primary font-medium underline">
              Privacy Policy
            </a>.
          </label>
        </div>

        <button
          type="submit"
          className="mt-2 bg-primary text-white text-lg font-semibold rounded-full py-3 hover:bg-accent transition-colors w-full"
        >
          Sign Up
        </button>
      </form>

      <p className="mt-6 text-sm text-dark text-center">
        Already have an account?{" "}
        <a href="/login" className="text-primary font-semibold underline">
          Log in
        </a>
      </p>
    </div>
    </Layout>
  );
}
