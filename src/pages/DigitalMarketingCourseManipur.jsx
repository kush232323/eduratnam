
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn how search engines work, improve website visibility, understand keyword research, and explore techniques for increasing organic traffic.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to use social media platforms to create engaging campaigns, connect with audiences, and build a strong online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising strategies, campaign planning, audience targeting, and performance optimization to make informed marketing decisions.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn to create useful content strategies that connect with your target audience, communicate brand value, and improve brand awareness.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand digital marketing analytics, campaign performance measurement, reporting, and data-based decision-making.",
  },
];

const reasons = [
  {
    title: "Industry Expertise",
    description:
      "Learn from experienced professionals and gain insights into practical marketing strategies, industry practices, and current digital trends.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Build practical knowledge through exercises, assignments, case studies, and activities that help you understand real digital marketing tasks.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore an updated curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important digital marketing areas.",
  },
  {
    title: "Learning Resources",
    description:
      "Develop your skills with relevant tools, learning materials, and practical resources that support your digital marketing education.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume support, interview preparation, and assistance in exploring relevant internship and employment opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats and batch options to find a schedule that suits your educational and professional commitments.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Build a broad skill set across SEO, social media, PPC advertising, content marketing, and analytics for different digital marketing roles.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with fellow learners and participate in available workshops, discussions, and collaborative learning activities.",
  },
  {
    title: "Career-Oriented Learning",
    description:
      "Develop practical knowledge and confidence through structured learning activities that help prepare you for digital marketing responsibilities.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Our course combines foundational concepts with practical activities to help learners understand different aspects of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Explore hands-on exercises, case studies, and project-based activities that help you apply theoretical knowledge to marketing situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study important digital marketing topics, including SEO, social media marketing, paid advertising, content strategy, and analytics.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through guidance from experienced instructors who share practical insights and explain digital marketing concepts.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Receive learning support and guidance to understand difficult topics, improve your skills, and progress through the course.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Work on learning projects and practical assignments that help demonstrate your understanding of digital marketing concepts.",
  },
  {
    title: "Interactive Learning",
    description:
      "Participate in discussions, questions, and collaborative activities to develop a better understanding of digital marketing practices.",
  },
  {
    title: "Career Development Support",
    description:
      "Explore career guidance, resume-building support, interview preparation, and available placement assistance after course completion.",
  },
];

const benefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help you document your learning and acquired skills.",
  },
  {
    title: "Learning Resources",
    description:
      "Use the course resources made available to support your learning and revisit important digital marketing concepts.",
  },
  {
    title: "Alumni Connections",
    description:
      "Stay connected with fellow learners and alumni where networking opportunities and alumni activities are available.",
  },
  {
    title: "Continued Learning",
    description:
      "Continue developing your knowledge through relevant workshops, learning activities, and advanced topics when available.",
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance on digital marketing career paths, specialization areas, and professional development opportunities.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Explore job opportunities with support such as resume preparation, interview guidance, and career-related assistance.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Learn how digital marketing can support business growth, online promotion, customer engagement, and independent marketing services.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Participate in available networking sessions and learning events to connect with people interested in digital marketing.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit course materials according to the access terms and duration provided with your enrollment.",
  },
];

const SectionHeading = ({ eyebrow, title, centered = false }) => (
  <div className={`mb-10 ${centered ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#c58b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#c58b36] ${
        centered ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="shrink-0 pt-1 text-2xl font-bold text-[#c58b36]">
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const DigitalMarketingCourseManipur = () => {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#d6a34e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Manipur
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-[#c58b36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#c58b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#c58b36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive
              Digital Marketing course in Manipur. At Eduratnam, we understand
              the dynamic landscape of the digital world and aim to empower
              learners with the knowledge and skills needed to explore the
              field of digital marketing.
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "Expert-Led Courses",
                  text: "Learn important concepts from experienced instructors and understand current industry trends, tools, and strategies.",
                },
                {
                  title: "Practical Learning",
                  text: "Build your knowledge through hands-on exercises and practical activities that connect concepts with real-world applications.",
                },
                {
                  title: "Customized Curriculum",
                  text: "Explore SEO, SEM, social media marketing, content marketing, analytics, and other important topics.",
                },
                {
                  title: "Learning Environment",
                  text: "Develop your practical understanding through relevant learning resources, tools, and guided activities.",
                },
                {
                  title: "Placement Assistance",
                  text: "Access career guidance and available support for exploring internships and job opportunities after course completion.",
                },
                {
                  title: "Flexible Learning Options",
                  text: "Explore available online classes and batch schedules according to your learning needs and availability.",
                },
              ].map((item, index) => (
                <div key={index}>
                  <h3 className="mb-1 font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.85] text-gray-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-32 w-32 border-r-[5px] border-t-[5px] border-[#c58b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[420px]"
            />
            <div className="absolute -bottom-5 -left-4 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN. PRACTICE. GROW.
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
            centered
          />
          <p className="mx-auto mb-8 max-w-3xl text-center text-[15px] leading-[1.95] text-gray-600">
            Explore essential digital marketing skills through a structured
            course covering search engines, social media, paid campaigns,
            content creation, and performance analysis.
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
          <div className="mt-10 bg-[#173957] px-7 py-8 text-center sm:px-12">
            <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
              Start Your Digital Marketing Journey
            </h3>
            <p className="mx-auto max-w-3xl text-[14px] leading-[1.9] text-gray-200">
              Enroll in the Digital Marketing course in Manipur and take a
              step toward developing valuable skills for the digital world.
              Join Eduratnam and turn your interest into practical knowledge.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block bg-[#c58b36] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#ad7629]"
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
            eyebrow="Why Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we aim to provide a learning experience that helps
            individuals understand digital marketing concepts and develop
            practical skills. Here are some reasons to consider learning with
            us.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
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
            title="Our Approach to Digital Marketing Excellence in Manipur"
            centered
          />
          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Our methodology goes beyond traditional classroom learning. It
            combines practical exercises, industry insights, guided learning,
            and career-oriented activities to help learners understand the
            competitive digital landscape.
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
          <div className="mt-10 border-l-4 border-[#c58b36] bg-white px-7 py-7 shadow-sm sm:px-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Beyond Theory
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your understanding through practical assignments,
              project-based activities, instructor guidance, and interactive
              learning. Build a foundation that can support your future
              digital marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Your Next Step"
            title="After-Course Benefits: Elevate Your Digital Marketing Career with Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our Digital Marketing course in Manipur is the
            beginning of your professional learning journey. Eduratnam aims to
            provide useful guidance and learning support beyond the classroom.
            Explore the benefits that may be available after course completion.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-10 border-l-4 border-[#c58b36] bg-[#f6f8fb] px-7 py-8 sm:px-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Is a Continuous Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue exploring new digital marketing trends, improving your
              skills, and building your professional knowledge. Course
              resources, alumni activities, and additional learning support
              depend on the applicable course terms and availability.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d6a34e]">
            Build Your Future with Eduratnam
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Begin Your Digital Marketing Journey Today!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-[#c58b36]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the first step toward developing your digital marketing
            skills. Join Eduratnam's Digital Marketing course in Manipur and
            explore the opportunities of the digital world.
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#c58b36] px-10 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#ad7629]"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseManipur;
