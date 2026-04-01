// src/pages/FamiliesPage.jsx
import React, { useState, useEffect } from "react";
import FamilyCard from "../components/FamilyCard";
import Layout from "../components/LayOut";
import { initialMembers } from "../data/memberData";

export default function FamiliesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");

  const [favoriteFamilies, setFavoriteFamilies] = useState(() => {
    const saved = localStorage.getItem("favoriteFamilies");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoriteFamilies", JSON.stringify(favoriteFamilies));
  }, [favoriteFamilies]);

  const toggleFavorite = (familyName) => {
    setFavoriteFamilies((prev) =>
      prev.includes(familyName)
        ? prev.filter((name) => name !== familyName)
        : [...prev, familyName]
    );
  };

  // Get all unique family names
  const families = [...new Set(initialMembers.map((m) => m.familyName))]
    .map((name) => {
      const members = initialMembers.filter((m) => m.familyName === name);
      return {
        name,
        memberCount: members.length,
        status: members.some((m) => m.status === "active") ? "active" : "inactive",
      };
    })
    .filter((f) => f.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "A-Z"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  return (
    <Layout>
      <div className="p-4 pb-20 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold text-primary text-center mb-6">
          Families
        </h1>

        {/* Sort & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Sorted by:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-36 px-3 py-2 border border-primary rounded-full text-sm"
            >
              <option value="A-Z">A - Z</option>
              <option value="Z-A">Z - A</option>
            </select>
          </div>

          <input
            type="text"
            placeholder="Search families..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 border border-primary rounded-md text-sm"
          />
        </div>

        {/* Family Cards */}
        <div className="space-y-4">
          {families.length === 0 ? (
            <p className="text-gray-500">No families found.</p>
          ) : (
            families.map((family) => (
              <FamilyCard
                key={family.name}
                family={family}
                memberCount={family.memberCount}
                isFavorite={favoriteFamilies.includes(family.name)}
                onToggleFavorite={() => toggleFavorite(family.name)}
              />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
