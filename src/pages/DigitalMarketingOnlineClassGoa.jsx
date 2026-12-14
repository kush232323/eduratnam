
import React from "react";

const differentiators = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Understand digital marketing concepts with examples relevant to different markets. Develop skills that can be applied across businesses, industries, and geographical locations.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Go beyond theoretical concepts with practical exercises, case studies, campaign planning, and project-based activities that help you understand real digital marketing situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore essential topics such as SEO, social media marketing, content marketing, paid advertising, email marketing, and analytics through structured learning.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your knowledge according to your experience and goals. Whether you are a beginner or an experienced professional, focus on developing relevant digital marketing skills.",
  },
  {
    title: "Technology Integration",
    description:
      "Understand how digital platforms, marketing tools, and analytics technologies support online campaigns, audience engagement, and performance measurement.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance and feedback from instructors to help you understand challenging concepts, improve your practical knowledge, and progress through the course.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and participate in knowledge-sharing or networking activities where available. Exchange ideas and develop professional connections.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We prioritize practical learning so that theoretical knowledge can be translated into useful skills. Explore projects, case studies, campaign activities, and exercises through an interactive learning process.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different interests and goals. Our learning approach encourages you to build your knowledge step by step, from digital marketing fundamentals to more advanced concepts.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing strategies and tools across SEO, social media, content marketing, paid advertising, and analytics. Learn concepts relevant to the changing digital landscape.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn with guidance from experienced instructors who can explain digital marketing practices, share useful insights, and help you understand real-world marketing challenges.",
  },
  {
    title: "Technology-Driven Learning",
    description:
      "Understand how digital tools and platforms support marketing activities. Explore relevant technologies through practical demonstrations and learning exercises.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your learning progress through exercises, assignments, and feedback. Identify areas for improvement and strengthen your understanding of important topics.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in discussions and collaborative learning activities. Connect with fellow learners, share ideas, and learn from different perspectives.",
  },
  {
    title: "Career Development Assistance",
    description:
      "Prepare for professional opportunities through career guidance, resume-building support, and interview preparation. Placement assistance depends on applicable course terms and available opportunities.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the applicable course requirements. It can help document your learning and course participation.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit course materials according to the access period and conditions included with your course plan. Continue practicing to strengthen your digital marketing knowledge.",
  },
  {
    title: "Alumni and Learning Connections",
    description:
      "Explore opportunities to stay connected with fellow learners and participate in knowledge-sharing activities or alumni interactions where available.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Continue developing your skills through relevant learning resources, updated materials, workshops, and webinars where available.",
  },
  {
    title: "Job Preparation Assistance",
    description:
      "Get support with resume preparation, interview guidance, and understanding digital marketing job opportunities. Placement assistance is subject to availability and applicable course terms.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Explore career paths, professional roles, and digital marketing specializations with guidance that can help you plan your next learning and career steps.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore additional courses and specialized learning opportunities to deepen your knowledge in areas such as SEO, social media marketing, paid advertising, and analytics.",
  },
  {
    title: "Industry Awareness and Events",
    description:
      "Stay informed about industry developments and explore relevant seminars, workshops, and networking events where available.",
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

const DigitalMarketingOnlineClassGoa = () => {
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
            Digital Marketing Online Class in Goa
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
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our Digital Marketing Online Class in Goa
              focuses on helping students, professionals, and entrepreneurs
              understand the opportunities of the digital landscape.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Explore essential topics through structured online learning,
              practical exercises, case studies, and guided activities. Build
              your understanding of SEO, social media marketing, content
              marketing, paid advertising, and analytics.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to start a digital marketing career, improve
              your existing skills, or promote your business online, Eduratnam
              can support your learning journey.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing class"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Learn Digital Skills Online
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
            Eduratnam aims to provide a structured and engaging learning
            experience for individuals interested in digital marketing. Our
            online learning approach combines expert guidance, practical
            understanding, and flexible study options to support learners with
            different backgrounds and goals.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Expert-Led Courses",
                description:
                  "Learn with guidance from experienced instructors who bring practical insights and digital marketing knowledge into the learning process.",
              },
              {
                title: "Interactive Learning Environment",
                description:
                  "Explore interactive learning activities, discussions, case studies, and practical exercises to connect theoretical concepts with real-world situations.",
              },
              {
                title: "Tailored Curriculum",
                description:
                  "Study important digital marketing topics through a structured curriculum designed to support beginners as well as learners looking to improve existing skills.",
              },
              {
                title: "Flexible Learning Options",
                description:
                  "Explore flexible online learning schedules and available class formats that can help you balance education with professional and personal commitments.",
              },
              {
                title: "Career Assistance",
                description:
                  "Get career guidance, resume support, and interview preparation according to the services available with your course.",
              },
              {
                title: "Community Support",
                description:
                  "Connect with fellow learners, exchange ideas, and explore collaborative learning opportunities where available.",
              },
            ].map((item, index) => (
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
              Embark on a Journey of Digital Excellence
            </h3>
            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-gray-200">
              Whether you aspire to become a digital marketing professional,
              improve your business knowledge, or explore entrepreneurship,
              start building your digital skills with Eduratnam.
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

      {/* What Sets Us Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Difference"
            title="What Sets Apart Our Digital Marketing Online Class in Goa?"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience that combines practical knowledge,
            relevant digital marketing concepts, and learner support. Our
            approach focuses on helping you understand the tools and strategies
            used in today's digital environment.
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

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience Built Around Your Goals
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your understanding through guided learning, practical
              exercises, and opportunities to interact with fellow learners.
              Build skills that can support your professional and personal
              digital marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in creating a holistic learning experience
            that goes beyond conventional education. Our approach combines
            practical learning, customized guidance, technology, and
            continuous assessment to help learners develop digital marketing
            knowledge.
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
              From Knowledge to Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our goal is to help you move beyond understanding concepts and
              develop the ability to apply digital marketing knowledge.
              Continue learning, practicing, and improving with guidance from
              Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="Unlocking After-Course Benefits"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Completing an online digital marketing class is an important
            milestone in your learning journey. Eduratnam encourages continuous
            development through relevant resources, learner guidance, and
            career support according to the services and terms applicable to
            your course.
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
              Continue Growing Beyond Course Completion
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing is constantly changing. Keep exploring new
              tools, learning updated techniques, and practicing your skills
              to strengthen your knowledge and stay informed about the digital
              industry.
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
            Start Learning Online
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Join Digital Marketing Online Class in Goa with Eduratnam
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
          <p className="text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward digital excellence. Develop your
            knowledge, explore practical learning opportunities, and work
            toward your career goals with Eduratnam's digital marketing online
            classes.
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

export default DigitalMarketingOnlineClassGoa;
