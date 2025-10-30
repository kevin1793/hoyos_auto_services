import React from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function HomePage() {
  return (
    
    <section id="home" className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-8 py-20 container mx-auto">
        <div className="max-w-lg">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Keeping Your Family Safe on the Road
          </h2>
          <p className="text-gray-600 mb-6">
            At <strong>Family Tire & Auto</strong>, we’ve been serving our community
            for over 25 years with reliable tire services, honest prices, and
            friendly faces you can trust.
          </p>
          <a
            href="#contact"
            className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition"
          >
            Schedule an Appointment
          </a>
        </div>
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
          alt="Tire shop"
          className="rounded-2xl shadow-lg mt-10 md:mt-0 md:w-1/2"
        />
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-8 text-gray-900">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-10 px-8">
            <div className="p-6 bg-gray-50 shadow rounded-xl">
              <h4 className="font-semibold text-lg mb-3">Tire Installation</h4>
              <p className="text-gray-600">Professional mounting and balancing for all tire types.</p>
            </div>
            <div className="p-6 bg-gray-50 shadow rounded-xl">
              <h4 className="font-semibold text-lg mb-3">Wheel Alignment</h4>
              <p className="text-gray-600">Keep your ride smooth and your tires lasting longer.</p>
            </div>
            <div className="p-6 bg-gray-50 shadow rounded-xl">
              <h4 className="font-semibold text-lg mb-3">Tire Repair</h4>
              <p className="text-gray-600">Flat tire? We’ll get you safely back on the road fast.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-100">
        <div className="container mx-auto px-8 text-center">
          <h3 className="text-3xl font-semibold mb-6 text-gray-900">Family-Owned Since 1998</h3>
          <p className="max-w-2xl mx-auto text-gray-600">
            Founded by the Ramirez family, Family Tire & Auto has built its reputation
            on trust, community, and craftsmanship. Whether you’re a new driver or
            a loyal customer, you’re part of our family.
          </p>
        </div>
      </section>
    </section>
  );
}
