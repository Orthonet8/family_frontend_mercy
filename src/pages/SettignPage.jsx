// src/pages/SettingsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserEdit,
  FaBell,
  FaLock,
  FaUserShield,
  FaLink,
  FaDonate,
  FaQuestionCircle,
  FaFileContract,
  FaExclamationTriangle,
  FaSignOutAlt,
} from "react-icons/fa";
import Layout from "../components/LayOut";

const SectionCard = ({ title, items }) => (
  <div className="mb-8 border border-gray-300 rounded-md p-4">
    <h2 className="text-xl font-semibold text-primary mb-4">{title}</h2>
    <div className="space-y-3">
      {items.map(({ label, icon: Icon, onClick }) => (
        <button
          key={label}
          onClick={onClick}
          className="w-full text-left px-4 py-3 border-2 border-primary rounded-md flex items-center gap-3 hover:bg-primary hover:text-white transition"
        >
          <Icon />
          {label}
        </button>
      ))}
    </div>
  </div>
);

export default function SettingsPage() {
  const navigate = useNavigate();

  const accountsItems = [
    { label: "My Profile", icon: FaUserEdit, onClick: () => navigate("/account/me") },
    { label: "Edit Profile", icon: FaUserEdit, onClick: () => navigate("/account/edit") },
    { label: "Notification", icon: FaBell, onClick: () => alert("Notification settings (coming soon)") },
    { label: "Security", icon: FaLock, onClick: () => alert("Security settings (coming soon)") },
    { label: "Privacy", icon: FaUserShield, onClick: () => alert("Privacy settings (coming soon)") },
    { label: "Your Social Link", icon: FaLink, onClick: () => alert("Social links (coming soon)") },
  ];

  const supportItems = [
    { label: "Donate", icon: FaDonate, onClick: () => navigate("/donation") },
    { label: "Help & Support", icon: FaQuestionCircle, onClick: () => alert("Help & Support (coming soon)") },
    { label: "Terms & Policy", icon: FaFileContract, onClick: () => alert("Terms & Policy (coming soon)") },
  ];

  const actionItems = [
    { label: "Report a Problem", icon: FaExclamationTriangle, onClick: () => alert("Report a Problem (coming soon)") },
    { label: "Logout", icon: FaSignOutAlt, onClick: () => navigate("/login") },
  ];

  return (
    <Layout>
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-primary text-center mb-8">Setting</h1>

      <SectionCard title="Accounts" items={accountsItems} />
      <SectionCard title="Support & About" items={supportItems} />
      <SectionCard title="Action" items={actionItems} />
    </div>
     </Layout>
  );
 
}
