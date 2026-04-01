import React, { useState, useEffect } from "react";
import MemberCard from "../components/MemberCard";
import FamilyCard from "../components/FamilyCard";
import { initialMembers } from "../data/memberData";
import Layout from "../components/LayOut";

export default function FavoritesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [favoriteFamilies, setFavoriteFamilies] = useState(() => {
    const saved = localStorage.getItem("favoriteFamilies");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("favoriteFamilies", JSON.stringify(favoriteFamilies));
  }, [favorites, favoriteFamilies]);

  const toggleFavoriteMember = (id) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]);
  };

  const toggleFavoriteFamily = (name) => {
    setFavoriteFamilies((prev) =>
      prev.includes(name)
        ? prev.filter((f) => f !== name)
        : [...prev, name]
    );
  };

  // Favorite Members
  const favoriteMembers = initialMembers
    .filter((m) => favorites.includes(m.id) && m.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => sortOrder === "A-Z" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

  // Favorite Families
  const uniqueFavoriteFamilies = [...new Set(
    initialMembers
      .filter((m) => favoriteFamilies.includes(m.familyName))
      .map((m) => m.familyName)
  )];

  const favoriteFamilyObjects = uniqueFavoriteFamilies.map((name) => {
    const members = initialMembers.filter((m) => m.familyName === name);
    return {
      name,
      memberCount: members.length,
      status: members.some((m) => m.status === "active") ? "active" : "inactive",
    };
  }).filter((f) => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Layout>
      <div className="p-4 pb-20 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold text-primary text-center mb-6">Favorites</h1>

        {/* Sort + Search */}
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
            placeholder="Search favorites..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 border border-primary rounded-md text-sm"
          />
        </div>

        {/* Favorite Families */}
        <h2 className="text-lg font-semibold text-primary mb-2">Favorite Families</h2>
        {favoriteFamilyObjects.length === 0 ? (
          <p className="text-gray-500 mb-6">No favorite families.</p>
        ) : (
          <div className="space-y-4 mb-6">
            {favoriteFamilyObjects.map((family) => (
              <FamilyCard
                key={family.name}
                family={family}
                memberCount={family.memberCount}
                isFavorite={true}
                onToggleFavorite={() => toggleFavoriteFamily(family.name)}
              />
            ))}
          </div>
        )}

        {/* Favorite Members */}
        <h2 className="text-lg font-semibold text-primary mb-2">Favorite Members</h2>
        {favoriteMembers.length === 0 ? (
          <p className="text-gray-500">No favorite members found.</p>
        ) : (
          <div className="space-y-4">
            {favoriteMembers.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                isFavorite={true}
                onFavoriteToggle={() => toggleFavoriteMember(member.id)}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
