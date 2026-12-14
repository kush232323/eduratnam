
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Understand how search engines work, learn keyword research, on-page optimization, technical SEO fundamentals, and strategies to improve website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Learn how to use social media platforms to build brand awareness, connect with audiences, plan content, and develop engaging marketing campaigns.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, campaign planning, audience targeting, ad creation, budget management, and performance measurement to understand advertising ROI.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn to create useful and engaging content strategies through blogs, articles, website content, social media posts, and other digital formats.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand digital marketing analytics, website traffic, campaign performance, audience behavior, and reporting methods to make informed marketing decisions.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    description:
      "Learn important digital marketing concepts with guidance from experienced instructors. Understand industry practices, marketing strategies, and the tools commonly used by digital professionals.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Build your understanding through hands-on exercises, case studies, campaign activities, and practical assignments that connect concepts with real-world situations.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Learning Facilities",
    description:
      "Develop your skills with relevant learning resources, digital tools, and practical activities that support your understanding of online marketing.",
  },
  {
    title: "Career Assistance",
    description:
      "Get career guidance, resume-building support, and interview preparation assistance. Internship or placement support may be available depending on the applicable course and opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online classes and suitable batch schedules, including weekend options where available, to balance your learning with other commitments.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Develop a broad understanding of SEO, social media, PPC advertising, content marketing, email marketing, and analytics for different digital marketing roles.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners, exchange ideas, and participate in learning or networking activities where available.",
  },
  {
    title: "Structured Learning Experience",
    description:
      "Follow an organized learning journey that combines essential concepts, practical activities, and guidance to help you progress toward your digital marketing goals.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Our digital marketing course combines foundational knowledge with practical learning activities. Explore different areas of digital marketing and understand how they work together in an online marketing strategy.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through hands-on exercises, case studies, campaign planning, and project-based activities that help connect theoretical knowledge with practical situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn important digital marketing concepts and explore commonly used strategies, tools, and techniques across SEO, social media marketing, content marketing, paid advertising, and analytics.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn with guidance from experienced instructors who can explain digital marketing concepts, share practical insights, and help you understand professional marketing practices.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Get learning guidance according to your interests, learning progress, and career goals. Build your understanding step by step with support during your course.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Work through practical assignments and project-based exercises involving keyword research, content planning, campaign ideas, and performance analysis. These activities can help you develop work samples.",
  },
  {
    title: "Interactive Learning",
    description:
      "Participate in discussions, question-and-answer sessions, and collaborative activities that encourage active learning and better understanding of digital marketing topics.",
  },
  {
    title: "Career Development Support",
    description:
      "Prepare for professional opportunities with career guidance, resume-building assistance, and interview preparation support according to the services available with your course.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the applicable course requirements. It can help document your learning and course participation.",
  },
  {
    title: "Learning Resources",
    description:
      "Explore relevant learning resources and reference materials according to the access and terms included with your course.",
  },
  {
    title: "Alumni and Learning Connections",
    description:
      "Stay connected with fellow learners and participate in knowledge-sharing opportunities where available. Build professional relationships through meaningful interactions.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Continue improving your knowledge by exploring updated digital marketing resources, workshops, and additional learning opportunities when available.",
  },
  {
    title: "Career Guidance",
    description:
      "Get guidance on digital marketing career paths, professional roles, specialization areas, and the skills that may support your career development.",
  },
  {
    title: "Job Preparation Assistance",
    description:
      "Prepare for job opportunities with resume guidance, interview preparation, and career support. Placement assistance depends on available opportunities and applicable course terms.",
  },
  {
    title: "Entrepreneurial Learning",
    description:
      "Explore how digital marketing can support your own business or freelance journey through online branding, content strategies, audience development, and campaign planning.",
  },
  {
    title: "Networking and Community",
    description:
      "Explore opportunities to connect with other learners and digital marketing professionals through relevant learning sessions and networking activities, subject to availability.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit course materials according to the access period and conditions provided under your course plan. Continue practicing to strengthen your digital marketing knowledge.",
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

const DigitalMarketingCourseGoa = () => {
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
            Digital Marketing Course in Goa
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
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving digital career with Eduratnam's
              comprehensive Digital Marketing course in Goa. We understand the
              changing digital landscape and focus on helping learners develop
              the knowledge and practical skills needed to explore this field.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Learn essential topics such as SEO, SEM, social media marketing,
              content marketing, paid advertising, and analytics through
              structured lessons and practical learning activities.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, a student, or a working professional,
              this course can help you build a foundation for your digital
              marketing journey.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Build Your Digital Skills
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
            title="Explore Our Digital Marketing Course"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing course in Goa introduces you to the core
            areas of online marketing. Explore these important subjects and
            develop a practical understanding of how businesses connect with
            their audiences online.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Enroll and Start Your Digital Journey!
            </h3>
            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-gray-200">
              Develop your understanding of digital marketing with structured
              learning and practical activities. Take the first step toward
              building relevant skills with Eduratnam.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block bg-[#d99b35] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning platform can make a difference in your
            educational journey. At Eduratnam, we focus on structured learning,
            practical understanding, and learner support to help you develop
            your digital marketing skills.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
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
              Turn Your Aspirations into Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Build your understanding of digital marketing with relevant
              topics, practical learning activities, and guidance. Start
              exploring the possibilities of the digital world with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach to Digital Marketing Excellence in Goa"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            learning. We focus on combining digital marketing concepts with
            practical exercises, industry insights, and learner guidance. Our
            goal is to help you understand the digital landscape and apply
            your knowledge with confidence.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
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
              Learn Beyond Traditional Education
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your skills through a learning experience that encourages
              practical application, active participation, and continuous
              improvement. Begin your digital marketing journey with Eduratnam
              and work toward your professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Course"
            title="After-Course Benefits: Elevate Your Digital Marketing Career with Eduratnam"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Completing a digital marketing course is an important step in your
            learning journey. At Eduratnam, we encourage continuous development
            and provide learner and career support according to the services
            and resources available with the applicable course.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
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
              Keep Growing with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Your learning journey does not have to end with course
              completion. Continue exploring new tools, practicing your
              skills, and developing your knowledge to stay informed about
              the changing digital marketing landscape.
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
            Start Your Journey Today
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with a Digital Marketing Course in Goa
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
          <p className="text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward developing your digital marketing
            knowledge. Join Eduratnam, explore practical learning, and work
            toward your personal and professional goals in the digital world.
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

export default DigitalMarketingCourseGoa;
