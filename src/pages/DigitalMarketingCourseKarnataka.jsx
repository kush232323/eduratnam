
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, children }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
      {number}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{children}</p>
    </div>
  </div>
);

const InfoCard = ({ title, children }) => (
  <div className="border-l-[3px] border-amber-500 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{children}</p>
  </div>
);

const DigitalMarketingCourseKarnataka = () => {
  const highlights = [
    {
      title: "Search Engine Optimization (SEO)",
      text: "Understand how search engines work, learn keyword research, on-page optimization, technical SEO fundamentals, and strategies that help improve website visibility and organic traffic.",
    },
    {
      title: "Social Media Marketing",
      text: "Explore social media platforms, audience engagement, content planning, campaign development, and strategies for building a strong online presence.",
    },
    {
      title: "Pay-Per-Click (PPC) Advertising",
      text: "Learn the fundamentals of paid advertising, campaign structure, audience targeting, budget planning, and performance monitoring.",
    },
    {
      title: "Content Marketing",
      text: "Develop content strategies, understand audience needs, create engaging content ideas, and explore ways to improve brand awareness through valuable information.",
    },
    {
      title: "Analytics and Reporting",
      text: "Understand digital marketing metrics, website performance, campaign measurement, and data analysis to make informed marketing decisions.",
    },
  ];

  const reasons = [
    {
      title: "Industry Expertise",
      text: "Learn through guidance from experienced digital marketing professionals and understand industry practices, marketing concepts, and practical strategies.",
    },
    {
      title: "Practical Learning Environment",
      text: "Strengthen your understanding through hands-on exercises, projects, case studies, and practical activities that connect theory with application.",
    },
    {
      title: "Tailored Curriculum",
      text: "Explore a broad range of digital marketing topics, including SEO, SEM, social media marketing, content marketing, analytics, and online advertising.",
    },
    {
      title: "Learning Infrastructure",
      text: "Access available learning resources, tools, and technologies that help you understand digital marketing platforms and their practical applications.",
    },
    {
      title: "Placement Assistance",
      text: "Prepare for career opportunities with resume guidance, interview preparation, career support, and placement assistance subject to availability.",
    },
    {
      title: "Flexible Learning Options",
      text: "Explore available online classes and weekend batches, depending on course schedules and availability, to balance learning with other commitments.",
    },
    {
      title: "Comprehensive Skill Development",
      text: "Develop a broader understanding of digital marketing activities and build skills across different marketing channels and platforms.",
    },
    {
      title: "Networking Opportunities",
      text: "Connect with fellow learners and instructors through available workshops, learning activities, and networking opportunities.",
    },
  ];

  const approach = [
    {
      title: "Holistic Learning Experience",
      text: "Combine theoretical concepts with practical activities to understand the different aspects of digital marketing and how they work together.",
    },
    {
      title: "Practical Application",
      text: "Work through exercises, case studies, and projects that help you apply digital marketing knowledge to practical scenarios.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Explore important digital marketing topics, tools, and strategies while developing an understanding of changing industry practices.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Learn through instructor guidance, practical explanations, and examples that connect digital marketing theory with real-world applications.",
    },
    {
      title: "Personalized Guidance",
      text: "Receive learning support and guidance to address questions, understand difficult topics, and progress through your course.",
    },
    {
      title: "Project-Based Learning",
      text: "Build practical understanding through project-based activities that help you explore campaign planning, content creation, and performance analysis.",
    },
    {
      title: "Interactive Classrooms",
      text: "Participate in discussions, collaborative activities, and interactive learning sessions where available to exchange ideas and develop understanding.",
    },
    {
      title: "Career Development Support",
      text: "Prepare for your next professional step with resume-building guidance, interview preparation, and placement assistance subject to availability.",
    },
  ];

  const afterCourse = [
    {
      title: "Course Completion Certificate",
      text: "Learners may receive a course-completion certificate after successfully completing the applicable course requirements, subject to course terms.",
    },
    {
      title: "Learning Resources",
      text: "Access course-related learning resources according to the applicable course access terms. These materials can help you revisit important digital marketing concepts.",
    },
    {
      title: "Alumni and Networking Opportunities",
      text: "Explore opportunities to stay connected with fellow learners and instructors through available community and networking activities.",
    },
    {
      title: "Continued Learning Opportunities",
      text: "Continue developing your knowledge by exploring updated digital marketing practices, tools, resources, and additional learning opportunities.",
    },
    {
      title: "Career Counseling",
      text: "Get guidance on career options, specialization areas, professional goals, and ways to prepare for opportunities in the digital marketing field.",
    },
    {
      title: "Job Placement Assistance",
      text: "Receive career preparation support, including resume guidance, interview preparation, and assistance in exploring relevant job opportunities, subject to availability.",
    },
    {
      title: "Entrepreneurial Guidance",
      text: "Explore how digital marketing knowledge can support business promotion, online brand development, customer engagement, and entrepreneurial goals.",
    },
    {
      title: "Networking and Community",
      text: "Stay connected with available learning communities, instructors, and professional networking opportunities to exchange knowledge and ideas.",
    },
    {
      title: "Course Material Access",
      text: "Revisit course materials for the duration and under the access conditions specified in the applicable course terms.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[#071b2b] px-5 py-14 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Karnataka
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-5 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive{" "}
              <strong>Digital Marketing course in Karnataka</strong>. At{" "}
              <strong>Eduratnam</strong>, we understand the dynamic landscape
              of the digital world and focus on empowering learners with the
              knowledge and skills needed to understand and work in digital
              marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, student, entrepreneur, or working
              professional, our structured learning approach helps you
              explore important digital marketing concepts and practical
              strategies.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[310px] w-full object-cover shadow-lg sm:h-[360px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                LEARN. PRACTICE. GROW.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore the Key Modules of Our Digital Marketing Course"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course covers important areas of online
            marketing. Understand how different channels work and develop
            practical knowledge that can support your learning and
            professional goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {highlights.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold md:text-2xl">
              Take the First Step Towards Digital Success
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Build your understanding of SEO, social media, paid advertising,
              content marketing, and analytics. Join Eduratnam and take a
              step towards developing your digital marketing skills.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Your Digital Marketing Journey?"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on combining structured education, practical
            learning, flexible study options, and career development guidance
            to create a useful learning experience for aspiring digital
            marketers.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoCard title="Develop Comprehensive Skills">
              Explore SEO, social media marketing, PPC advertising, content
              marketing, and analytics to develop a broader understanding of
              the digital marketing ecosystem.
            </InfoCard>

            <InfoCard title="Learn at Your Convenience">
              Explore available online classes and weekend batches to find a
              learning schedule that fits your personal and professional
              commitments.
            </InfoCard>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Excellence in Karnataka"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe digital marketing education should go
            beyond traditional lectures. Our approach brings together
            practical skills, industry insights, instructor guidance, and
            interactive learning to help learners understand the digital
            landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              Learn Through Practice and Expert Guidance
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From understanding digital marketing fundamentals to applying
              strategies through practical activities, our approach is
              designed to help you develop confidence and move forward in
              your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Elevate Your Digital Marketing Career with Eduratnam"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing a digital marketing course can be an important step
            towards your professional growth. Eduratnam aims to support
            learners through available resources, career guidance, and
            opportunities for continued learning, subject to applicable
            course terms.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              Continue Learning and Growing with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Your digital marketing journey does not have to end with
              course completion. Keep exploring new technologies, developing
              your skills, and building professional confidence as the
              digital industry continues to evolve.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Begin Your Digital Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Transform Your Passion into Digital Expertise!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the first step towards success with Eduratnam's Digital
            Marketing course in Karnataka. Develop practical knowledge,
            explore new opportunities, and move forward with confidence
            in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#173957] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseKarnataka;
