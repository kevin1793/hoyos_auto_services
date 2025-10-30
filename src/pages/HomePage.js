import React from "react";
import homeImage from "../assets/hoyos_front.png"

export default function HomePage() {
  return (
    <section id="home" className="bg-gray-50 min-h-screen font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-8 py-24">
          <div className="max-w-xl z-10">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Keeping Your Family Safe on the Road
            </h1>
            <p className="text-gray-300 mb-8 text-lg">
              At <strong>Hoyos Auto Services</strong>, we’ve been serving our community
              for over 25 years with reliable tire and auto services, honest prices,
              and friendly faces you can trust.
            </p>
            <div className="flex space-x-4">
              <a
                href="#contact"
                className="bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
              >
                Schedule an Appointment
              </a>
              <a
                href="#locations"
                className="border border-yellow-500 text-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 hover:text-gray-900 transition"
              >
                View Locations
              </a>
            </div>
          </div>
          <img
            src={homeImage}
            alt="Tire shop"
            className="rounded-2xl shadow-2xl mt-12 md:mt-0 md:w-1/2"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto text-center px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-10 mb-12">
            {[
              {
                title: "Tire Installation",
                desc: "Professional mounting and balancing for all tire types.",
                icon: "🛞",
              },
              {
                title: "Wheel Alignment",
                desc: "Keep your ride smooth and your tires lasting longer.",
                icon: "⚙️",
              },
              {
                title: "Tire Repair",
                desc: "Flat tire? We’ll get you safely back on the road fast.",
                icon: "🔧",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="p-8 bg-gray-50 shadow-md rounded-2xl hover:shadow-xl transition duration-300"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  {service.title}
                </h4>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>

          {/* View Our Services Button */}
          <a
            href="/services"
            className="inline-block bg-yellow-500  text-black font-bold px-8 py-4 rounded-lg text-lg hover:bg-green-500 transition duration-300"
          >
            View Our Services
          </a>
        </div>
      </section>


      {/* Locations Section */}
      <section id="locations" className="py-24 bg-gradient-to-br from-blue-50 to-blue-100">

        <div className="container mx-auto text-center px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
            Find a Location Near You
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-12">
            Visit one of our convenient Family Tire & Auto locations — same trusted
            service, same friendly faces, closer to your neighborhood.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              { city: "Dallas", address: "11214 Garland Rd, Dallas, TX 75218", search:"https://www.google.com/maps?q=11214+Garland+Rd,+Dallas,+TX+75218" },
              { city: "Mesquite", address: "1735 N Galloway Ave, Mesquite, TX 75149", search:"https://www.google.com/maps?q=1735+N+Galloway+Ave,+Mesquite,+TX+75149" },
            ].map((loc, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-lg mb-2 text-gray-900">
                  {loc.city} Location
                </h4>
                <p className="text-gray-600">{loc.address}</p>
                <a
                  href={loc.search}
                  className="mt-4 inline-block text-yellow-600 hover:text-yellow-700 font-semibold transition"
                >
                  Get Directions →
                </a>
              </div>
            ))}
          </div>

          {/* View All Locations Button */}
          <a
            href="/locations"
            className="inline-block bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-600 transition hover:bg-green-500 transition duration-300"
          >
            View All Locations
          </a>
        </div>
      </section>
      
      {/* Contact Section */}
      {/* Contact Section */}
{/* Contact Section */}
{/* Contact Section */}
<section id="contact" className="py-24  bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 ">
  <div className="container mx-auto px-8 max-w-xl">
    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white text-center">
      Contact Us
    </h2>
    <p className="text-gray-200 text-center mb-10">
      We would love to hear from you. If there's anything we can assist you with, we are pleased to help in any way we can.
    </p>
    <form className="bg-white p-8 rounded-2xl shadow-md flex flex-col gap-6">
      {/* Name Field */}
      <div className="flex flex-col">
        <label htmlFor="name" className="mb-2 font-semibold text-gray-700">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your Name"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neon-green transition"
        />
      </div>

      {/* Message Field */}
      <div className="flex flex-col">
        <label htmlFor="message" className="mb-2 font-semibold text-gray-700">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Your Message"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neon-green transition resize-none"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-neon-green text-black font-bold px-6 py-3 rounded-lg hover:bg-green-500 transition duration-300"
      >
        Send Message
      </button>
    </form>
  </div>
</section>





      {/* About Section */}
      <section id="about" className="py-24 bg-gray-100">
        <div className="container mx-auto px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
            Family-Owned Since 1998
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed">
            The Hoyos Family has built its
            reputation on trust, community, and craftsmanship. Whether you’re a
            new driver or a loyal customer, you’re part of our family. From
            simple tire rotations to full-service repairs — we’re here to keep
            you moving safely.
          </p>
        </div>
      </section>
    </section>
  );
}
