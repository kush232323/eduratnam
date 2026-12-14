
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamental concepts of digital marketing, its evolution, key terminology, and the strategies that drive success in the online world.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page and off-page optimization, and SEO techniques to improve website visibility and attract organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content creation, community management, and advertising strategies to build brand awareness and audience engagement.",
  },
  {
    title: "Email Marketing",
    description:
      "Learn to create effective email campaigns, improve conversions, and build meaningful relationships with subscribers.",
  },
  {
    title: "Content Marketing",
    description:
      "Understand content planning, creation, and distribution strategies to attract, engage, and retain your target audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising through platforms such as Google Ads and social media, including campaign setup, bidding, and performance optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to measure campaign performance, interpret marketing data, and use analytics insights to improve digital marketing strategies.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Understand mobile-focused marketing strategies and learn to create mobile-friendly content for reaching audiences effectively.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your knowledge through practical assignments and projects based on real-world digital marketing scenarios.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive learning activities, discussions, and Q&A sessions to strengthen your understanding of digital marketing.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Understand the course completion requirements and the certification available upon successful completion, subject to course terms.",
  },
];

const advantages = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum that combines theoretical knowledge with practical experience and covers current digital marketing trends, technologies, and industry practices.",
  },
  {
    title: "Expert Faculty with Real-World Experience",
    description:
      "Gain knowledge from experienced instructors who share practical insights, industry concepts, and guidance to help you understand digital marketing.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Build practical understanding through assignments and projects based on real-world scenarios. These activities can also help you develop work samples for your portfolio.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Learn through interactive sessions, discussions, and Q&A activities that encourage collaboration and knowledge sharing.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and assistance with course topics, assignments, and project-related questions, subject to available support arrangements.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Explore career guidance and placement assistance opportunities that may help you connect with potential employers and understand available career paths.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Study online and organize your learning schedule according to your availability, with access to course resources as provided under the course plan.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Continue developing your knowledge through available learning resources, networking opportunities, and alumni activities, subject to availability.",
  },
];

const aboutFeatures = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical industry knowledge and insights into the online learning environment.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, content marketing, email marketing, PPC advertising, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in interactive learning activities, discussions, and practical assignments through the online learning platform.",
  },
  {
    title: "Industry-Relevant Projects",
    description:
      "Apply your knowledge through practical projects designed around common digital marketing tasks and business scenarios.",
  },
  {
    title: "Placement Assistance",
    description:
      "Access available career guidance and placement assistance to help you explore opportunities in the digital marketing industry.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn from home and plan your studies around your schedule with the flexibility offered by online learning.",
  },
];

const SectionHeading = ({ label, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a36]">
      {label}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d49a36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d49a36]">
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#d49a36]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d49a36] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">
      {description}
    </p>
  </div>
);

const DigitalMarketingCourseOnlineMaharashtra = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2aa48] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Course Online in Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d49a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d49a36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At <strong className="text-[#173957]">Eduratnam</strong>, we
              understand that the digital landscape is constantly evolving.
              To thrive in today's competitive market, individuals need to
              develop the latest skills and knowledge. As a destination for
              digital marketing course online in Maharashtra, we offer
              comprehensive and industry-relevant learning designed to
              empower aspiring marketers and entrepreneurs.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online learning approach combines essential digital
              marketing concepts with practical activities, helping learners
              build knowledge and understand how marketing strategies are
              applied in real-world situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online course"
              className="relative z-10 h-[320px] w-full object-cover shadow-lg sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold uppercase tracking-[2px] text-white shadow-lg">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="About Us"
            title="Learn Digital Marketing with Eduratnam"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic world of digital marketing.
            Our learning approach brings together theoretical concepts and
            practical applications so students can understand marketing
            strategies and develop skills for real-world scenarios.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFeatures.map((feature, index) => (
              <InfoCard
                key={index}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Course Overview"
            title="Our Digital Marketing Course Online in Maharashtra"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to explore the world of digital marketing and
            develop skills for your career? At Eduratnam, our online digital
            marketing course covers a wide range of modules designed to
            introduce you to the important concepts, tools, and strategies
            used in the digital industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((module, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={module.title}
                description={module.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d49a36] bg-[#f6f8fb] p-6 md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Your Digital Marketing Knowledge
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From SEO and social media marketing to paid advertising and
              analytics, explore essential areas of digital marketing through
              structured learning and practical activities. Course
              certification is subject to successful completion and the
              applicable course requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Why Choose Eduratnam"
            title="What Sets Apart Eduratnam's Digital Marketing Course?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our focus goes beyond delivering course content.
            We aim to provide a learning experience that combines practical
            knowledge, expert guidance, flexibility, and career-oriented
            learning opportunities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {advantages.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
              The Eduratnam Experience
            </p>
            <h3 className="mb-4 text-2xl font-bold">
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Choose Eduratnam to explore digital marketing through
              structured online learning, practical assignments, and
              guidance. Develop your understanding of the digital world
              and take the next step towards your learning and career goals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
            Start Your Learning Journey
          </p>
          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step in Your Digital Marketing Journey!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d49a36]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore the digital marketing course online in Maharashtra
            with Eduratnam. Build practical knowledge, learn important
            marketing concepts, and prepare yourself for opportunities in
            the evolving digital landscape.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d49a36] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineMaharashtra;
