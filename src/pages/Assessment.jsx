import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const assessments = [
  {
    title: 'Communication Skills',
    desc: 'Evaluate fluency, clarity, and intercultural communication skills through structured interviews and roleplays.',
  },
  {
    title: 'Technical Expertise',
    desc: 'Domain-specific practical assessments aligned with international standards for IT, Engineering, Healthcare, and more.',
  },
  {
    title: 'Cultural Adaptability',
    desc: 'Analyze behavioral fit and workplace readiness across global teams with simulated environments.',
  },
  {
    title: 'Problem‑Solving',
    desc: 'Scenarios and logic-driven challenges to test critical thinking and business agility under pressure.',
  },
  {
    title: 'Language Proficiency',
    desc: 'Multilingual testing to ensure reading, writing, and speaking fluency meets global workplace needs.',
  },
  {
    title: 'Compliance Awareness',
    desc: 'Ensure candidates understand ethical, legal, and regulatory expectations of working abroad.',
  },
  {
    title: 'Team Collaboration',
    desc: 'Assess collaborative behavior and emotional intelligence for remote and cross-border teams.',
  },
  {
    title: 'Resilience & Initiative',
    desc: 'Personality tests and situational judgment analysis to measure adaptability, leadership, and ownership.',
  },
  {
    title: 'Ethical Standards',
    desc: 'Evaluate integrity and professional conduct through real-world decision-making scenarios.',
  },
];

const Assessment = () => {
  useEffect(() => {
    AOS.init({ duration: 400, once: true });
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';
  }, []);

  return (
    <section className="w-full px-4 py-20 bg-white text-gray-800">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div data-aos="fade-down" className="text-center mb-16 px-4">
          <h1 className="text-2xl lg:text-4xl font-bold text-blue-700 mb-3">
            Global Workforce Assessment Services
          </h1>
          <p className="text-sm lg:text-lg text-gray-700 max-w-3xl mx-auto">
            Our structured, internationally validated assessments identify high-caliber professionals ready to excel across borders.
          </p>
          <p className="text-xs lg:text-base text-gray-600 mt-3 max-w-2xl mx-auto">
            We tailor each test to industry, role, and region—ensuring compliant, skill-ready, and culture-fit candidates for overseas placements.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {assessments.map((item, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-gray-50 rounded-lg p-4 shadow hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <h3 className="text-lg lg:text-2xl font-semibold text-blue-600 mb-2">{item.title}</h3>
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

        {/* How It Works */}
        <div data-aos="fade-up" className="mt-20 text-center px-4">
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-6">How Our Assessment Process Works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left mt-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">1. Role-Based Mapping</h4>
              <p className="text-sm lg:text-base text-gray-700">
                We analyze the job description, responsibilities, and regional compliance factors to define assessment goals.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">2. Candidate Testing</h4>
              <p className="text-sm lg:text-base text-gray-700">
                Candidates complete secure, timed, and structured assessments administered online or on-site.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold text-blue-600 mb-2">3. Results & Reporting</h4>
              <p className="text-sm lg:text-base text-gray-700">
                You receive detailed analytics, scoring, red flags, and recommendations to assist in your hiring decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div
          data-aos="fade-up"
          className="mt-24 bg-blue-50 rounded-xl p-10 text-center max-w-6xl mx-auto"
        >
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-6">Why Partner With Overseas?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">✅ Scientifically Validated</h4>
              <p className="text-sm text-gray-700">
                Built by industrial psychologists and compliance experts using international HR benchmarks.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🚀 Quick Turnaround</h4>
              <p className="text-sm text-gray-700">
                Results in 24–48 hours with candidate ranking, red flag detection, and success profiling.
              </p>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-blue-600">🌐 Multi-Language Support</h4>
              <p className="text-sm text-gray-700">
                Assessments available in English, Arabic, Hindi, Tagalog, French, and more.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          data-aos="fade-up"
          className="mt-20 text-center px-4 sm:px-0"
        >
          <h2 className="text-xl lg:text-3xl font-bold text-blue-700 mb-4">
            Ready to Assess Your Global Talent?
          </h2>
          <p className="text-sm lg:text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Let us help you identify, verify, and place the best-fit overseas candidates—compliantly and confidently.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition text-sm lg:text-base"
          >
            Talk to an Expert
          </a>
        </div>
      </div>
    </section>
  );
};

export default Assessment;
