
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into the online learning experience.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore important digital marketing topics, including SEO, social media marketing, content marketing, paid advertising, and analytics through a structured curriculum.",
  },
  {
    title: "Interactive Learning",
    description:
      "Strengthen your understanding through available video lessons, quizzes, practical exercises, and hands-on learning activities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online at your own pace and organize your study schedule around your personal, academic, or professional commitments.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the applicable course requirements and assessments.",
  },
  {
    title: "Practical Projects",
    description:
      "Apply your learning through practical assignments, case studies, and projects that help you understand real digital marketing activities.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Develop knowledge of digital marketing tools, platforms, strategies, and practices that are relevant to the evolving online business environment.",
  },
  {
    title: "Learning Support",
    description:
      "Get guidance and learning support to help you understand course topics, work through assignments, and improve your digital marketing knowledge.",
  },
];

const placementSupport = [
  {
    title: "Career Guidance",
    description:
      "Understand different career paths in digital marketing with guidance on relevant roles, skills, and professional development opportunities.",
  },
  {
    title: "Industry Connections",
    description:
      "Explore available opportunities to learn about digital marketing businesses, professional communities, and industry-related developments.",
  },
  {
    title: "Resume Building",
    description:
      "Learn how to prepare a professional resume that highlights your digital marketing knowledge, practical projects, and relevant skills.",
  },
  {
    title: "Interview Preparation",
    description:
      "Improve your interview readiness through guidance on common questions, communication, and presenting your project experience confidently.",
  },
  {
    title: "Internship Guidance",
    description:
      "Understand how to search and apply for relevant internship opportunities that can help you gain practical exposure to digital marketing.",
  },
  {
    title: "Job Opportunity Guidance",
    description:
      "Get guidance on identifying suitable job openings and preparing applications according to your skills and career interests.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Build a strong understanding of digital marketing fundamentals, online business concepts, audience behavior, and the major digital marketing channels.",
  },
  {
    title: "Specialized Learning Paths",
    description:
      "Explore different areas of digital marketing, such as SEO, social media marketing, content strategy, paid campaigns, and analytics according to your interests.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through available multimedia lessons, video lectures, quizzes, discussions, and case studies that make online education engaging.",
  },
  {
    title: "Practical Application",
    description:
      "Practice digital marketing concepts through assignments, campaign exercises, and projects that help connect theoretical knowledge with practical work.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Understand changing digital marketing practices, tools, platforms, and strategies to keep your knowledge relevant to industry developments.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical insights, professional knowledge, and examples from digital marketing activities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Organize your learning according to your schedule and progress through online course material at a pace that suits your commitments.",
  },
  {
    title: "Personalized Support",
    description:
      "Get guidance from instructors and support staff to address learning questions, understand difficult topics, and make progress through the course.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for professional opportunities with career guidance, resume support, interview preparation, and information about available opportunities.",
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

const BestOnlineDigitalMarketingCoursesKarnataka = () => {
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
            Best Online Digital Marketing Courses in Karnataka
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
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We aim to provide a flexible online
              learning experience that helps individuals develop the
              knowledge and skills needed to understand the ever-evolving
              digital landscape.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our Best Online Digital Marketing Courses in Karnataka are
              designed for aspiring marketers, students, working
              professionals, and entrepreneurs who want to explore digital
              marketing strategies, tools, and technologies.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we focus on structured lessons, practical
              activities, and industry-relevant knowledge to help learners
              work towards their personal and professional goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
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

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Digital Marketers Through Online Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            in Karnataka with the knowledge and practical understanding
            required to navigate the digital world. We understand the
            importance of continuous learning in a competitive environment.
            That is why our courses focus on digital marketing trends,
            strategies, platforms, and technologies through a structured
            learning experience.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and help
                learners develop relevant skills through flexible online
                learning, practical activities, and industry-focused
                knowledge.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to creating a supportive learning
                environment that encourages excellence, innovation,
                creativity, and continuous professional growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Online Digital Marketing Courses?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right online course can help you build a strong
            foundation in digital marketing. Eduratnam focuses on flexible
            learning, practical knowledge, experienced instruction, and
            relevant course content to support your learning journey.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unleash Your Potential with Online Learning
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing offers opportunities to learn about online
              business growth, audience engagement, content development,
              search visibility, and performance analysis. Eduratnam's
              learning approach helps you explore these areas while
              developing practical knowledge and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step towards
            professional development. At Eduratnam, we understand that
            learners may also need guidance when preparing for career
            opportunities. Our career support approach focuses on helping
            learners understand job requirements and prepare for the
            professional environment.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {placementSupport.map((item, index) => (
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
              Prepare for Your Digital Marketing Career
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Build your knowledge, improve your professional presentation,
              and understand the opportunities available in the digital
              marketing field. Placement assistance and career support
              depend on applicable programs and available opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Structured Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we follow a structured approach to digital
            marketing education. Our learning methodology combines
            foundational knowledge, specialized topics, interactive
            activities, and practical application to help learners develop
            a comprehensive understanding of digital marketing.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience Designed for Your Growth
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach goes beyond conventional learning methods.
              Through online education, practical exercises, flexible
              study options, and learning support, we aim to help you
              develop the knowledge and confidence required to explore
              digital marketing opportunities.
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
            Start Your Online Learning Journey
          </p>

          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Learn Digital Marketing with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards your digital goals with Eduratnam's
            Best Online Digital Marketing Courses in Karnataka. Develop
            practical knowledge, explore industry-relevant topics, and
            prepare yourself for opportunities in the growing digital
            marketing field.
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

export default BestOnlineDigitalMarketingCoursesKarnataka;