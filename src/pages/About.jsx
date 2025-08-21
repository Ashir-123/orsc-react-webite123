import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    AOS.init({
      duration: 500,
      delay: isMobile ? 30 : 30,
      once: true,
    });

    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="bg-white text-gray-800 pt-24 pb-12 px-4 sm:px-6 lg:px-16 overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-14">
          {/* Text */}
          <div data-aos="fade-right" className="w-full md:w-1/2">
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-3 sm:mb-5">
              About Overseas
            </h1>
            <p className="text-sm sm:text-base text-gray-700 mb-2 sm:mb-4">
              Overseas is a global leader in workforce mobility, talent acquisition, and human capital strategy. We help companies tap into top talent across borders, ensuring the best match in skills, values, and goals.
            </p>
            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6">
              With a footprint in 20+ countries, our services span recruitment, visa processing, onboarding, and long-term staffing solutions.
            </p>
            <a
              href="/learn"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-medium text-sm sm:text-base px-5 py-2.5 rounded transition"
            >
              Learn More
            </a>
          </div>

          {/* Image */}
          <div data-aos="fade-left" className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="w-[220px] sm:w-[280px] md:w-[320px] aspect-[4/3] rounded-lg overflow-hidden shadow-md bg-blue-50">
              <img
                src="data:image/jpeg;base64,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"
                alt="Team"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div
          data-aos="fade-up"
          className="mt-16 grid gap-5 grid-cols-1 xs:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto"
        >
          {[
            {
              title: "Our Mission",
              desc: "To bridge the gap between global talent and opportunity by enabling efficient overseas recruitment.",
            },
            {
              title: "Our Vision",
              desc: "To be the most trusted overseas recruitment agency delivering value-driven workforce solutions.",
            },
            {
              title: "Our Values",
              desc: "Integrity, transparency, quality, diversity, and people-first mindset in every engagement.",
            },
          ].map(({ title, desc }) => (
            <div
              key={title}
              className="bg-blue-50 p-4 sm:p-5 rounded-lg border-l-4 border-blue-700 shadow-sm"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-blue-700 mb-1">
                {title}
              </h3>
              <p className="text-sm sm:text-base text-gray-700">{desc}</p>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div data-aos="fade-up" className="mt-20 max-w-5xl mx-auto text-center px-3">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-3 sm:mb-5">
            Why Choose Overseas?
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-2">
            We specialize in connecting international employers with highly skilled professionals across multiple sectors. Our compliance-first approach and end-to-end support ensures minimal hassle for our clients.
          </p>
          <p className="text-sm sm:text-base text-gray-700">
            From job posting to candidate onboarding, we provide tailored services designed to scale with your needs.
          </p>
        </div>

        {/* Recruitment Steps */}
        <div
          data-aos="fade-up"
          className="mt-16 grid gap-5 grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto"
        >
          {[
            { step: "1. Job Requirement", desc: "We gather and validate your hiring needs." },
            { step: "2. Sourcing Talent", desc: "Our recruiters tap into a global candidate pool." },
            { step: "3. Screening & Selection", desc: "We evaluate, interview, and shortlist top matches." },
            { step: "4. Deployment", desc: "We handle visa, onboarding, and relocation support." },
          ].map(({ step, desc }) => (
            <div
              key={step}
              className="bg-white p-4 sm:p-5 rounded-lg border border-blue-200 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-sm sm:text-base font-semibold text-blue-700 mb-1">{step}</h3>
              <p className="text-sm text-gray-700">{desc}</p>
            </div>
          ))}
        </div>

        {/* Industries */}
        <div data-aos="fade-up" className="mt-20 max-w-6xl mx-auto px-3 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 mb-4">
            Industries We Serve
          </h2>
          <p className="text-sm sm:text-base text-gray-700">
            From healthcare to construction, engineering to hospitality, our team delivers industry-specific hiring solutions tailored to your goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
