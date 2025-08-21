import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const RecruitmentPage = () => {
  useEffect(() => {
    AOS.init({ duration: 200, once: true });
  }, []);

  return (
    <div className="font-sans text-gray-800 bg-white overflow-x-hidden">

      {/* Hero */}
      <section className="bg-blue-800 text-white text-center pt-24 pb-16 px-4 sm:px-6" data-aos="fade-down">
        <h1 className="text-2xl sm:text-5xl font-bold leading-tight">
          Global Overseas Recruitment
        </h1>
        <p className="mt-2 sm:mt-4 text-sm sm:text-xl max-w-3xl mx-auto">
          We connect skilled professionals with world-class job opportunities across industries and continents.
        </p>
      </section>

      {/* Video Section */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 bg-white text-center" data-aos="fade-up">
        <h2 className="text-xl sm:text-3xl font-bold mb-4 sm:mb-6 text-blue-600">
          How Our Process Works
        </h2>
        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg">
          <div className="aspect-[4/3] sm:aspect-video">
            <iframe
              src="https://www.youtube.com/embed/ViQzRYc186A?si=CrofJpaxEq8E55m-"
              title="Recruitment Process"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Candidate Requirements */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-100" id="requirements">
        <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-10" data-aos="fade-up" text-blue-600>
          Candidate Requirements
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { title: 'Minimum Age', desc: 'Candidates must be 21 years or older, as per international labor law.' },
            { title: 'Valid Documents', desc: 'Original passport, educational certificates, and medical fitness reports.' },
            { title: 'Experience', desc: 'At least 2 years of relevant work experience is preferred.' },
            { title: 'Language', desc: 'English proficiency (written and spoken) is mandatory for most roles.' }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-3 sm:p-6 rounded-lg shadow-md border-l-4 border-blue-600 text-xs sm:text-base"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <h3 className="text-base sm:text-xl font-semibold mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recruitment Process */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white" data-aos="fade-up">
        <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 text-blue-600">
          Step-by-Step Recruitment Process
        </h2>
        <ol className="space-y-3 sm:space-y-6 max-w-2xl mx-auto list-decimal list-inside text-sm sm:text-lg">
          <li>Submit your application and required documents via our portal or office.</li>
          <li>Get shortlisted and attend preliminary interviews with our recruiters.</li>
          <li>Final selection interviews with international employers.</li>
          <li>Receive visa assistance, medical testing, and travel preparation.</li>
          <li>Deployment to your destination country with post-arrival orientation.</li>
        </ol>
      </section>

      {/* Industries We Serve */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-100" data-aos="fade-up">
        <h2 className="text-xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 text-blue-600">
          Industries We Serve
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center text-xs sm:text-base">
          {[
            "Construction & Engineering",
            "Healthcare & Nursing",
            "Hospitality & Tourism",
            "Logistics & Transportation",
            "Oil & Gas",
            "IT & Software",
            "Manufacturing",
            "Security Services"
          ].map((industry, i) => (
            <div
              key={i}
              className="bg-white p-3 sm:p-5 rounded shadow hover:shadow-lg transition"
              data-aos="zoom-in"
              data-aos-delay={i * 50}
            >
              <p className="font-semibold">{industry}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-800 text-white py-12 sm:py-16 text-center px-4 sm:px-6" data-aos="zoom-in">
        <h2 className="text-xl sm:text-3xl font-bold mb-3 sm:mb-4">Start Your Global Career Today</h2>
        <p className="mb-5 sm:mb-6 text-xs sm:text-base">
          Apply now and let our team guide you toward overseas job success.
        </p>
        <button className="bg-white text-blue-800 font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded hover:bg-gray-100 transition text-xs sm:text-base">
          <a href="/contact">Apply Now</a>
        </button>
      </section>
    </div>
  );
};

export default RecruitmentPage;
