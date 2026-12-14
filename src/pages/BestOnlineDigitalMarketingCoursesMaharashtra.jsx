
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into the learning experience.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore relevant digital marketing topics, including search engine optimization, social media marketing, content marketing, paid advertising, and analytics.",
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with learning materials such as video lessons, quizzes, assignments, and practical activities designed to make online learning more effective.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online with flexibility to manage your study schedule according to your personal and professional commitments, based on the available course format.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully fulfilling the course requirements and assessments, where applicable.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to create a learning environment that encourages excellence, innovation, and continuous growth for beginners and experienced learners alike.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Build a well-rounded understanding of digital marketing through topics such as SEO, social media marketing, content creation, email marketing, paid campaigns, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Understand current digital marketing practices, tools, and strategies through learning content designed to remain relevant to the changing digital landscape.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn through professional guidance, practical explanations, and examples that help connect theoretical concepts with their real-world applications.",
  },
  {
    title: "Hands-on Projects",
    description:
      "Strengthen your understanding through practical assignments and projects that allow you to apply digital marketing concepts and develop examples of your work.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Access online learning according to the course structure and available resources, making it easier to balance education with other responsibilities.",
  },
  {
    title: "Career-Oriented Learning",
    description:
      "Develop useful digital marketing knowledge and practical skills that can support your preparation for employment, freelancing, or business promotion.",
  },
];

const placementSupport = [
  {
    title: "Career Guidance",
    description:
      "Get guidance to understand career paths, relevant job roles, and the skills commonly expected in the digital marketing industry.",
  },
  {
    title: "Industry Exposure",
    description:
      "Explore relevant industry information and professional practices to understand how digital marketing agencies and businesses operate.",
  },
  {
    title: "Resume Building",
    description:
      "Learn how to organize your qualifications, projects, practical experience, and skills into a clear and professional resume.",
  },
  {
    title: "Interview Preparation",
    description:
      "Prepare for job interviews by improving your communication, understanding common interview topics, and presenting your digital marketing knowledge confidently.",
  },
  {
    title: "Internship Guidance",
    description:
      "Explore internship opportunities and understand how practical industry experience can help strengthen your professional profile, subject to availability.",
  },
  {
    title: "Ongoing Career Support",
    description:
      "Access available career guidance and learning support after course completion to help you plan your next steps in digital marketing.",
  },
];

const structuredApproach = [
  {
    title: "Foundational Knowledge",
    description:
      "Start with the fundamental principles of digital marketing. Understand how online marketing works, explore important channels, and build a strong base for advanced learning.",
  },
  {
    title: "Specialized Learning Areas",
    description:
      "Explore different areas of digital marketing, including SEO, social media, paid advertising, content strategy, and analytics, according to your learning interests.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through multimedia resources, video lessons, quizzes, practical examples, and assignments that encourage active participation.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through practical activities and projects. Develop a better understanding of how digital marketing strategies work in different situations.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Understand relevant tools, techniques, and trends used in digital marketing to keep your knowledge aligned with industry developments.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Benefit from professional guidance and explanations that connect digital marketing theory with practical business applications.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Organize your learning around your schedule and progress through the course according to the available online learning structure.",
  },
  {
    title: "Personalized Support",
    description:
      "Get assistance with learning questions, assignments, and course-related topics through the support options available in your program.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for professional opportunities with available career guidance, resume support, interview preparation, and internship-related information.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 rounded-full bg-[#d99a32]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99a32]/50 text-sm font-bold text-[#c58a27] transition-all duration-300 group-hover:bg-[#d99a32] group-hover:text-white">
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

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d99a32] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

export default function BestOnlineDigitalMarketingCoursesMaharashtra() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center px-5 py-14">
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2aa48]">
            Eduratnam Education
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Best Online Digital Marketing Courses in Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We aim to provide online learning
              experiences that empower individuals with the knowledge and
              skills needed to understand the ever-evolving digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online digital marketing courses in Maharashtra are designed
              to help aspiring marketers, students, entrepreneurs, and working
              professionals explore digital strategies and develop practical
              knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-lg md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e2aa48]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam Education</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Digital Marketers in Maharashtra"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the tools and knowledge necessary to navigate the digital
            world successfully. We understand the importance of staying
            informed in a competitive market. Our courses focus on relevant
            trends, strategies, and technologies to support a comprehensive
            learning experience.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              description="To help aspiring digital marketers in Maharashtra develop relevant knowledge and practical skills through accessible, structured, and engaging online education."
            />
            <InfoCard
              title="Our Commitment"
              description="Eduratnam is committed to encouraging excellence, innovation, and continuous learning by providing a supportive educational environment for learners at different stages."
            />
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
            Choosing the right online course can make a difference in your
            learning journey. Eduratnam focuses on relevant course content,
            flexible online learning, practical activities, and professional
            guidance to help learners build their digital marketing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a32] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Online Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve your
              skills or a newcomer exploring digital marketing, Eduratnam aims
              to provide learning opportunities that support your goals.
              Discover online digital marketing education and take the next
              step toward developing your digital expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Benefits"
            title="Explore Online Digital Marketing Courses at Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam's online digital marketing courses are designed to
            introduce learners to important marketing concepts and practical
            applications. Explore different areas of digital marketing and
            develop an understanding of strategies used by businesses in the
            online world.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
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

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career and Placement Assistance in Digital Marketing"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step toward exploring
            professional opportunities. Eduratnam also emphasizes career
            preparation by helping learners understand job expectations,
            improve their professional presentation, and explore relevant
            career paths.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold text-white">
              Prepare for Your Digital Marketing Career
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Develop your skills, understand professional expectations, and
              prepare for opportunities in digital marketing. Available career
              guidance and placement assistance may vary depending on the
              course and program arrangements.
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
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we follow a structured learning approach designed to
            help students understand digital marketing concepts step by step.
            Our methodology combines foundational knowledge, interactive
            learning, practical application, and career-oriented guidance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {structuredApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience That Supports Your Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and explore a structured approach that combines
              online education with practical learning. Build your
              understanding, strengthen your skills, and take confident steps
              toward your digital marketing goals in Maharashtra.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
            Start Learning Today
          </p>
          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Unlock Your Potential with Eduratnam
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward digital excellence with Eduratnam's
            online digital marketing courses. Explore new skills, gain
            practical knowledge, and work toward your professional goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-[#d99a32] bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-transparent hover:text-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
