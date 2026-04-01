// src/pages/ExampleFamily.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MemberCard from "../components/MemberCard";
import Layout from "../components/LayOut";
import { initialMembers } from "../data/memberData";

export default function ExampleFamily() {
  const { familyName } = useParams();
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [createdYear, setCreatedYear] = useState("Unknown");

  useEffect(() => {
    const filtered = initialMembers.filter((m) => m.familyName === familyName);
    setMembers(filtered);
    setCreatedYear(filtered[0]?.createdYear || "Unknown");
  }, [familyName]);

  return (
    <Layout>
      <div className="p-4 pb-20 bg-gray-50 min-h-screen">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-sm text-primary hover:underline"
        >
          ← Back to Families
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold text-primary text-center mb-2">
          {familyName}
        </h1>
        <p className="text-sm text-center text-gray-500 mb-4">
          Since {createdYear} · {members.length} Members
        </p>

        {/* Avatars + Join */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex -space-x-3">
            {members.slice(0, 4).map((member) => (
              <img
                key={member.id}
                src={member.image}
                alt={member.name}
                className="w-10 h-10 rounded-full border-2 border-white shadow"
              />
            ))}
            {members.length > 4 && (
              <div className="w-10 h-10 rounded-full bg-accent text-dark text-xs flex items-center justify-center border-2 border-white shadow">
                +{members.length - 4}
              </div>
            )}
          </div>

          <button className="mt-2 px-4 py-2 bg-primary text-white rounded-full text-sm">
            Request to Join
          </button>
        </div>

        {/* Member List */}
        {members.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No members in this family.</p>
        ) : (
          <div className="space-y-4">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                isFavorite={false}
                onFavoriteToggle={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
