import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const posts = [
  {
    title: 'Top 5 Countries Hiring Overseas Workers in 2025',
    excerpt:
      'Explore the leading destinations for skilled professionals in 2025, from lucrative Middle East roles to booming EU sectors.',
    category: 'Destinations',
    date: '2025-08-10',
    content: `The job market in 2025 is seeing a huge demand in countries like the UAE, Germany, Canada, and Australia...`,
  },
  {
    title: 'How to Prepare Your Documents for International Recruitment',
    excerpt:
      'A complete checklist of essential documents, medical requirements, and application tips for overseas employment.',
    category: 'Guides',
    date: '2025-07-25',
    content: `Before applying overseas, make sure your passport is valid...`,
  },
  {
    title: 'Interview Tips for Global Employers',
    excerpt:
      'Learn how to confidently face virtual interviews with international companies—from language to presentation tips.',
    category: 'Career Tips',
    date: '2025-07-10',
    content: `Virtual interviews can be tricky. Ensure your internet connection is stable...`,
  },
  {
    title: 'Understanding Visa Processing Times (UAE, Saudi, Europe)',
    excerpt:
      'Insight into the typical timelines and procedures for visa approval across key destination countries.',
    category: 'Visa Info',
    date: '2025-06-25',
    content: `Visa processing varies: UAE often processes within 7-10 days...`,
  },
];

const rotatingHeadlines = [
  'Explore Overseas Job Markets in 2025',
  'Expert Tips for International Recruitment',
  'Your Gateway to Global Careers',
  'Stay Ahead with Visa & Interview Insights',
];

const RotatingHeadline = ({ headlines, interval = 3500 }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % headlines.length);
    }, interval);
    return () => clearInterval(timer);
  }, [headlines.length, interval]);

  return (
    <h1
      key={index}
      className="text-lg sm:text-3xl md:text-5xl font-extrabold mb-4 text-white text-center transition-opacity duration-1000 ease-in-out"
      style={{ animation: 'fadeInOut 3s ease-in-out infinite' }}
    >
      {headlines[index]}
      <style>{`
        @keyframes fadeInOut {
          0%, 100% {opacity: 0;}
          10%, 90% {opacity: 1;}
        }
      `}</style>
    </h1>
  );
};

const BlogPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 600, once: true });
  }, []);

  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-600 py-24 px-6 text-center relative overflow-hidden">
        <RotatingHeadline headlines={rotatingHeadlines} />
        <p className="text-xs sm:text-lg md:text-xl max-w-2xl mx-auto text-white/90">
          Stay updated with expert insights on overseas job markets, recruitment
          processes, and tips for success abroad.
        </p>
      </section>

      {/* Content Area */}
      <div className="container mx-auto px-6 py-16 flex flex-col lg:flex-row gap-12 flex-grow">
        {/* Blog Posts */}
        <main className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {posts.map((post, i) => (
            <article
              key={i}
              className="bg-gray-100 rounded-lg p-4 sm:p-6 shadow hover:shadow-xl transition-shadow duration-300 flex flex-col"
              data-aos="fade-up"
              data-aos-delay={i * 120}
            >
              <header>
                <h2 className="text-base sm:text-xl md:text-2xl font-semibold mb-2 cursor-pointer hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
                <div className="flex justify-between items-center text-xs sm:text-sm text-gray-600 mb-3">
                  <span className="uppercase font-semibold bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString()}
                  </time>
                </div>
              </header>

              <p className="text-xs sm:text-base text-gray-700 mb-4">{post.excerpt}</p>

              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="text-blue-600 font-semibold hover:underline text-xs sm:text-base mt-auto"
                aria-expanded={openIndex === i}
              >
                {openIndex === i ? 'Show Less' : 'Read More'}
              </button>

              {openIndex === i && (
                <div
                  className="mt-4 p-4 bg-white rounded-lg shadow-inner border border-gray-200 text-gray-800 text-xs sm:text-base"
                  style={{ animation: 'slideDown 0.4s ease forwards' }}
                >
                  <p>{post.content}</p>
                </div>
              )}

              <style>{`
                @keyframes slideDown {
                  0% { transform: translateY(-15px); opacity: 0; }
                  100% { transform: translateY(0); opacity: 1; }
                }
              `}</style>
            </article>
          ))}
        </main>

        {/* Sidebar */}
        <aside className="lg:w-1/3 flex flex-col gap-10">
          <div className="bg-blue-50 rounded-lg p-5 shadow-md" data-aos="fade-left">
            <h3 className="text-base sm:text-2xl font-bold mb-5 border-b border-blue-300 pb-2">
              Categories
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {categories.map((cat, idx) => (
                <li
                  key={idx}
                  className="text-blue-800 cursor-pointer hover:underline"
                  tabIndex={0}
                  role="button"
                  onClick={() => alert(`Filter by category: ${cat}`)}
                >
                  <a href="/services">{cat}</a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="bg-blue-50 rounded-lg p-5 shadow-md"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <h3 className="text-base sm:text-2xl font-bold mb-5 border-b border-blue-300 pb-2">
              Recent Posts
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              {posts.slice(0, 3).map((post, idx) => (
                <li
                  key={idx}
                  className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors"
                  tabIndex={0}
                  onClick={() => alert(`Open post: ${post.title}`)}
                >
                  <span className="font-semibold">{post.title}</span>
                  <br />
                  <time className="text-gray-500" dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString()}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogPage;
