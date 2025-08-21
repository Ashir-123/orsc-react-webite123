import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const housingServices = [
  {
    title: "Temporary & Long-Term Housing",
    desc: "We arrange furnished accommodations suited to your employees’ duration of stay — from serviced apartments to long-term rentals.",
  },
  {
    title: "Relocation Planning",
    desc: "Comprehensive pre-arrival planning including timelines, budgets, and destination briefings for a smooth transition.",
  },
  {
    title: "Airport Transfers & Local Transport",
    desc: "From pickup to commute, we manage transportation logistics for stress-free arrivals and local travel.",
  },
  {
    title: "Legal & Lease Support",
    desc: "Assistance with lease agreements, deposits, and understanding local housing laws.",
  },
  {
    title: "Neighborhood Orientation",
    desc: "Familiarization tours covering key amenities, schools, shops, medical care, and safety tips.",
  },
  {
    title: "24/7 Settling-in Assistance",
    desc: "Ongoing support post-move to resolve housing issues, utilities, or unexpected needs.",
  },
];

const HousingSupportPage = () => {
  useEffect(() => {
    AOS.init({ duration: 400, once: true });
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="w-full px-4 py-20 bg-white text-gray-800">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div data-aos="fade-down" className="text-center mb-16 px-4">
          <h1 className="text-2xl lg:text-4xl font-bold text-blue-700 mb-3">
            Relocation & Housing Support
          </h1>
          <p className="text-sm lg:text-lg text-gray-700 max-w-3xl mx-auto">
            Supporting your global workforce from arrival to accommodation. We simplify the relocation journey with professional housing and local assistance services.
          </p>
          <p className="text-xs lg:text-base text-gray-600 mt-3 max-w-2xl mx-auto">
            Whether it’s a single employee or an entire team, we ensure a comfortable, secure, and compliant transition to their new environment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {housingServices.map((item, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-gray-50 rounded-lg p-4 shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h3 className="text-lg lg:text-2xl font-semibold text-blue-600 mb-2">
                {item.title}
              </h3>
              <p className="text-xs lg:text-base text-gray-700">{item.desc}</p>
              <button
                data-aos="flip-left"
                data-aos-delay={(idx + 1) * 100}
                className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-3 rounded transition text-sm lg:text-base"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Why Choose Our Relocation Services */}
        <div
          data-aos="fade-up"
          className="mt-24 bg-blue-50 rounded-xl p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-6">
            Why Use Our Relocation Support?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🏠 Hassle-Free Housing</h4>
              <p className="text-sm text-gray-700">
                We handle everything from searching to signing, so employees can settle in faster.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🧳 Smooth Transition</h4>
              <p className="text-sm text-gray-700">
                Pre-arrival to post-move support ensures minimal downtime and better onboarding.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🌍 Global Reach</h4>
              <p className="text-sm text-gray-700">
                We offer local knowledge and partnerships in 25+ countries for consistent relocation experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="mt-20 text-center px-4 sm:px-0">
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-4">
            Ready to Relocate with Confidence?
          </h2>
          <p className="text-sm lg:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Talk to us today to plan and manage your workforce relocation with care and expertise.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition text-sm lg:text-base"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default HousingSupportPage;
