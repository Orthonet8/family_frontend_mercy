import React, { useState } from "react";
import Layout from "../../components/LayOut";

export default function SetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    setError("");
    // TODO: Add your password submission logic here
    alert("Password set successfully!");
  };

  return (
    <Layout>
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h2 className="text-3xl font-semibold mb-6 text-dark text-center">Set New Password</h2>
<p className="text-sm text-gray-600 mb-2">
  Please create a password with at least 6 characters including letters, numbers, and symbols.
</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label htmlFor="password" className="text-sm text-dark font-medium">
          New Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="px-4 py-3 rounded-lg border border-primary focus:outline-none focus:ring-2 focus:ring-primary text-dark"
          placeholder="Enter new password"
        />

        <label htmlFor="confirmPassword" className="text-sm text-dark font-medium">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="px-4 py-3 rounded-lg border border-primary focus:outline-none focus:ring-2 focus:ring-primary text-dark"
          placeholder="Confirm new password"
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          className="mt-4 bg-primary text-white text-lg font-semibold rounded-full py-3 hover:bg-accent transition-colors"
        >
          Set Password
        </button>
      </form>
    </div>
    </Layout>
  );
}
