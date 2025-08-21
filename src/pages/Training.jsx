import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const trainingServices = [
  {
    title: 'Pre-Departure Orientation',
    desc: 'Train candidates on travel preparation, cultural expectations, and legal compliance before they leave their home country.',
  },
  {
    title: 'Soft Skills Development',
    desc: 'Enhance communication, teamwork, leadership, and adaptability for effective integration into new environments.',
  },
  {
    title: 'Job-Specific Training',
    desc: 'Deliver technical or procedural training tailored to your role or industry before arrival or on-site.',
  },
  {
    title: 'Health & Safety Training',
    desc: 'Ensure international workers understand and follow your region’s safety regulations and workplace standards.',
  },
  {
    title: 'Compliance & Ethics',
    desc: 'Educate workers about the code of conduct, employment rights, anti-harassment, and global workplace behavior.',
  },
  {
    title: 'Language Upskilling',
    desc: 'Offer customized language modules to boost workplace fluency in English, Arabic, French, and more.',
  },
];

const TrainingPage = () => {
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
            Onboarding & Training Solutions
          </h1>
          <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-normal">
            Prepare your global workforce for success from day one—with customized training, compliance orientation, and culture-fit programs.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-2xl mx-auto leading-normal">
            We provide pre-deployment, on-site, and online training tailored to each destination and job profile to ensure readiness, productivity, and retention.
          </p>
        </div>

        {/* Training Grid - 2 columns fixed */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8">
          {trainingServices.map((item, idx) => (
            <div
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="bg-gray-50 rounded-lg p-5 sm:p-6 shadow-md hover:shadow-lg transition-transform transform hover:-translate-y-1"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2 leading-snug">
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
            How Our Training Process Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-left mt-4">
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg leading-snug">
                1. Needs Assessment
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                We identify training gaps and align your role requirements with our training modules and delivery formats.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg leading-snug">
                2. Custom Training Delivery
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                We deliver training in-person or online in native languages, using multimedia, simulation, and live support.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h4 className="font-semibold text-blue-600 mb-1 sm:mb-2 text-base sm:text-lg leading-snug">
                3. Certification & Feedback
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                Participants receive completion certificates and are evaluated through quizzes, surveys, and skill validation.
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
            Why Train with Overseas?
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 text-left px-4 sm:px-0">
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg leading-snug">
                📚 Industry-Specific Modules
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Training tailored for healthcare, construction, hospitality, and more.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg leading-snug">
                🌐 Multilingual Delivery
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                We deliver training in multiple languages for better comprehension and engagement.
              </p>
            </div>
            <div className="p-2 sm:p-3">
              <h4 className="font-semibold text-blue-600 text-base sm:text-lg leading-snug">
                🧠 Retention-Focused
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-snug">
                Candidates trained through our programs have a 30% higher retention rate in overseas roles.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-12 text-center px-4 sm:px-0">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-3 leading-snug">
            Want to Upskill Your Global Workforce?
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-5 max-w-2xl mx-auto leading-normal">
            Partner with us to ensure your overseas candidates are confident, competent, and fully compliant—before day one.
          </p>
          <a
            href="/contact-training"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition text-sm sm:text-base"
          >
            Talk to a Training Consultant
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrainingPage;
