import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const expertFeatures = [
  {
    title: "Personalized Payroll Consulting",
    desc: "Get expert advice tailored to your company's size, industry, and locations to optimize payroll efficiency.",
  },
  {
    title: "Global Compliance Guidance",
    desc: "Navigate complex international payroll laws with our up-to-date knowledge and proactive strategies.",
  },
  {
    title: "Risk Management",
    desc: "Identify, assess, and mitigate payroll-related risks to prevent penalties and financial loss.",
  },
  {
    title: "Technology Integration",
    desc: "Leverage cutting-edge payroll software and automation tools that fit your business needs.",
  },
  {
    title: "Training & Workshops",
    desc: "Empower your HR and finance teams with in-depth training sessions on payroll best practices.",
  },
  {
    title: "Audit Support",
    desc: "Expert assistance during payroll audits to ensure transparency and compliance with authorities.",
  },
];

const PayrollExpertPage = () => {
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
            Payroll Expert Consulting
          </h1>
          <p className="text-sm lg:text-lg text-gray-700 max-w-3xl mx-auto">
            Our payroll experts bring decades of experience helping businesses worldwide stay compliant, efficient, and employee-friendly.
          </p>
          <p className="text-xs lg:text-base text-gray-600 mt-3 max-w-2xl mx-auto">
            From startups to multinational corporations, we tailor solutions to fit your unique payroll challenges.
          </p>
        </div>

        {/* Expert Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {expertFeatures.map((item, idx) => (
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
                Contact Expert
              </button>
            </div>
          ))}
        </div>

        {/* Why Choose Our Experts */}
        <div
          data-aos="fade-up"
          className="mt-24 bg-blue-50 rounded-xl p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-6">
            Why Choose Our Payroll Experts?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🧠 Deep Expertise</h4>
              <p className="text-sm text-gray-700">
                Certified professionals with extensive international payroll knowledge.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🤝 Customized Solutions</h4>
              <p className="text-sm text-gray-700">
                Tailored advice and strategies aligned with your business goals.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🚀 Proactive Support</h4>
              <p className="text-sm text-gray-700">
                We anticipate challenges and help you stay ahead with compliance and efficiency.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="mt-20 text-center px-4 sm:px-0">
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-4">
            Ready to Work With Payroll Experts?
          </h2>
          <p className="text-sm lg:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Contact us today to schedule a consultation and streamline your payroll operations.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition text-sm lg:text-base"
          >
            Schedule Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default PayrollExpertPage;
