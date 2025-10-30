import React from "react";
import hoyosGarage from "../assets/hoyos_garage.png"; // your hero image

const services = [
  {
    title: "New Tires",
    description: "Top brands and sizes to fit every vehicle, ensuring a smooth and safe ride.",
  },
  {
    title: "Used Tires",
    description: "High-quality used tires at affordable prices, carefully inspected for safety.",
  },
  {
    title: "Tire Sensors",
    description: "Install and maintain tire pressure sensors for your vehicle's safety and efficiency.",
  },
  {
    title: "Tire Mount & Balance",
    description: "Fast and precise mounting and balancing to keep your car running smoothly.",
  },
];

export default function ServicesPage() {
  return (
    <section className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center bg-no-repeat h-[70vh] flex items-center justify-center text-center"
        style={{ backgroundImage: `url(${hoyosGarage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Great Prices for New and Used Tires
          </h1>
          <p className="text-gray-200 mb-8 text-lg md:text-xl">
            We strive to provide the best customer service. Fast and quality service to put your car back on the road.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="#services"
  className="bg-none text-white border border-white font-bold px-6 py-3 rounded-lg"
            >
              View Services
            </a>
            <a
              href="#contact"
              className="bg-white text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Schedule Appointment
            </a>
          </div>
        </div>
      </div>


      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition flex flex-col justify-between"
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
