import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide neon-green">
          HOYOS AUTO SERVICES
        </Link>


        <ul className="flex space-x-6 text-sm font-medium">
          <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
          <li><Link to="/services" className="hover:text-yellow-400">Services</Link></li>
          {/* <li><Link to="/about" className="hover:text-yellow-400">About</Link></li> */}
          <li><Link to="/locations" className="hover:text-yellow-400">Locations</Link></li>
        </ul>
      </div>
    </nav>
  );
}
