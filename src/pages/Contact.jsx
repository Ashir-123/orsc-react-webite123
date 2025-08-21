import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function ContactPage() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const images = [
    "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
    "https://images.pexels.com/photos/3182822/pexels-photo-3182822.jpeg",
    "https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg",
    "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
    "https://images.pexels.com/photos/3846269/pexels-photo-3846269.jpeg",
    "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen overflow-x-hidden">
      {/* Spacer to offset fixed navbar */}
      <div className="h-16 md:h-20"></div>

      {/* Hero Section */}
      <div
        className="max-w-6xl mx-auto px-4 py-10 md:py-14 text-center"
        data-aos="fade-down"
      >
        <h1 className="text-2xl sm:text-4xl font-bold mb-3 md:mb-4 text-blue-600">
          Get in Touch with Overseas Recruitment Agency
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto">
          We're here to answer your questions, offer guidance, and support your
          journey abroad. Use the form or find our details below.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row max-w-6xl mx-auto px-4 py-6 md:py-10 gap-6 md:gap-10">
        {/* Left: Slideshow */}
        <div
          className="w-full md:w-1/2 rounded-lg shadow-xl overflow-hidden"
          data-aos="fade-right"
        >
          <img
            src={images[currentImageIndex]}
            alt="Office Slide"
            className="w-full h-[180px] sm:h-[300px] md:h-[450px] object-cover rounded-lg transition-all duration-1000"
          />
        </div>

        {/* Right: Contact Form */}
        <div
          className="w-full md:w-1/2 bg-white p-6 sm:p-8 rounded-lg shadow-2xl"
          data-aos="fade-left"
        >
          <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-blue-600">
            Get in Touch
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-5 sm:mb-6">
            Fill in your details and our representative will get back to you
            shortly.
          </p>

          <form className="space-y-4 sm:space-y-5">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-full border px-3 py-2 sm:px-4 sm:py-2.5 rounded focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full border px-3 py-2 sm:px-4 sm:py-2.5 rounded focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border px-3 py-2 sm:px-4 sm:py-2.5 rounded focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border px-3 py-2 sm:px-4 sm:py-2.5 rounded focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
            <textarea
              rows="4"
              placeholder="Message"
              className="w-full border px-3 py-2 sm:px-4 sm:py-2.5 rounded focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded font-semibold hover:bg-blue-700 transition duration-300 text-sm sm:text-base"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Company Info */}
      <div
        className="max-w-6xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center"
        data-aos="fade-up"
      >
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-blue-600 mb-1 sm:mb-2">
            Head Office
          </h3>
          <p className="text-xs sm:text-sm">Office #123, Blue Area, Islamabad, Pakistan</p>
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-blue-600 mb-1 sm:mb-2">
            Contact Info
          </h3>
          <p className="text-xs sm:text-sm">Email: contact@overseasagency.com</p>
          <p className="text-xs sm:text-sm">Phone: +92 123 4567890</p>
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-blue-600 mb-1 sm:mb-2">
            Office Hours
          </h3>
          <p className="text-xs sm:text-sm">Mon – Fri: 9 AM – 6 PM</p>
          <p className="text-xs sm:text-sm">Saturday: 10 AM – 2 PM</p>
        </div>
      </div>

      {/* Google Map */}
      <div className="max-w-6xl mx-auto px-4 pb-10 sm:pb-16" data-aos="zoom-in">
        <div className="w-full h-40 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-xl">
          <iframe
            title="Office Location"
            src="https://maps.google.com/maps?q=Blue%20Area%20Islamabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-none"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
