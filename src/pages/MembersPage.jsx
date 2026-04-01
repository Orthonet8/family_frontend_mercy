// import React, { useState, useEffect } from "react";
// import MemberCard from "../components/MemberCard";
// import { initialMembers } from "../data/memberData";
// import Layout from "../components/LayOut";
// const userClassGroup = "Timrt kfl";

// export default function MembersPage() {
//   const [favorites, setFavorites] = useState(() => {
//     const saved = localStorage.getItem("favorites");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [activeTab, setActiveTab] = useState("my-class");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOrder, setSortOrder] = useState("A-Z");

//   useEffect(() => {
//     localStorage.setItem("favorites", JSON.stringify(favorites));
//   }, [favorites]);

//   const toggleFavorite = (id) => {
//     setFavorites((prev) =>
//       prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
//     );
//   };

//   const filteredMembers = () => {
//     let result = [];

//     if (activeTab === "my-class") {
//       result = initialMembers.filter((m) => m.classGroup === userClassGroup);
//     } else if (activeTab === "other") {
//       result = initialMembers.filter((m) => m.classGroup !== userClassGroup);
//     } else if (activeTab === "active") {
//       result = initialMembers.filter((m) => m.isActive);
//     }

//     // Search filter
//     result = result.filter((m) =>
//       m.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     // Sort
//     result.sort((a, b) => {
//       if (sortOrder === "A-Z") return a.name.localeCompare(b.name);
//       return b.name.localeCompare(a.name);
//     });

//     return result;
//   };

//   return (
//     <Layout>
//     <div className="p-4 pb-20 bg-gray-50 min-h-screen space-y-4">
//       {/* Page Title */}
//       <h1 className="text-2xl font-bold text-primary text-center">Members</h1>

//       {/* Sort + Search */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         {/* Sort Dropdown */}
//       <div className="flex items-center space-x-2 mb-4">
//   <label className="text-sm font-medium text-gray-700">Sorted by:</label>
//   <select
//     value={sortOrder}
//     onChange={(e) => setSortOrder(e.target.value)}
//     className="w-36 px-3 py-2 border border-primary rounded-full text-sm"
//   >
//     <option value="A-Z">A - Z</option>
//     <option value="Z-A">Z - A</option>
//   </select>
// </div>

//         {/* Search Bar */}
//         <input
//           type="text"
//           placeholder="Search members..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full sm:w-72 px-4 py-2 border  border-primary rounded-md text-sm"
//         />
//       </div>

//       {/* Tabs */}
//       <div className="flex space-x-4 mt-2">
//         {["my-class", "other", "active"].map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-4 py-2 rounded-full text-sm ${
//               activeTab === tab
//                 ? "bg-primary text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//           >
//             {tab === "my-class" && "My Class"}
//             {tab === "other" && "Other"}
//             {tab === "active" && "Active"}
//           </button>
//         ))}
//       </div>

//       {/* Member List */}
//       <div className="space-y-4">
//         {filteredMembers().map((member) => (
//           <MemberCard
//             key={member.id}
//             member={member}
//             isFavorite={favorites.includes(member.id)}
//             onFavoriteToggle={() => toggleFavorite(member.id)}
//             wide // tell the card to render as full-width
//           />
//         ))}
//       </div>
//     </div>
//     </Layout>
//   );
// }
import React, { useState, useEffect } from "react";
import MemberCard from "../components/MemberCard";
import { initialMembers } from "../data/memberData";
import Layout from "../components/LayOut";

export default function MembersPage() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Extract unique class groups from members dynamically
  const classGroups = Array.from(
    new Set(initialMembers.map((m) => m.classGroup))
  );

  const [activeTab, setActiveTab] = useState(classGroups[0] || "");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  // Filter and sort members by selected classGroup and search term
  const filteredMembers = initialMembers
    .filter((m) => m.classGroup === activeTab)
    .filter((m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "A-Z" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  // Group members by familyName inside the selected classGroup
  const membersByFamily = filteredMembers.reduce((acc, member) => {
    if (!acc[member.familyName]) acc[member.familyName] = [];
    acc[member.familyName].push(member);
    return acc;
  }, {});

  return (
    <Layout>
      <div className="p-4 pb-20 bg-gray-50 min-h-screen space-y-4">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-primary text-center">Members</h1>

        {/* Sort + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Sort Dropdown */}
          <div className="flex items-center space-x-2 mb-4">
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

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 border border-primary rounded-md text-sm"
          />
        </div>

        {/* Tabs - Class Groups */}
        <div className="flex space-x-4 overflow-x-auto">
          {classGroups.map((group) => (
            <button
              key={group}
              onClick={() => setActiveTab(group)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm ${
                activeTab === group
                  ? "bg-primary text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Members grouped by family */}
        <div className="space-y-8 mt-4">
          {Object.entries(membersByFamily).map(([familyName, members]) => (
            <div key={familyName}>
              <h2 className="text-xl font-semibold text-primary mb-2">{familyName}</h2>
              <div className="space-y-4">
                {members.map((member) => (
                  <MemberCard
                    key={member.id}
                    member={member}
                    isFavorite={favorites.includes(member.id)}
                    onFavoriteToggle={() => toggleFavorite(member.id)}
                    wide
                    familyName={familyName} // you can show familyName inside MemberCard if you want
                  />
                ))}
              </div>
            </div>
          ))}
          {filteredMembers.length === 0 && (
            <p className="text-center text-gray-500 mt-10">
              No members found matching your search.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}
