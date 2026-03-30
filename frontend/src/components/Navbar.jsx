import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <header className="w-full h-16 flex items-center justify-between px-10 bg-zinc-800 text-white">
      <h3 className="text-xl font-bold">Amazon</h3>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
      {/* Login/Register links */}
      <div className="flex space-x-4">
        <NavLink
          to="/login"
          className="hover:text-gray-300 px-4 py-2 border border-gray-300 rounded-lg"
        >
          Login
        </NavLink>
        <NavLink
          to="/register"
          className="hover:text-gray-300 px-4 py-2  rounded-lg bg-green-500 text-white"
        >
          Register
        </NavLink>
      </div>
    </header>
  );
};

export default Navbar;
