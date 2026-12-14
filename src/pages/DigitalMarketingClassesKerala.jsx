
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and examples from real marketing activities.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing topics, including SEO, social media marketing, content marketing, email marketing, paid advertising, and analytics.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your understanding through practical assignments, projects, case studies, and exercises based on real-world digital marketing scenarios.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the applicable course requirements and assessments.",
  },
  {
    title: "Career Support",
    description:
      "Get career guidance that may include resume preparation, interview practice, and information about relevant job opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available classroom, online, and blended learning formats to find an option that suits your schedule and learning preferences.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Develop your skills in a supportive learning environment with access to relevant resources, digital tools, and practical learning activities.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners and mentors, exchange ideas, and explore developments in the digital marketing industry.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "Apply digital marketing concepts through practical projects, case studies, assignments, and simulations that help develop real-world skills.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn important strategies, tools, and techniques across SEO, social media, content marketing, email campaigns, and digital analytics.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Explore learning topics and available course formats according to your current knowledge, interests, and professional goals.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Receive guidance from experienced instructors who can help you understand industry practices, course topics, and career development.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Develop the habit of continuous learning by following digital marketing developments, updated learning materials, and relevant industry resources.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with digital marketing platforms, research tools, advertising interfaces, and analytics resources used in marketing activities.",
  },
  {
    title: "Outcome-Oriented Learning",
    description:
      "Focus on developing practical knowledge, problem-solving abilities, and the confidence to apply digital marketing concepts in professional situations.",
  },
];

const mastery = [
  {
    title: "In-Depth Learning Modules",
    description:
      "Build a broad understanding of digital marketing through modules covering SEO, content strategy, social media, online advertising, and performance analysis.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Work on practical activities that help you understand campaign planning, content creation, digital strategy development, and marketing performance.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand professional practices and emerging trends through instructor guidance, examples, and relevant digital marketing case studies.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Develop your knowledge through learning activities that match your interests and current skill level, whether you are a beginner or an experienced learner.",
  },
  {
    title: "Mentorship for Guided Success",
    description:
      "Improve your understanding with learning guidance, feedback, and career-related suggestions from experienced mentors and instructors.",
  },
  {
    title: "Continuous Learning",
    description:
      "Stay informed about changes in digital marketing through updated topics, learning resources, and available educational activities.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>

    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>

    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-amber-500 ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-extrabold text-amber-500">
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

const DigitalMarketingClassesKerala = () => {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes in Kerala
          </h1>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive Digital Marketing Classes in Kerala. In today's
              competitive digital environment, developing the right
              marketing skills can help you explore new professional and
              business opportunities.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our learning experience is designed to help students,
              beginners, working professionals, and entrepreneurs understand
              the digital landscape through structured lessons and practical
              activities.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From search engine optimization and social media marketing to
              content creation and analytics, explore important digital
              marketing concepts and develop skills that support your
              learning and career goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing classes"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-wider text-white">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Classes?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on combining quality education with practical
            understanding. Our learning approach is designed to help you
            explore the major areas of digital marketing while developing
            skills that can be applied to different online marketing
            activities.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve
              your knowledge or a beginner interested in digital marketing,
              Eduratnam provides a learning environment to help you move
              forward. Explore the available learning formats and begin
              developing your digital marketing skills.
            </p>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. Our focus is on providing
            structured digital marketing education that combines industry
            knowledge, practical learning, and continuous skill development.
            We aim to help learners understand the digital ecosystem and
            build confidence in applying marketing strategies.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-[#f6f8fb] p-7">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To encourage personal and professional growth by helping
                learners understand digital marketing and use its
                opportunities to support their careers and businesses.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-[#f6f8fb] p-7">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Educational Excellence
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We focus on structured learning, practical exercises,
                relevant course topics, and guidance that supports learners
                at different stages of their digital marketing journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, mastering digital marketing goes beyond
            theoretical knowledge. Our approach combines practical
            activities, strategic thinking, industry-relevant topics, and
            learning guidance to help you understand how digital marketing
            works in real-world situations.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning That Goes Beyond Theory
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our goal is to help learners develop practical understanding
              through projects, tools, resources, mentorship, and continuous
              learning. Build your knowledge step by step and gain the
              confidence to explore digital marketing opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Mastery */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Skill Development"
            title="Navigating Success Through Digital Marketing Mastery"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Develop a well-rounded understanding of digital marketing
            through focused learning modules, practical projects, expert
            insights, and guidance. Our learning experience aims to help
            beginners and experienced professionals strengthen their
            knowledge according to their individual goals.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {mastery.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing is a continuously evolving field that
              rewards curiosity, creativity, and practical knowledge.
              Join Eduratnam's learning journey in Kerala to explore digital
              strategies, strengthen your skills, and work towards your
              professional ambitions.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Your Digital Journey Starts Here
          </p>

          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Build Your Digital Future with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards digital marketing excellence.
            Explore Eduratnam's Digital Marketing Classes in Kerala and
            develop the knowledge, practical skills, and confidence needed
            to move forward in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClassesKerala;
