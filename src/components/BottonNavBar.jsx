import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUsers,
  FaHome,
  FaHeart,
  FaUser,
} from "react-icons/fa";

export default function BottomNavBar() {
  const navItems = [
    { name: "Members", to: "/members", icon: FaUsers },
    { name: "Families", to: "/families", icon: FaHome },
    { name: "Favorites", to: "/favorites", icon: FaHeart },
    { name: "Account", to: "/settings", icon: FaUser },  // changed here
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-gray-300 flex justify-around py-2">
      {navItems.map(({ name, to, icon: Icon }) => (
        <NavLink
          key={name}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center text-lg ${
              isActive ? "text-accent" : "text-primary"
            }`
          }
        >
          <Icon className="mb-1" />
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
