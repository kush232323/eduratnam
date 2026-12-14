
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
      "Explore an updated curriculum covering essential digital marketing topics, including SEO, social media marketing, content strategy, paid advertising, and analytics.",
  },
  {
    title: "Interactive Learning",
    description:
      "Make learning engaging through available video lessons, quizzes, practical exercises, and project-based activities that help reinforce important concepts.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online with flexibility to manage your studies alongside personal and professional commitments. Access and course format depend on the selected program.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course-completion certificate after successfully completing the applicable course requirements and learning activities.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to foster a learning environment that promotes excellence, innovation, and growth. Our programs are designed for beginners as well as professionals looking to improve their skills.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Build a well-rounded understanding of digital marketing through important topics such as SEO, social media marketing, content creation, paid campaigns, email marketing, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Understand current digital marketing practices, tools, strategies, and trends through learning content designed around the changing online business environment.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn from experienced instructors and gain insights into digital marketing concepts, practical approaches, and real-world marketing challenges.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Strengthen your understanding by working on practical exercises and projects that help connect theoretical concepts with real marketing scenarios.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Study online and organize your learning schedule according to your availability, making it easier to balance education with other responsibilities.",
  },
  {
    title: "Learning Recognition",
    description:
      "Complete your selected program and receive a course-completion certificate, subject to the applicable course requirements.",
  },
];

const placementSupport = [
  {
    title: "Career Guidance",
    description:
      "Get guidance to understand digital marketing career paths, identify relevant skills, and explore opportunities that match your professional interests.",
  },
  {
    title: "Industry Awareness",
    description:
      "Develop an understanding of digital marketing agencies, businesses, and the different roles available across the digital marketing industry.",
  },
  {
    title: "Resume Building and Interview Preparation",
    description:
      "Improve your professional presentation through resume guidance, interview preparation, and suggestions for showcasing your digital marketing skills.",
  },
  {
    title: "Job Opportunity Guidance",
    description:
      "Explore relevant job openings and learn how to identify opportunities that align with your skills, experience, and career goals.",
  },
  {
    title: "Internship Guidance",
    description:
      "Understand how internships and practical work experience can help you apply your knowledge and build professional confidence.",
  },
  {
    title: "Continued Career Support",
    description:
      "Continue developing your professional skills with career-oriented guidance and suggestions for improving your knowledge after completing the course.",
  },
];

const ourApproach = [
  {
    title: "Foundational Knowledge",
    description:
      "Begin with the fundamentals of digital marketing and gradually understand important concepts, channels, tools, and strategies required for a strong foundation.",
  },
  {
    title: "Specialized Learning Tracks",
    description:
      "Explore different areas of digital marketing, such as SEO, social media marketing, content marketing, paid advertising, and analytics, based on your interests and learning goals.",
  },
  {
    title: "Interactive Learning",
    description:
      "Understand concepts through engaging multimedia learning materials, video lessons, quizzes, discussions, and relevant case studies where available.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through exercises and projects that help you understand how digital marketing strategies work in practical situations.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Stay informed about digital marketing developments, emerging tools, changing platform features, and current marketing strategies.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through instructor guidance, practical explanations, and examples that connect digital marketing theory with real-world applications.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Follow an online learning routine that can be managed alongside your personal and professional responsibilities.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning assistance and guidance to address questions, understand difficult topics, and improve your progress throughout the course.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for professional opportunities through career guidance, resume-building suggestions, interview preparation, and available placement assistance.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a27] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex-shrink-0">
      <span className="text-2xl font-extrabold text-[#d99a27]">
        {String(number).padStart(2, "0")}
      </span>
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c68a1e]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d99a27] bg-white p-6 shadow-[0_5px_25px_rgba(23,57,87,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const BestOnlineDigitalMarketingCoursesMadhyaPradesh = () => {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2a52f] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses in Madhya Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a27]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a27]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We aim to provide online learning
              experiences that empower individuals with the knowledge and
              skills needed to thrive in the ever-evolving digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online digital marketing courses in Madhya Pradesh are
              designed to help aspiring marketers, students, entrepreneurs, and
              working professionals understand modern marketing strategies and
              build practical knowledge at their own pace.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a27]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best Online Digital Marketing Courses at Eduratnam"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn • Practice • Grow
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
            title="Empowering Digital Marketers for a Changing World"
            center
          />
          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the knowledge and skills needed to navigate the online world.
            We understand the importance of staying updated in a competitive
            market, which is why our learning programs focus on relevant
            digital marketing trends, strategies, and technologies.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              description="To make digital marketing education accessible and practical by helping learners understand modern marketing tools, strategies, and techniques through structured online learning."
            />
            <InfoCard
              title="Our Commitment"
              description="To foster a learning environment that promotes excellence, innovation, and growth for beginners, students, entrepreneurs, and working professionals."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a learning experience that combines
            expert guidance, relevant course content, interactive learning, and
            flexibility. Our goal is to help learners build a strong
            understanding of digital marketing while managing their own
            learning schedules.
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
        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Online Learning"
            title="Unleash Your Potential with Online Digital Marketing Courses"
            center
          />
          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            Eduratnam's online digital marketing courses are designed to help
            learners understand the strategies, tools, and practical skills
            needed in today's digital environment. Explore essential marketing
            concepts and develop your knowledge through a structured learning
            experience.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a27] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Learn Digital Marketing at Your Own Pace
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Whether you are a student, working professional, or business
              owner, online learning can help you develop digital marketing
              knowledge according to your schedule. Choose Eduratnam to explore
              practical concepts and take the next step in your learning
              journey.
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
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step toward professional
            development. Along with course learning, career guidance can help
            you understand job requirements, prepare for interviews, and
            explore suitable opportunities in the digital marketing industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border border-gray-200 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-extrabold text-[#173957]">
              Take the Next Step Toward Your Career Goals
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to support learners beyond course content through
              career-oriented guidance and available placement assistance.
              Build your knowledge, prepare your professional profile, and
              explore opportunities that match your skills and interests.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Philosophy"
            title="Our Structured Approach to Digital Marketing Education"
            center
          />
          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our structured approach is designed to provide a
            comprehensive online learning experience. We focus on building
            foundational knowledge, encouraging practical application, and
            helping learners understand the changing digital marketing
            landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {ourApproach.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a27] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              A Structured Path to Digital Marketing Success
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Join Eduratnam and experience an approach that combines
              structured learning, practical knowledge, flexibility, and
              career-oriented support. Develop your understanding of digital
              marketing and prepare yourself to explore opportunities in the
              evolving online business world.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a52f]">
            Start Your Online Learning Journey
          </p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Build Your Digital Future with Eduratnam!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step toward mastering digital marketing. Explore
            online learning opportunities, strengthen your practical knowledge,
            and work toward your professional goals with Eduratnam.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a27] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Join Eduratnam Today
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestOnlineDigitalMarketingCoursesMadhyaPradesh;
