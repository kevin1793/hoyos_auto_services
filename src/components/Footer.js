import React from "react";

export default function Footer() {
  return (
    <footer>
    {/* Main Footer */}
    <div className="bg-gray-900 text-gray-300 py-8">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Family Tire & Auto. All rights reserved.
        </p>
        <p className="text-xs mt-2">
          Proudly family-run since 1998 • Honest Service • Fair Prices
        </p>
      </div>
    </div>

    {/* Lower Section */}
    <div className="bg-gray-800 text-gray-200 text-center py-4">
      Built with Care by <a href="https://kevin1793.github.io" rel="noopener noreferrer" target="_blank" className="underline hover:text-white">KC Designs</a>.
    </div>
  </footer>

  );
}
