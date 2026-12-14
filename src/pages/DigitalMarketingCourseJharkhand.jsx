
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn SEO techniques to improve website visibility, understand keyword research, optimize website content, and increase organic traffic through search engines.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to use social media platforms to create engaging campaigns, connect with audiences, and build a strong online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, campaign creation, audience targeting, budget management, and performance optimization.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop content strategies, create engaging content, and learn how valuable information can support brand awareness and audience engagement.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand digital marketing analytics, track campaign performance, interpret reports, and use data to make informed marketing decisions.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    description:
      "Learn digital marketing concepts through expert-led instruction, practical insights, and industry-relevant examples.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop practical skills through exercises, assignments, case studies, and activities designed to connect theory with real-world applications.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a comprehensive curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important digital marketing areas.",
  },
  {
    title: "Learning Facilities",
    description:
      "Learn in a supportive environment with access to relevant tools and technologies that help strengthen your digital marketing knowledge.",
  },
  {
    title: "Placement Assistance",
    description:
      "Receive career guidance and placement assistance, which may include resume preparation, interview support, and information about relevant opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose suitable learning options, including online classes and weekend batches, subject to batch availability.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Build a broader understanding of SEO, PPC advertising, social media, content marketing, and analytics for different digital marketing roles.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and participate in learning activities that encourage collaboration and professional interaction.",
  },
  {
    title: "Learning and Career Growth",
    description:
      "Develop your knowledge and confidence through structured learning, practical activities, and career-oriented guidance.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Our course combines theoretical concepts with practical exercises to help learners understand different aspects of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Work through exercises, case studies, and practical projects to understand how digital marketing strategies are applied in real situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics and learn about current tools, techniques, and practices used across the industry.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical knowledge, useful insights, and examples from the digital marketing field.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Get learning support and guidance to understand course topics, address questions, and improve your skills throughout the learning journey.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Build practical understanding through project-based activities that help you apply concepts and develop work samples for your portfolio.",
  },
  {
    title: "Interactive Classrooms",
    description:
      "Participate in discussions, collaborative activities, and interactive sessions that encourage active learning.",
  },
  {
    title: "Career Development Support",
    description:
      "Get guidance related to resume building, interview preparation, career planning, and placement assistance where available.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help you present your learning and acquired skills.",
  },
  {
    title: "Learning Resources",
    description:
      "Use the learning resources made available as part of your course to revise concepts and strengthen your understanding of digital marketing.",
  },
  {
    title: "Alumni Connections",
    description:
      "Stay connected with fellow learners and alumni where networking opportunities and community activities are available.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Continue improving your knowledge through relevant workshops, learning sessions, and additional courses when available.",
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance about digital marketing career paths, specialization options, and professional development opportunities.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Access career support that may include resume preparation, interview guidance, and information about relevant job opportunities.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Explore the basics of starting a digital marketing service or business, understanding clients, planning services, and building an online presence.",
  },
  {
    title: "Networking and Community",
    description:
      "Participate in available networking activities and connect with learners who share an interest in digital marketing.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit the course material according to the access period and terms provided with your enrollment.",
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

export default function DigitalMarketingCourseJharkhand() {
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
            Digital Marketing Course in Jharkhand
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
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive
              <strong className="text-[#173957]">
                {" "}Digital Marketing course in Jharkhand
              </strong>
              . At Eduratnam, we understand the dynamic landscape of the
              digital world and aim to empower learners with the knowledge
              and skills needed to explore opportunities in digital marketing.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach combines expert-led instruction,
              practical activities, relevant course topics, and flexible
              learning options to help you build a strong foundation in
              digital marketing.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wide text-white">
              EDURATNAM
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="What You Will Learn"
            title="Digital Marketing Course Highlights"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore important digital marketing skills and understand how
            different online marketing channels work together to build
            visibility, reach audiences, and support business growth.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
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

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />
          <p className="mb-9 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on providing a learning experience that
            combines practical knowledge, relevant course content, and
            career-oriented guidance. Here are some of the features of our
            digital marketing learning approach.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach to Digital Marketing Excellence in Jharkhand"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our approach to delivering a Digital Marketing course in
            Jharkhand goes beyond traditional classroom learning. We focus
            on practical skills, industry insights, and guided learning to
            help you understand the competitive digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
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
              Learn, Practice and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Begin your digital marketing learning journey with structured
              lessons, practical activities, and career development support.
              Build your understanding step by step and prepare yourself
              to explore opportunities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="After-Course Benefits: Elevate Your Digital Marketing Career"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our Digital Marketing course in Jharkhand is an
            important step in your learning journey. Eduratnam aims to
            provide continued learning and career-oriented support through
            the resources and services available to learners.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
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
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to support learners beyond the classroom through
              available learning resources, career guidance, and opportunities
              for professional development. Continue building your skills
              and take confident steps towards your digital marketing goals.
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
            Start Your Journey
          </p>
          <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Take the First Step Towards Digital Success!
          </h2>
          <p className="mb-8 text-[15px] leading-[1.95] text-gray-300">
            Enroll in our Digital Marketing course in Jharkhand and begin
            developing the knowledge and practical skills needed to explore
            opportunities in the digital marketing industry. Join Eduratnam
            and turn your interest in digital marketing into expertise.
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
