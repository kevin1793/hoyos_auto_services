import React from "react";

export default function ContactPage() {
  return (
    <section className="bg-gray-50 py-20 text-center">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">Contact Us</h2>
      <p className="text-gray-600 mb-4">
        Call us at <strong>(555) 123-4567</strong> or visit us at 123 Main Street, Hometown, USA.
      </p>
      <a
        href="mailto:info@familytireauto.com"
        className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
      >
        Email Us
      </a>
    </section>
  );
}
