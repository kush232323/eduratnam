
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, key terminology and strategies used to build a successful online presence.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page and off-page SEO, website optimization and techniques to improve search engine visibility.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media content creation, audience engagement, community management and advertising strategies across popular platforms.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand how to create effective email campaigns, improve conversions and build meaningful relationships with subscribers.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop content creation and distribution skills to attract, engage and retain your target audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, campaign creation, keyword targeting, bidding and ad optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand campaign performance, website analytics and data-driven decisions to improve marketing results.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly content and strategies to connect with audiences through smartphones and mobile platforms.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your knowledge through practical assignments and projects based on real-world digital marketing scenarios.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in learning sessions, discussions and Q&A activities to strengthen your understanding of digital marketing.",
  },
];

const whyChoose = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum combining digital marketing fundamentals, practical knowledge and current industry practices.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals who share practical insights and guidance from the digital marketing industry.",
  },
  {
    title: "Practical Learning",
    description:
      "Work on assignments and projects that help you understand how digital marketing strategies are applied in real situations.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in interactive sessions, discussions and Q&A activities that encourage collaborative learning.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning guidance and assistance to understand concepts, complete assignments and improve your practical skills.",
  },
  {
    title: "Placement Assistance",
    description:
      "Receive career guidance, interview preparation and placement assistance to explore relevant job opportunities.",
  },
  {
    title: "Flexible Learning",
    description:
      "Learn online and organize your study schedule according to your availability and learning pace.",
  },
  {
    title: "Continuous Learning",
    description:
      "Continue developing your knowledge through available learning resources and networking opportunities.",
  },
];

const learningBenefits = [
  {
    title: "Learn from Anywhere",
    description:
      "Attend online digital marketing training from Arunachal Pradesh without needing to travel to a physical classroom.",
  },
  {
    title: "Flexible Study Schedule",
    description:
      "Manage your learning alongside your education, job or other responsibilities.",
  },
  {
    title: "Practical Skill Development",
    description:
      "Build practical knowledge through assignments, exercises and digital marketing projects.",
  },
  {
    title: "Career Preparation",
    description:
      "Develop relevant skills for exploring opportunities in SEO, social media marketing, content marketing and digital advertising.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-[#d99a32]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#d99a32]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingCourseOnlineArunachalPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e6a83e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Arunachal Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At <strong className="text-[#173957]">Eduratnam</strong>, we
              understand that the digital landscape is constantly evolving.
              To succeed in today's competitive environment, individuals need
              the right skills and knowledge. Our digital marketing course
              online in Arunachal Pradesh is designed to help aspiring
              marketers and entrepreneurs develop practical, industry-relevant
              knowledge.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through a combination of theoretical concepts and practical
              learning, we aim to help learners understand digital marketing
              strategies and apply them to real-world scenarios.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Build Your Digital Skills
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
            title="Building Skills for the Digital Future"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic field of digital marketing.
            Our learning approach combines essential concepts with practical
            applications so students can develop an understanding of digital
            marketing tools, techniques and strategies.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Expert Faculty
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Learn from experienced professionals who share industry
                knowledge, practical insights and guidance to help you
                understand the changing digital marketing landscape.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Comprehensive Curriculum
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Explore SEO, social media marketing, content marketing, email
                marketing, PPC advertising, analytics and other important
                areas of digital marketing.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Interactive Learning
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Strengthen your understanding through interactive learning
                activities, discussions, sessions and practical assignments.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Industry-Relevant Projects
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Apply your knowledge through projects and exercises that
                simulate practical digital marketing challenges and help you
                build a portfolio of work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Course"
            title="Digital Marketing Course Online in Arunachal Pradesh"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our comprehensive online digital marketing course is structured
            around important modules that help learners understand the
            different aspects of online marketing. Explore the course topics
            and develop skills through guided learning and practical work.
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

          <div className="mt-10 bg-[#102e48] p-8 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
              Learn Through Practice
            </p>
            <h3 className="mb-4 text-2xl font-bold">
              Turn Digital Marketing Knowledge into Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Build your understanding of digital marketing through practical
              assignments, learning activities and project-based exercises.
              The course is designed to help you connect concepts with their
              real-world applications.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="What Sets Our Digital Marketing Course Apart?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our focus goes beyond theoretical learning. We aim
            to provide an educational experience that combines practical
            knowledge, expert guidance and flexible online learning to
            support your digital marketing journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Online Learning Benefits */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Online Learning Benefits"
            title="Learn Digital Marketing from Anywhere"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Online learning makes it easier to develop new skills while
            managing your existing responsibilities. Eduratnam's online
            learning approach is designed to offer flexibility and
            opportunities for practical skill development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Certification and Career Guidance
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learners who successfully complete the course requirements may
              receive an Eduratnam course-completion certificate. Career
              guidance and placement assistance can also help learners
              understand relevant opportunities in the digital marketing
              field. Certification and assistance are subject to applicable
              course requirements and availability.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
            Start Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-[42px]">
            Begin Your Digital Marketing Journey with Eduratnam
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d99a32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Develop practical digital marketing knowledge, explore new
            opportunities and take the next step towards your career goals.
            Join Eduratnam and start building skills for the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
