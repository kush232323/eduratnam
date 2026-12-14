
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
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {children}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, children }) => (
  <div className="border-l-[3px] border-amber-500 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">
      {title}
    </h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">
      {children}
    </p>
  </div>
);

const BestOnlineDigitalMarketingCoursesJharkhand = () => {
  const reasons = [
    {
      title: "Expert Faculty",
      text: "Learn from experienced digital marketing professionals who bring practical industry knowledge and real-world insights into the learning experience.",
    },
    {
      title: "Cutting-Edge Curriculum",
      text: "Explore important digital marketing topics, including SEO, social media marketing, content marketing, online advertising, and analytics.",
    },
    {
      title: "Interactive Learning",
      text: "Learn through video lessons, quizzes, practical exercises, and hands-on projects designed to make online education engaging and useful.",
    },
    {
      title: "Flexibility and Convenience",
      text: "Study at your own pace and manage your learning schedule alongside work, education, or other personal commitments.",
    },
    {
      title: "Practical Learning Experience",
      text: "Apply digital marketing concepts through exercises and projects that help you understand how different marketing strategies work.",
    },
    {
      title: "Career Development Support",
      text: "Build your professional confidence with career guidance, resume preparation, interview tips, and placement assistance subject to availability.",
    },
  ];

  const courseBenefits = [
    {
      title: "Comprehensive Curriculum",
      text: "Understand different areas of digital marketing, from search engine optimization and social media marketing to content creation and analytics.",
    },
    {
      title: "Industry-Relevant Content",
      text: "Explore current digital marketing practices, platforms, tools, and strategies to develop knowledge relevant to the changing online business environment.",
    },
    {
      title: "Expert Instructors",
      text: "Gain insights from experienced instructors and learn how digital marketing concepts can be applied to practical business situations.",
    },
    {
      title: "Hands-On Projects",
      text: "Work on practical exercises that help you apply theoretical knowledge, develop problem-solving skills, and understand marketing activities.",
    },
    {
      title: "Flexible Online Learning",
      text: "Access online learning opportunities that allow you to study according to your schedule and convenience.",
    },
    {
      title: "Course Completion Certificate",
      text: "Learners may receive a course-completion certificate after successfully completing the applicable course requirements, subject to course terms.",
    },
  ];

  const placementSupport = [
    {
      title: "Dedicated Career Guidance",
      text: "Get guidance to understand career options, identify suitable roles, and plan your next steps in the digital marketing industry.",
    },
    {
      title: "Industry Exposure",
      text: "Understand how digital marketing agencies and businesses work and explore relevant professional networking opportunities where available.",
    },
    {
      title: "Resume Building and Interview Preparation",
      text: "Improve your resume, present your skills effectively, and prepare for interviews with useful career preparation guidance.",
    },
    {
      title: "Job Opportunity Guidance",
      text: "Get assistance in identifying relevant digital marketing openings that match your skills, interests, and career goals.",
    },
    {
      title: "Internship Guidance",
      text: "Explore internship opportunities where available to gain practical exposure and understand real-world digital marketing activities.",
    },
    {
      title: "Continued Career Support",
      text: "Receive career guidance and placement assistance subject to the applicable course terms and availability of opportunities.",
    },
  ];

  const approach = [
    {
      title: "Foundational Knowledge",
      text: "Begin with the fundamental principles of digital marketing and gradually understand more advanced concepts through a structured learning process.",
    },
    {
      title: "Specialized Learning Tracks",
      text: "Explore different areas such as SEO, social media marketing, content marketing, paid advertising, and analytics according to your interests.",
    },
    {
      title: "Interactive Learning",
      text: "Use video lessons, quizzes, learning materials, and practical examples to make the online learning experience more engaging.",
    },
    {
      title: "Practical Application",
      text: "Apply your knowledge through exercises and projects that help you understand how digital marketing strategies are used in real situations.",
    },
    {
      title: "Industry-Relevant Skills",
      text: "Develop an understanding of digital platforms, marketing tools, changing trends, and strategies used in online business promotion.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Learn through instructor guidance, practical explanations, and examples that connect digital marketing theory with its applications.",
    },
    {
      title: "Flexibility and Convenience",
      text: "Follow a learning schedule that suits your personal commitments and progress through the course at a comfortable pace.",
    },
    {
      title: "Personalized Support",
      text: "Get learning assistance and guidance to address questions, understand concepts, and make progress throughout your course.",
    },
    {
      title: "Placement Support",
      text: "Prepare for professional opportunities through career guidance, resume-building support, interview preparation, and placement assistance where available.",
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
            Best Online Digital Marketing Courses in Jharkhand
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
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-5 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with <strong>Eduratnam</strong>, where innovation meets
              education. We offer online learning opportunities designed to
              help learners develop the knowledge and skills needed to
              understand the ever-evolving digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our <strong>best online digital marketing courses in Jharkhand</strong>{" "}
              focus on practical learning, industry-relevant topics, and
              flexible education to support aspiring marketers, students,
              entrepreneurs, and working professionals.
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

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Digital Marketers in Jharkhand"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the tools and knowledge needed to navigate the digital world.
            We understand the importance of staying updated in a competitive
            market. Our learning approach covers digital marketing trends,
            strategies, platforms, and technologies to help learners build a
            strong foundation.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard title="Our Mission">
              Our mission is to make digital marketing education accessible,
              practical, and relevant. We aim to help learners develop
              confidence and skills through structured lessons, expert
              guidance, and practical learning activities.
            </InfoCard>

            <InfoCard title="Our Commitment">
              We are committed to fostering a learning environment that
              encourages excellence, innovation, and continuous growth.
              Whether you are a beginner or a marketing professional, our
              learning opportunities are designed to support different
              experience levels.
            </InfoCard>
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

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a balanced learning experience
            through structured course content, practical exercises, flexible
            online learning, and career development guidance.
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
        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Benefits"
            title="Learn with the Best Online Digital Marketing Courses in Jharkhand"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our online digital marketing courses are designed to provide
            learners with a broad understanding of the digital marketing
            ecosystem. Explore important concepts, gain practical exposure,
            and develop skills that can support your professional growth.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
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
              Build Your Digital Marketing Knowledge
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              From understanding search engines to exploring social media
              platforms and marketing analytics, develop a broader
              understanding of how businesses connect with audiences online.
              Start learning and take a step towards your digital marketing
              goals.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, learning is an important step towards professional
            growth. Along with digital marketing education, learners can
            benefit from career guidance and placement assistance, subject to
            the applicable course terms and availability of opportunities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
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
              Take the Next Step in Your Career
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your knowledge, prepare your professional profile, and
              explore opportunities in digital marketing. Eduratnam aims to
              support your learning and career development journey.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Structured Approach to Digital Marketing Education"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we follow a structured learning approach designed
            to help students understand digital marketing concepts step by
            step. Our methodology combines foundational knowledge, practical
            activities, expert guidance, and career development support.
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
              Learn, Practice, and Progress with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and experience a learning approach that goes
              beyond traditional education. Build your understanding of
              digital marketing through structured lessons and practical
              learning activities. Your journey towards professional growth
              starts with the right knowledge and consistent effort.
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
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Unlock Your Potential with Eduratnam!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards mastering digital marketing. Explore
            the best online digital marketing courses in Jharkhand at
            Eduratnam and develop the knowledge and practical skills needed
            to move forward in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#173957] transition-all duration-300 hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestOnlineDigitalMarketingCoursesJharkhand;
