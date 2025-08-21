import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const backgroundCheckServices = [
  {
    title: "Comprehensive Identity Verification",
    desc: "Confirm candidate identity with government-issued ID checks and biometric verification to ensure authenticity.",
  },
  {
    title: "Criminal Record Screening",
    desc: "Thorough checks across local and international databases to identify any criminal history.",
  },
  {
    title: "Employment & Education Verification",
    desc: "Validate previous employment history and educational qualifications to confirm candidate claims.",
  },
  {
    title: "Reference Checks",
    desc: "Contact previous employers and professional references to assess candidate reliability and performance.",
  },
  {
    title: "Credit History Reports",
    desc: "Detailed credit background checks to evaluate financial responsibility where applicable.",
  },
  {
    title: "Compliance & Legal Checks",
    desc: "Ensure all background checks meet regulatory requirements for data protection and privacy laws.",
  },
];

const BackgroundCheckPage = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="w-full px-4 py-20 bg-white text-gray-800">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div data-aos="fade-down" className="text-center mb-16 px-4">
          <h1 className="text-2xl lg:text-4xl font-bold text-blue-700 mb-3">
            Background Check Services
          </h1>
          <p className="text-sm lg:text-lg text-gray-700 max-w-3xl mx-auto">
            Protect your business by ensuring every hire is trustworthy. Our thorough background checks provide peace of mind with reliable candidate screening.
          </p>
          <p className="text-xs lg:text-base text-gray-600 mt-3 max-w-2xl mx-auto">
            We combine cutting-edge technology with expert analysis to deliver detailed and compliant background screening services worldwide.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {backgroundCheckServices.map((item, idx) => (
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

        {/* Why Background Checks Matter */}
        <div
          data-aos="fade-up"
          className="mt-24 bg-blue-50 rounded-xl p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-6">
            Why Background Checks Are Essential
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">✅ Reduce Hiring Risks</h4>
              <p className="text-sm text-gray-700">
                Prevent costly bad hires by verifying credentials and criminal history.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🔐 Protect Your Reputation</h4>
              <p className="text-sm text-gray-700">
                Maintain trust with clients and stakeholders by ensuring a reliable workforce.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">📜 Comply with Regulations</h4>
              <p className="text-sm text-gray-700">
                Meet legal hiring standards and avoid penalties with compliant screening processes.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="mt-20 text-center px-4 sm:px-0">
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-4">
            Ready to Screen Your Candidates Thoroughly?
          </h2>
          <p className="text-sm lg:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Contact us today to start comprehensive background checks and secure your hiring process.
          </p>
          <a
            href="/services"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition text-sm lg:text-base"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  );
};

export default BackgroundCheckPage;
