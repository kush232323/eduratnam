
import React from "react";

const aboutFeatures = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry knowledge, insights, and guidance to the virtual classroom.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, content marketing, email marketing, paid advertising, analytics, and other important digital marketing concepts.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in interactive online sessions, discussions, and collaborative activities designed to make learning engaging and effective.",
  },
  {
    title: "Industry-Relevant Projects",
    description:
      "Apply your knowledge through practical assignments and projects based on real-world digital marketing scenarios.",
  },
  {
    title: "Placement Assistance",
    description:
      "Access career guidance, interview preparation, and placement assistance to help you explore opportunities in digital marketing.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online with flexible study options and access available learning resources from the comfort of your home.",
  },
];

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, marketing channels, and strategies used in online business promotion.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, and methods for improving website visibility in search engines.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and social media advertising fundamentals.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand email campaign planning, audience segmentation, email content creation, subscriber management, and campaign performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop an understanding of content strategy, blog writing, content creation, storytelling, and content distribution across digital channels.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, Google Ads, campaign structure, keyword targeting, ad creation, and budget management.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, important performance indicators, traffic analysis, and data-driven marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly marketing strategies, mobile audience behavior, responsive content, and ways to reach users on mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Strengthen your understanding through hands-on assignments and projects that simulate practical digital marketing activities.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in online discussions, interactive sessions, and Q&A activities to clarify concepts and learn collaboratively.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate from Eduratnam after fulfilling the applicable course requirements.",
  },
];

const uniqueFeatures = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum that combines fundamental concepts with practical activities and is updated to reflect relevant industry developments.",
  },
  {
    title: "Expert Faculty with Real-World Experience",
    description:
      "Gain insights and practical understanding from instructors with experience in digital marketing and online business environments.",
  },
  {
    title: "Practical Application through Real Projects",
    description:
      "Work on practical assignments and marketing projects that help you understand how digital marketing strategies are implemented.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage in online sessions, discussions, and Q&A activities that encourage collaboration and active participation.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning support, concept clarification, and guidance to help you work through assignments and improve your understanding.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Explore career guidance and placement assistance to help you prepare for potential opportunities in the digital marketing industry.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Study through online learning options that can help you balance your education with personal and professional responsibilities.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Stay connected with fellow learners and explore additional learning and networking opportunities when available.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d99a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d99a35]">
        {String(number).padStart(2, "0")}
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function InfoCard({ title, description }) {
  return (
    <div className="border-l-[3px] border-[#d99a35] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingCourseOnlineGujarat() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5aa49]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online In Gujarat
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need relevant digital marketing skills and
              practical knowledge.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our digital marketing course online in Gujarat combines
              essential concepts with practical learning to help aspiring
              marketers, students, professionals, and entrepreneurs
              understand the digital world.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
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
            title="Building Digital Marketing Skills with Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting professional growth in digital marketing. Our
            learning approach blends theory with practical applications,
            helping learners understand concepts and explore how they work
            in real-world situations.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {aboutFeatures.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99a35] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Marketing Journey Starts Here
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Build your knowledge, practice important digital marketing
              skills, and connect with a learning community. At Eduratnam,
              we aim to support your journey towards a stronger
              understanding of the online world.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online In Gujarat"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Explore a range of digital marketing modules designed to
            introduce you to the essential skills, platforms, and strategies
            used in online marketing. The course combines foundational
            knowledge with practical assignments and interactive learning.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Learn Digital Marketing Through Practice
            </h3>
            <p className="text-[15px] leading-[2] text-gray-200">
              From SEO and social media to paid advertising and analytics,
              develop an understanding of multiple digital marketing
              channels. Practical activities help connect classroom
              learning with real marketing scenarios.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Gujarat?"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our approach goes beyond theoretical lessons. We focus on
            practical learning, expert guidance, interactive sessions,
            flexible study options, and career development support.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueFeatures.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Choose Learning That Moves You Forward
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Choose Eduratnam to explore digital marketing through
              structured learning and practical exposure. Develop your
              knowledge, strengthen your skills, and prepare to explore
              opportunities in the evolving digital industry.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5aa49]">
            Start Your Digital Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Where Knowledge Meets Innovation!
          </h2>
          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step towards your digital marketing goals with
            Eduratnam. Explore our online course, build practical skills,
            and prepare yourself for the opportunities of the digital era.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
