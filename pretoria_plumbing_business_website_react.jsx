export default function PlumbingWebsite() {
  const services = [
    "Water Heater Repair & Installation",
    "Geyser Repair, Replacement & Installation",
    "Bathroom Renovation",
    "Kitchen Renovation",
    "Water Meters",
    "Geyserwise Timer Controllers",
    "Water Piping Repair & Installation",
    "Water Leak Repairs",
    "Troubleshooting Leaks and Clogs",
    "Water System Repairs & Replacements",
    "Water Tanks and Filtration Systems",
    "Solar Geyser Installation & Repair",
    "Heatpump Installation & Repair",
    "New House Construction Plumbing",
    "Pressure Control Valves",
    "Maintenance Specialists",
    "Blocked Drain Services",
    "Sewerage Pipe Repair & Replacement",
    "Leaking Tap Repairs & Installation",
    "Plumbing Maintenance Troubleshooting",
    "Turnkey Service",
    "Trusted Staff"
  ];

  const areas = [
    "Waterkloof",
    "Lynnwood",
    "Brooklyn",
    "Silver Lakes",
    "Mooikloof",
    "Pretoria North",
    "Monument Park",
    "Garsfontein",
    "Menlyn",
    "Faerie Glen",
    "Centurion"
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Trusted Plumbing Services in Pretoria & Centurion
            </h1>
            <p className="text-lg mb-6 text-gray-200">
              Our team of qualified plumbers is available all year round to attend to all your plumbing problems promptly and competently.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <span className="bg-white text-blue-900 px-4 py-2 rounded-full font-semibold">
                Red Seal Qualified Plumbers
              </span>
              <span className="bg-white text-blue-900 px-4 py-2 rounded-full font-semibold">
                IPA Registered
              </span>
              <span className="bg-white text-blue-900 px-4 py-2 rounded-full font-semibold">
                40+ Years Experience
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:0743133000"
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-2xl shadow-lg transition"
              >
                Call Now: 074 313 3000
              </a>

              <a
                href="#services"
                className="border border-white hover:bg-white hover:text-blue-900 px-6 py-3 rounded-2xl transition"
              >
                View Services
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop"
              alt="Professional plumber"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Why Choose Us?</h2>

          <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
            Our expert maintenance team is available to attend to your problems promptly and competently. Being maintenance specialists makes us highly qualified to handle plumbing installations in new homes while ensuring long-lasting, maintenance-free solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <h3 className="text-2xl font-bold mb-4">Fast Response</h3>
              <p>
                We provide quick and reliable plumbing services throughout Pretoria and Centurion.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <h3 className="text-2xl font-bold mb-4">Qualified Experts</h3>
              <p>
                Our team consists of trusted and experienced Red Seal qualified plumbers.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <h3 className="text-2xl font-bold mb-4">Affordable Solutions</h3>
              <p>
                We strive to reduce long-term maintenance costs for homeowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 text-lg">
              Complete plumbing and maintenance solutions for homes and businesses.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition duration-300"
              >
                <div className="text-blue-900 text-2xl font-bold mb-3">✓</div>
                <h3 className="text-xl font-semibold">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Section */}
      <section className="py-16 px-6 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Areas We Service</h2>

          <p className="text-lg text-gray-200 mb-8">
            We operate in Pretoria and Centurion, servicing residential and commercial properties.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {areas.map((area, index) => (
              <span
                key={index}
                className="bg-white text-blue-900 px-5 py-3 rounded-full font-semibold shadow-md"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Testimonials</h2>
          <p className="text-gray-600 text-lg mb-12">
            With over 40 years of happy clients, we strive to make plumbing an enjoyable experience.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <p className="italic mb-4">
                “Quick and reliable service! Highly recommend their team.”
              </p>
              <h4 className="font-bold">Happy Client</h4>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <p className="italic mb-4">
                “Professional plumbers who solved our issue fast and efficiently.”
              </p>
              <h4 className="font-bold">Homeowner</h4>
            </div>

            <div className="bg-gray-100 p-8 rounded-3xl shadow-md">
              <p className="italic mb-4">
                “Excellent workmanship and trustworthy staff.”
              </p>
              <h4 className="font-bold">Business Owner</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-yellow-400">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Need a Reliable Plumber?
          </h2>

          <p className="text-xl mb-8">
            Contact our trusted plumbing specialists today for a fast and professional quote.
          </p>

          <a
            href="tel:0743133000"
            className="inline-block bg-blue-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-800 transition shadow-lg"
          >
            Call 074 313 3000
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold">Pretoria Plumbing Services</h3>
            <p className="text-gray-400">
              Trusted Plumbing & Maintenance Specialists
            </p>
          </div>

          <div className="text-center md:text-right">
            <p>📞 074 313 3000</p>
            <p>📍 Pretoria & Centurion</p>
            <p>Available All Year Round</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
