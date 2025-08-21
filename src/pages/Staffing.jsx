import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const staffingServices = [
  {
    title: 'Project-Based Staffing',
    desc: 'Deploy skilled professionals on short-term assignments to meet project timelines without long-term commitments.',
  },
  {
    title: 'Seasonal Workforce',
    desc: 'Scale your team up or down based on seasonal business demand with pre-vetted talent.',
  },
  {
    title: 'Emergency Coverage',
    desc: 'Get immediate coverage for sick leaves, sudden exits, or urgent business needs.',
  },
  {
    title: 'Remote Contractors',
    desc: 'Access global freelancers and contractors, fully managed and compliant with your region’s laws.',
  },
  {
    title: 'On-Site Temporary Teams',
    desc: 'We provide and manage temporary staff deployed at your local or overseas locations.',
  },
  {
    title: 'Payroll & Compliance Support',
    desc: 'We handle contracts, salaries, benefits, taxes, and local compliance on your behalf.',
  },
];

const ContractStaffingPage = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';
  }, []);

  return (
    <section className="w-full px-4 py-16 bg-white text-gray-800">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div data-aos="fade-down" className="text-center mb-12 px-2 sm:px-4 lg:px-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-3 leading-snug">
            Contract & Temporary Staffing Solutions
          </h1>
          <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-normal">
            Flexible hiring models to support your ever-changing workforce needs—on-demand, cost-efficient, and globally compliant.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-2xl mx-auto leading-normal">
            Whether you need one expert or a full team, we help you source, deploy, and manage contract talent across industries and borders.
          </p>
        </div>

        {/* Services Grid - 2 boxes per row always */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8">
          {staffingServices.map((item, idx) => (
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

        {/* How It Works */}
        <div data-aos="fade-up" className="mt-16 text-center px-2 sm:px-4">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-5 leading-snug">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left mt-4">
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg">
                1. Requirement Gathering
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                We consult with you to define your ideal talent profile, contract duration, location, and compliance needs.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg">
                2. Talent Deployment
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                Vetted professionals are matched and deployed quickly—either remote or on-site, local or international.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg">
                3. Ongoing Support
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                We handle payroll, HR compliance, performance feedback, and transition or renewal as needed.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div
          data-aos="fade-up"
          className="mt-16 bg-blue-50 rounded-xl p-6 sm:p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-5 leading-snug">
            Why Choose Overseas for Contract Staffing?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 text-left px-4 sm:px-0">
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">
                📄 End-to-End Contract Management
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                We take care of legal contracts, onboarding, insurance, and exit procedures.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">
                ⏱️ Quick Turnaround Time
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Most roles are filled in under 72 hours with our global talent pool.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg">
                🌍 Global Talent Reach
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Access professionals across 30+ countries through our active recruitment network.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-12 text-center px-4 sm:px-0">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-3 leading-snug">
            Let’s Build Your Temporary Workforce
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-5 max-w-2xl mx-auto leading-normal">
            From IT consultants to manufacturing crews, we supply the contract talent you need—fast, flexible, and compliant.
          </p>
          <a
            href="/contact-staffing"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition text-sm sm:text-base"
          >
            Request a Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContractStaffingPage;
