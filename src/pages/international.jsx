import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const benefits = [
  "Access global talent pools",
  "Ensure diversity & inclusion",
  "Fast-track workforce scalability",
  "Mitigate hiring risks with thorough screening",
];

const steps = [
  "Job Analysis & Global Strategy",
  "Candidate Sourcing",
  "Pre-screening & Interviews",
  "Visa & Relocation Support",
  "Onboarding & Continuous Follow-up",
];

const testimonials = [
  { quote: "Their global recruitment helped us scale fast and smart.", author: "– HR Lead, TechCo" },
  { quote: "Efficient, compliant, and high-quality hires every time.", author: "– Operations Head, BuildCorp" },
];

const InternationalRecruitment = () => {
  useEffect(() => {
    AOS.init({ duration: 400, once: true });
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="bg-white text-gray-800 px-4 sm:px-6 lg:px-16 pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">

        {/* Hero */}
        <div data-aos="fade-up" className="bg-gray-100 rounded-lg p-8 sm:p-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-3 sm:mb-4">
            International Recruitment Solutions
          </h1>
          <p className="text-sm sm:text-lg text-gray-700 max-w-2xl mx-auto">
            Seamlessly connect your team with top-tier international talent—efficient, scalable, and reliable.
          </p>
        </div>

        {/* Why International Recruitment */}
        <div data-aos="fade-right" className="text-center px-4">
          <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700 mb-3 sm:mb-4">Why Go International?</h2>
          <p className="max-w-2xl mx-auto text-gray-700 text-sm sm:text-base">
            Expanding your talent search beyond borders not only widens the pool of skills but also boosts innovation,
            presence, and resilience. Let us guide you through this strategic shift.
          </p>
        </div>

        {/* Benefits Grid */}
        <div data-aos="fade-up" className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="bg-blue-50 p-4 sm:p-6 rounded-lg shadow text-center">
              <h3 className="text-base sm:text-xl font-semibold text-blue-700">{b}</h3>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div data-aos="fade-up" className="space-y-6 sm:space-y-8 px-2 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700 text-center mb-4">Our Process</h2>
          <ol className="space-y-4 sm:space-y-6 max-w-3xl mx-auto">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0">
                  <div className="h-7 w-7 sm:h-8 sm:w-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm sm:text-base font-semibold">
                    {i + 1}
                  </div>
                </div>
                <p className="text-gray-700 text-sm sm:text-base">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Testimonials */}
        <div data-aos="zoom-in" className="bg-gray-100 rounded-lg p-8 sm:p-12 space-y-6 sm:space-y-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700">Trusted By</h2>
          <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="text-gray-700 italic text-sm sm:text-base">
                “{t.quote}”
                <footer className="mt-1 font-semibold text-blue-700">{t.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="text-center space-y-3 sm:space-y-4 px-4 sm:px-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-700">Ready to Go Global?</h2>
          <p className="text-sm sm:text-lg text-gray-700 max-w-xl mx-auto">
            Let us make your overseas hiring strategy seamless, strategic, and successful.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 sm:py-3 px-6 sm:px-8 rounded-md transition text-sm sm:text-base"
          >
            Contact Us Today
          </a>
        </div>

      </div>
    </section>
  );
};

export default InternationalRecruitment;
