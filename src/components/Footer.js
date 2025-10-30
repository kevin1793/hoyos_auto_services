import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Family Tire & Auto. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Proudly family-run since 1998 • Honest Service • Fair Prices
        </p>
      </div>
    </footer>
  );
}
