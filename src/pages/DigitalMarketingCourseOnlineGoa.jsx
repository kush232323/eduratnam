
import React from "react";

const aboutFeatures = [
  {
    title: "Expert Faculty",
    description:
      "Learn with guidance from experienced instructors who bring practical knowledge and digital marketing insights into the online classroom.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, content marketing, email marketing, paid advertising, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage with online learning activities, discussions, practical assignments, and collaborative exercises that help connect theory with practice.",
  },
  {
    title: "Industry-Relevant Projects",
    description:
      "Develop practical understanding through assignments and project-based activities that simulate common digital marketing tasks and challenges.",
  },
  {
    title: "Career Assistance",
    description:
      "Get career guidance, resume-building support, and interview preparation assistance. Placement support depends on applicable course terms and available opportunities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Explore online learning options that help you study from your preferred location and manage your learning alongside personal or professional commitments.",
  },
];

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, online channels, and the strategies businesses use to reach their audiences.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and strategies that help improve website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and advertising strategies for building an effective online presence.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand email marketing fundamentals, subscriber management, campaign planning, engaging email content, and methods for measuring campaign performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn how to plan, create, and distribute useful content through blogs, articles, website pages, social media posts, and other digital formats.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, keyword targeting, ad creation, campaign structure, bidding strategies, budget planning, and performance optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website traffic, audience behavior, campaign metrics, and reporting methods to evaluate marketing performance and make informed decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly marketing, responsive content, mobile audience engagement, and strategies for reaching people through mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your learning through practical assignments involving keyword research, content planning, campaign ideas, social media activities, and performance analysis.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Strengthen your understanding through discussions, question-and-answer sessions, learning activities, and interaction with instructors and fellow learners.",
  },
];

const differentiators = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore a structured curriculum that combines foundational knowledge with practical learning activities. Course topics cover important digital marketing concepts and commonly used strategies.",
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Learn with guidance from experienced instructors who can explain digital marketing concepts, share industry insights, and help you understand practical challenges.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Develop your skills through project-based learning and practical exercises. Work on activities that help you understand campaign planning, content development, and marketing analysis.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in online discussions, learning activities, and question-and-answer sessions where available. Engage with instructors and fellow learners to exchange ideas.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and support to understand challenging topics, improve your assignments, and progress through the course according to your learning needs.",
  },
  {
    title: "Career Guidance and Assistance",
    description:
      "Prepare for professional opportunities with resume guidance, interview preparation, and career support. Placement assistance is subject to course terms and available opportunities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online from your preferred location and manage your study schedule according to the available course format and class timings.",
  },
  {
    title: "Continuous Learning",
    description:
      "Continue developing your knowledge by exploring relevant learning resources, updated digital marketing concepts, and additional learning opportunities where available.",
  },
];

const SectionHeading = ({ eyebrow, title, centered = false }) => (
  <div className={`mb-10 ${centered ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
        centered ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b35]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const DigitalMarketingCourseOnlineGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad51]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Goa
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d99b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. Our Digital Marketing Course Online in Goa
              is designed to help aspiring marketers, students, professionals,
              and entrepreneurs develop relevant knowledge and practical
              digital marketing skills.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Explore important topics such as Search Engine Optimization,
              social media marketing, content marketing, email marketing,
              paid advertising, and analytics through structured online
              learning.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learn from your preferred location, strengthen your practical
              understanding, and work toward your professional goals with
              Eduratnam.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Digital Learning with Eduratnam
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Education"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic field of digital marketing.
            Our learning approach combines foundational concepts with
            practical applications so that students can understand digital
            marketing strategies and explore how to use them in different
            real-world situations.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {aboutFeatures.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Your Digital Marketing Journey Starts Here!
            </h3>
            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-gray-200">
              Build your knowledge, explore practical learning opportunities,
              and develop skills that can help you navigate the competitive
              digital landscape.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block bg-[#d99b35] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Goa: Unlock Your Full Potential"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Our online digital marketing course covers a range of important
            subjects designed to help you understand the different aspects of
            online marketing. Explore the course modules and develop a strong
            foundation in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Digital Marketing Step by Step
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From understanding digital marketing fundamentals to exploring
              campaign strategies and analytics, our course structure helps
              you build knowledge progressively. Apply what you learn through
              practical assignments and guided activities.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Goa?"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on more than just delivering course
            content. Our learning experience combines relevant digital
            marketing topics, practical activities, instructor guidance, and
            flexible online learning to support your development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience the Eduratnam Learning Approach
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose a learning journey focused on knowledge, practical
              understanding, and continuous improvement. Develop your
              digital marketing skills with guidance and a structured
              approach that supports your learning goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-[850px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad51]">
            Start Learning Today
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Digital Future with an Online Course in Goa
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
          <p className="text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward digital excellence. Explore important
            marketing concepts, develop practical skills, and work toward
            your career or business goals with Eduratnam's online digital
            marketing course.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineGoa;
