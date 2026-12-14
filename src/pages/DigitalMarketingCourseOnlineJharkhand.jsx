
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, online marketing channels, and the strategies businesses use to reach their audiences.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and techniques that help improve website visibility in search engines.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content creation, audience engagement, community management, and advertising strategies for building brand awareness.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand email campaign planning, audience segmentation, engaging email content, subscriber management, and methods for evaluating campaign performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn how to plan, create, and distribute useful content across digital platforms to attract audiences, build engagement, and support business goals.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising fundamentals, campaign setup, keyword targeting, bidding strategies, ad placements, and performance optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand how analytics tools help measure website traffic, campaign performance, audience behavior, and marketing results for better decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly content, mobile audience behavior, and marketing strategies designed to reach users through smartphones and other mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your learning through practical assignments and project activities that help you understand digital marketing concepts in realistic scenarios.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in available online sessions, discussions, and question-and-answer activities to exchange ideas and strengthen your understanding.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements and completing the learning program.",
  },
];

const whatSetsUsApart = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum that combines essential digital marketing concepts with practical activities. Course topics help you understand current marketing methods and industry practices.",
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Learn from experienced instructors who share relevant knowledge, practical insights, and examples from the digital marketing field.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Strengthen your understanding through project-based activities that allow you to apply digital marketing concepts and develop useful work samples.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage in online learning activities, discussions, and collaborative sessions where available to make your learning experience more engaging.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning assistance and guidance to understand difficult topics, work through assignments, and improve your digital marketing knowledge.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Access career guidance and placement assistance where available, including resume preparation, interview support, and information about relevant opportunities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online from a convenient location and organize your study schedule around your personal and professional commitments, subject to course arrangements.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Explore further learning resources and available networking opportunities to continue developing your knowledge after completing the course.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69b36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69b36]">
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

const InfoCard = ({ title, description }) => (
  <div className="border-l-[3px] border-[#d69b36] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

export default function DigitalMarketingCourseOnlineJharkhand() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-12 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0aa48]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-bold uppercase text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Jharkhand
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d69b36]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need to develop relevant digital marketing skills
              and knowledge. As a learning destination for{" "}
              <strong className="text-[#173957]">
                digital marketing course online in Jharkhand
              </strong>
              , we aim to empower aspiring marketers and entrepreneurs
              through comprehensive and industry-relevant training.
            </p>

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we are passionate about nurturing talent and
              supporting learners in the dynamic world of digital marketing.
              Our learning approach combines theoretical concepts with
              practical applications to help students understand how
              digital marketing works in real-world situations.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wide text-white">
              EDURATNAM
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Learn With Us"
            title="What Makes Our Online Digital Marketing Course Different?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our online digital marketing course in Jharkhand combines
            instructor guidance, practical assignments, interactive
            learning, and flexible study options. Explore the features
            designed to support your learning journey.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Expert Faculty"
              description="Learn from experienced instructors who bring practical knowledge and relevant industry insights to online learning sessions."
            />
            <InfoCard
              title="Comprehensive Curriculum"
              description="Explore SEO, social media marketing, content marketing, email marketing, paid advertising, analytics, and other essential subjects."
            />
            <InfoCard
              title="Interactive Learning Environment"
              description="Participate in available online sessions, discussions, and practical assignments through an engaging learning experience."
            />
            <InfoCard
              title="Industry-Relevant Projects"
              description="Apply your knowledge through practical activities and project work designed around common digital marketing scenarios."
            />
            <InfoCard
              title="Placement Assistance"
              description="Get career guidance and placement assistance where available to help prepare for relevant professional opportunities."
            />
            <InfoCard
              title="Flexibility and Convenience"
              description="Learn online from a convenient location and organize your study time around your personal and professional schedule."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn from Anywhere with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Embark on your digital marketing journey with an online
              learning experience designed to combine knowledge, practical
              exposure, and flexibility. Build your skills and become part
              of a growing community of digital marketing learners.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Jharkhand: Unlock Your Full Potential"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course online in Jharkhand covers
            important modules that help learners understand the different
            areas of online marketing. Each topic is designed to build
            knowledge and encourage practical application.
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

          <div className="mt-8 border-l-4 border-[#d69b36] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Your Digital Marketing Knowledge
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From digital marketing fundamentals to analytics and paid
              campaigns, the course introduces you to a range of online
              marketing concepts. Apply what you learn through assignments
              and practical activities as you progress.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Jharkhand?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on a learning experience that goes beyond
            textbooks and lectures. Our approach brings together relevant
            course content, practical activities, instructor support, and
            career-oriented guidance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whatSetsUsApart.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Choose Eduratnam for Your Digital Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your understanding of digital marketing through
              structured online learning and practical exposure. Join
              Eduratnam and take meaningful steps towards your learning
              and career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0aa48]">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Your Success in Digital Marketing Starts Here!
          </h2>

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-300">
            Take the next step with Eduratnam's digital marketing course
            online in Jharkhand. Develop relevant skills, explore practical
            marketing concepts, and prepare yourself to pursue opportunities
            in the ever-evolving digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}