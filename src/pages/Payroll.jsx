import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const payrollServices = [
  {
    title: "Global Payroll Processing",
    desc: "Accurate and timely payroll services across multiple countries ensuring compliance with local tax laws.",
  },
  {
    title: "Tax Filing & Reporting",
    desc: "Complete handling of payroll taxes, social security contributions, and statutory filings.",
  },
  {
    title: "Employee Benefits Management",
    desc: "Manage benefits, deductions, bonuses, and reimbursements seamlessly.",
  },
  {
    title: "Multi-Currency Payments",
    desc: "Smooth salary disbursement in local currencies with transparent exchange rates.",
  },
  {
    title: "Compliance Audits",
    desc: "Regular audits to ensure your payroll processes adhere to all international labor regulations.",
  },
  {
    title: "Custom Payroll Solutions",
    desc: "Tailored payroll systems integrated with your HR and accounting software for efficiency.",
  },
];

const PayrollPage = () => {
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
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            Payroll & Compliance Services
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Streamline your international payroll with confidence—accurate processing, tax compliance, and full employee benefits management.
          </p>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We handle the complexities of multi-country payroll, freeing you to focus on growing your business globally.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {payrollServices.map((item, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-gray-50 rounded-lg p-6 shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold text-blue-600 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-700">{item.desc}</p>
              <button
                data-aos="flip-left"
                data-aos-delay={(idx + 1) * 100}
                className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div data-aos="fade-up" className="mt-20 text-center px-4">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            How Our Payroll Process Works
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left mt-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">
                1. Data Collection & Verification
              </h4>
              <p className="text-gray-700">
                Gather employee work hours, benefits, deductions, and tax info securely.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">
                2. Payroll Calculation & Processing
              </h4>
              <p className="text-gray-700">
                Calculate salaries, taxes, and bonuses accurately per local regulations.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">
                3. Payment & Compliance Reporting
              </h4>
              <p className="text-gray-700">
                Execute payments and file necessary government reports on your behalf.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div
          data-aos="fade-up"
          className="mt-24 bg-blue-50 rounded-xl p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            Why Partner With Overseas Payroll Services?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🔒 Secure & Confidential</h4>
              <p className="text-sm text-gray-700">
                We protect your payroll data with industry-leading security measures.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">⚖️ Regulatory Expertise</h4>
              <p className="text-sm text-gray-700">
                Constantly updated on labor and tax laws to keep you compliant.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">💼 Dedicated Support</h4>
              <p className="text-sm text-gray-700">
                A personal payroll manager assigned to your account for smooth communication.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div data-aos="fade-up" className="mt-20 text-center px-4 sm:px-0">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            Ready to Simplify Your Payroll?
          </h2>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Let us take the complexity out of managing international payroll so you can focus on what matters most.
          </p>
          <a
            href="/expertpayroll"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition"
          >
            Contact Payroll Experts
          </a>
        </div>
      </div>
    </section>
  );
};

export default PayrollPage;
