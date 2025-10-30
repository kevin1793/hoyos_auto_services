import React from "react";

const locations = [
  {
    city: "Dallas",
    address: "11214 Garland Rd, Dallas, TX 75218",
    hours: "Mon-Sat: 8am - 7:30pm, Sun: 9am-5pm",
    phone: "(214) 320-6090",
    mapEmbed:
      "https://www.google.com/maps?q=11214+Garland+Rd,+Dallas,+TX+75218&output=embed",
  },
  {
    city: "Mesquite",
    address: "1735 N Galloway Ave, Mesquite, TX 75149",
    hours: "Mon-Sat: 8am - 7:30pm, Sun: 9am-5pm",
    phone: "(972) 329-7570",
    mapEmbed:
      "https://www.google.com/maps?q=1735+N+Galloway+Ave,+Mesquite,+TX+75149&output=embed",
  },
  // Add more locations here
];

export default function LocationsPage() {
  return (
    <section className="py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-8">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Our Locations
        </h1>

        <div className="flex flex-col space-y-16">
          {locations.map((loc, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              {/* Map Embed */}
              <div className="md:w-1/2 h-64 md:h-auto">
                <iframe
                  title={`${loc.city} Location`}
                  src={loc.mapEmbed}
                  width="100%"
                  height="100%"
                  className="md:h-full w-full"
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>

              {/* Location Info */}
              <div className="md:w-1/2 p-10 flex flex-col justify-center space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">{loc.city}</h2>
                <p className="text-gray-700">
                  <strong>Address:</strong> {loc.address}
                </p>
                <p className="text-gray-700">
                  <strong>Hours:</strong> {loc.hours}
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong>{" "}
                  <a
                    href={`tel:${loc.phone.replace(/\D/g, "")}`}
                    className="text-yellow-500 hover:text-yellow-600 font-semibold transition"
                  >
                    {loc.phone}
                  </a>
                </p>
                <a
                  href={loc.mapEmbed.replace("&output=embed", "")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition w-max"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
