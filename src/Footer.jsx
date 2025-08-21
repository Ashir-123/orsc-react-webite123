const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-10">

        {/* Company Info */}
        <div>
          <h3 className="text-base sm:text-xl font-bold mb-4">Overseas Recruitment Agency</h3>
          <p className="text-xs sm:text-sm text-gray-200">
            We are a licensed recruitment agency dedicated to connecting talent with opportunity worldwide. Our mission is to empower individuals through global employment solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm sm:text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-xs sm:text-sm text-gray-200">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/services" className="hover:text-white">Services</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
            <li><a href="/jobs" className="hover:text-white">Jobs Abroad</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-sm sm:text-lg font-semibold mb-4">Our Services</h4>
          <ul className="space-y-2 text-xs sm:text-sm text-gray-200">
            <li>Manpower Recruitment</li>
            <li>Work Visa Assistance</li>
            <li>CV & Interview Preparation</li>
            <li>Gulf / Middle East Placements</li>
            <li>Skilled & Unskilled Labor Hiring</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-sm sm:text-lg font-semibold mb-4">Contact Us</h4>
          <ul className="text-xs sm:text-sm text-gray-200 space-y-2">
            <li>
              <span className="block font-medium text-white">Office Address:</span>
              Office #123, Blue Area, Islamabad, Pakistan
            </li>
            <li>
              <span className="block font-medium text-white">Email:</span>
              contact@overseasagency.com
            </li>
            <li>
              <span className="block font-medium text-white">Phone:</span>
              +92 123 4567890
            </li>
            <li>
              <span className="block font-medium text-white">Hours:</span>
              Mon – Fri: 9 AM – 6 PM
            </li>
          </ul>
        </div>
      </div>

      {/* Social Media & Copyright */}
      <div className="border-t border-blue-700 py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center text-center space-y-4">
          {/* Social Icons */}
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="hover:text-gray-100">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12...Z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-gray-100">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M22.46 6...Z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-gray-100">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c...Z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-white">
            © {new Date().getFullYear()} Overseas Recruitment Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
