
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry knowledge, real-world examples, and valuable insights into the learning process.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore an updated curriculum covering SEO, social media marketing, content marketing, analytics, and other important areas of digital marketing.",
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with video lectures, quizzes, practical exercises, and learning materials designed to make your digital marketing journey informative and effective.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online at your own pace and according to your schedule. The flexible learning format makes it convenient for students and working professionals.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after meeting the applicable course requirements and demonstrate the skills developed during your learning journey.",
  },
  {
    title: "Commitment to Excellence",
    description:
      "Eduratnam aims to create a learning environment that encourages innovation, continuous improvement, practical knowledge, and professional growth.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Understand the different aspects of digital marketing, including SEO, social media marketing, content creation, online advertising, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Learn concepts, tools, and strategies that reflect current digital marketing practices and help you understand the changing online business environment.",
  },
  {
    title: "Expert Instructors",
    description:
      "Gain knowledge through expert-led instruction, practical explanations, and examples that connect theoretical concepts with real marketing situations.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply your knowledge through practical assignments and projects that help develop problem-solving abilities and digital marketing skills.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Access online learning according to your availability and balance your studies with work, education, or other personal commitments.",
  },
  {
    title: "Career-Oriented Learning",
    description:
      "Build a stronger understanding of digital marketing practices and develop skills that can support your professional development.",
  },
];

const placementSupport = [
  {
    title: "Dedicated Career Guidance",
    description:
      "Get guidance on career planning, digital marketing roles, skill development, and the steps involved in preparing for employment opportunities.",
  },
  {
    title: "Industry Awareness",
    description:
      "Understand digital marketing job roles, workplace expectations, and industry requirements to prepare yourself for opportunities in the digital sector.",
  },
  {
    title: "Resume Building and Interview Preparation",
    description:
      "Improve your professional profile with guidance on resume preparation, presenting your skills, and preparing for digital marketing interviews.",
  },
  {
    title: "Job Opportunity Guidance",
    description:
      "Get assistance in identifying relevant job openings and understanding how to apply for positions that match your knowledge and career interests.",
  },
  {
    title: "Internship Guidance",
    description:
      "Explore relevant internship opportunities where available and understand how practical experience can help strengthen your digital marketing profile.",
  },
  {
    title: "Continued Career Support",
    description:
      "Receive career-related guidance beyond course completion, subject to the support services and terms applicable to your course.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Build a strong foundation by understanding digital marketing principles, terminology, platforms, and essential concepts before moving to advanced topics.",
  },
  {
    title: "Specialized Learning Tracks",
    description:
      "Explore specialized areas such as search engine optimization, social media marketing, content marketing, and analytics according to your interests and career goals.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through multimedia lessons, video lectures, interactive quizzes, and practical examples that make complex concepts easier to understand.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through assignments and hands-on projects that encourage you to apply digital marketing concepts to practical situations.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop knowledge of current digital marketing tools, techniques, and trends through learning content designed around changing industry requirements.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Benefit from structured lessons and professional insights that help connect classroom learning with practical digital marketing applications.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Study at your own pace and organize your learning schedule according to your personal, academic, and professional commitments.",
  },
  {
    title: "Personalized Learning Support",
    description:
      "Get learning assistance and guidance from instructors or support staff to help resolve doubts and make progress throughout your course.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for professional opportunities with career guidance, resume-building assistance, interview preparation, and internship guidance where available.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d99b32]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="shrink-0">
        <span className="text-2xl font-bold text-[#d99b32]">
          {String(number).padStart(2, "0")}
        </span>
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function BestOnlineDigitalMarketingCoursesKerala() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Best Online Digital Marketing Courses in Kerala
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam, where innovation meets education. We
              are dedicated to offering online learning experiences that help
              learners develop the knowledge and skills needed to thrive in
              today's evolving digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our mission is to equip aspiring digital marketers in Kerala
              with practical knowledge, relevant strategies, and an
              understanding of modern digital marketing technologies. Our
              courses are designed for beginners, students, and professionals
              who want to strengthen their digital marketing skills.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                EDURATNAM
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Learn. Grow. Succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us and Mission */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Our Mission and Commitment"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to make digital marketing education
            accessible, practical, and relevant. We understand the importance
            of staying ahead in a competitive market. That is why our learning
            approach focuses on current trends, essential strategies, and
            technologies used across the digital marketing industry.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99b32] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To empower learners with digital marketing knowledge,
                practical skills, and learning opportunities that support
                their personal and professional development.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b32] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to fostering a learning environment that
                promotes excellence, innovation, continuous learning, and
                practical understanding for learners at different skill
                levels.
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
            title="Why Choose Eduratnam?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on delivering a structured and engaging online
            learning experience. Our course approach combines expert
            instruction, updated learning content, practical activities, and
            flexible study options.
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
            eyebrow="Online Learning Experience"
            title="Unleash Your Potential with Our Online Digital Marketing Courses"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to elevate your digital marketing skills and stand
            out in the competitive landscape? Eduratnam's online digital
            marketing courses are designed to help learners understand
            essential marketing concepts, develop practical abilities, and
            explore the opportunities available in the digital industry.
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

          <div className="mt-9 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Build Your Digital Marketing Skills with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Learn important digital marketing concepts, explore practical
              applications, and develop the confidence to take your next step
              in the digital world. Choose a learning journey that fits your
              interests and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Support */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance in Digital Marketing"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Education is an important step towards building a successful
            career. At Eduratnam, we understand that learners may also need
            guidance when preparing for professional opportunities. Our
            career-oriented support focuses on helping students understand
            job requirements and prepare for the digital marketing industry.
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

          <div className="mt-9 border-l-4 border-[#d99b32] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Prepare for Your Professional Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Develop your knowledge, improve your professional profile, and
              explore career opportunities with suitable guidance. Placement
              and internship assistance may depend on course terms,
              eligibility, and available opportunities.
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

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our structured approach to digital
            marketing education. Our learning methodology is designed to help
            students understand essential concepts, strengthen practical
            knowledge, and develop skills relevant to the digital industry.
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

          <div className="mt-9 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience That Supports Your Growth
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              From foundational concepts to practical projects and career
              guidance, our approach aims to create a balanced learning
              experience. Join Eduratnam and take a structured step towards
              developing your digital marketing knowledge and professional
              abilities.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4b]">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Begin Your Digital Marketing Journey with Eduratnam
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards mastering digital marketing. Explore
            online learning opportunities, develop practical skills, and work
            towards your professional goals with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </main>
  );
}

export default BestOnlineDigitalMarketingCoursesKerala;
