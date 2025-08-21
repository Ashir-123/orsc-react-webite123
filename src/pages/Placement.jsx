import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const supportFeatures = [
  {
    title: "Ongoing Communication",
    desc: "We maintain regular contact with both employers and placed candidates to ensure continued satisfaction and alignment.",
  },
  {
    title: "Performance Tracking",
    desc: "Monitor and evaluate new hires' performance with customizable check-ins and feedback cycles.",
  },
  {
    title: "Conflict Resolution",
    desc: "Mediated discussions and professional guidance to resolve misunderstandings or role misalignment before they escalate.",
  },
  {
    title: "Cultural Integration",
    desc: "Support for expatriate workers with cultural adaptation tips, local norms, and workplace etiquette coaching.",
  },
  {
    title: "Repatriation Assistance",
    desc: "For contract employees, we provide end-of-assignment support including travel, documentation, and reintegration planning.",
  },
  {
    title: "Feedback Collection & Reporting",
    desc: "Gather actionable insights through structured feedback to help refine recruitment, onboarding, and placement strategies.",
  },
];

const PostPlacementSupportPage = () => {
  useEffect(() => {
    AOS.init({ duration: 400, once: true });
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="w-full px-4 py-16 bg-white text-gray-800">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div data-aos="fade-down" className="text-center mb-12 px-2 sm:px-4 lg:px-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-3 leading-snug">
            Post-Placement Support
          </h1>
          <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-normal">
            Placement doesn’t end with hiring — it continues with care, monitoring, and long-term support. We ensure every placement is a lasting success.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-2xl mx-auto leading-normal">
            With structured follow-ups, cultural integration support, and feedback systems, we strengthen your workforce retention and performance.
          </p>
        </div>

        {/* Features Grid: 2 boxes per row always */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8">
          {supportFeatures.map((item, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-gray-50 rounded-lg p-5 sm:p-6 shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                {item.desc}
              </p>
              <button
                data-aos="flip-left"
                data-aos-delay={(idx + 1) * 100}
                className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded text-xs sm:text-sm transition"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Why Choose Our Support */}
        <div
          data-aos="fade-up"
          className="mt-16 bg-blue-50 rounded-xl p-6 sm:p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-5">
            Why Invest in Post-Placement Support?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 text-left px-4 sm:px-0">
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">🔁 Reduced Turnover</h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Employees feel supported and engaged, resulting in higher retention rates.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">📊 Data-Driven Results</h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Insightful reporting helps you measure ROI and improve hiring strategies.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">🤝 Stronger Employer Branding</h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                A supportive hiring process enhances your reputation and appeal to top talent.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="mt-12 text-center px-4 sm:px-0">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-3 leading-snug">
            Ready to Strengthen Your Hires?
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-5 max-w-2xl mx-auto leading-normal">
            Connect with us to implement post-placement programs that maximize employee retention and productivity.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition text-sm sm:text-base"
          >
            Start Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default PostPlacementSupportPage;
