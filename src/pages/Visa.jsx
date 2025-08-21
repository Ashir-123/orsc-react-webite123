import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const steps = [
  "Job Offer & Employer Sponsorship",
  "Document Verification & Preparation",
  "Application Submission to Embassy",
  "Medical Exam & Biometrics",
  "Visa Approval & Fee Clearance",
  "Pre-Departure Orientation",
  "Travel & Onboarding Support",
];

const documents = [
  "Valid Passport (6 months minimum)",
  "Signed Employment Contract",
  "Educational & Professional Certificates",
  "Medical Clearance & COVID-19 Tests",
  "Visa Application Forms & Photos",
  "Proof of Accommodation & Travel",
];

const faqs = [
  {
    question: "How long does visa processing usually take?",
    answer:
      "Processing times vary by country. It typically ranges from 5–30 business days depending on documentation and embassy timelines.",
  },
  {
    question: "What happens if my visa is delayed?",
    answer:
      "We proactively follow up with embassies and provide regular updates. In rare cases, pre-departure dates may shift accordingly.",
  },
];

const VisaProcessing = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);

  return (
    <section className="bg-white text-gray-800 pt-24 pb-20 px-4 sm:px-6 lg:px-16 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero */}
        <div data-aos="fade-down" className="text-center">
          <h1 className="text-2xl sm:text-4xl font-bold text-blue-700 mb-4">
            Visa Processing – Step by Step
          </h1>
          <p className="text-sm sm:text-lg text-gray-700 max-w-2xl mx-auto">
            Navigate the visa process smoothly with our expert guidance—from application to
            departure. We handle every detail so you can focus on your international career.
          </p>
        </div>

        {/* Visual Flowchart */}
        <div data-aos="fade-up" className="w-full flex justify-center">
          <img
            src="data:image/jpeg;base64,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" 
            alt="Visa processing flowchart illustration" 
            className="max-w-full h-auto"
          />
        </div>

        {/* Process Steps */}
        <div data-aos="fade-up" className="space-y-6">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Process Steps</h2>
          <ol className="list-decimal list-inside space-y-2">
            {steps.map((step, idx) => (
              <li key={idx} className="text-gray-700">{step}</li>
            ))}
          </ol>
        </div>

        {/* Documents */}
        <div data-aos="fade-up" className="space-y-6">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Required Documents</h2>
          <ul className="list-disc list-inside space-y-2">
            {documents.map((doc, idx) => (
              <li key={idx} className="text-gray-700">{doc}</li>
            ))}
          </ul>
        </div>

        {/* FAQs */}
        <div data-aos="fade-up" className="space-y-6">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Frequently Asked Questions</h2>
          {faqs.map(({ question, answer }, idx) => (
            <div key={idx} className="mb-4">
              <h3 className="font-semibold text-gray-900">{question}</h3>
              <p className="text-gray-700">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisaProcessing;
