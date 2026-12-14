
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry examples, and insights from real-world marketing activities.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore SEO, social media marketing, content creation, paid advertising, analytics, and other important topics through structured learning modules.",
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with video lessons, quizzes, assignments, practical exercises, and projects designed to make online learning informative and engaging.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online at your own pace and manage your studies alongside professional, academic, and personal commitments, subject to course access terms.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully completing the course requirements and applicable assessments.",
  },
  {
    title: "Our Commitment",
    description:
      "We aim to create a learning environment that encourages excellence, innovation, creativity, and continuous professional development.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Build a strong foundation in digital marketing through topics such as SEO, social media marketing, content creation, email marketing, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Explore updated concepts, digital platforms, tools, and marketing practices to understand the changing online business environment.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn through expert guidance, practical explanations, industry examples, and insights that connect theoretical concepts with actual marketing activities.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply your knowledge through practical assignments, campaign exercises, and projects that help you develop useful digital marketing skills.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Access online learning resources and study according to your schedule, making the course suitable for students and working professionals.",
  },
  {
    title: "Course Certification",
    description:
      "Complete the required course modules and assessments to receive an Eduratnam course-completion certificate.",
  },
];

const placement = [
  {
    title: "Career Guidance",
    description:
      "Get guidance to understand digital marketing career paths, professional roles, skill requirements, and possible opportunities in the industry.",
  },
  {
    title: "Resume Building",
    description:
      "Learn how to prepare a professional resume that highlights your digital marketing knowledge, practical projects, and relevant skills.",
  },
  {
    title: "Interview Preparation",
    description:
      "Improve your interview confidence through preparation guidance, common interview topics, and practical communication tips.",
  },
  {
    title: "Industry Awareness",
    description:
      "Understand the expectations of digital marketing agencies, businesses, and organizations when hiring marketing professionals.",
  },
  {
    title: "Internship Guidance",
    description:
      "Explore relevant internship opportunities and learn how practical experience can support your professional development, subject to availability.",
  },
  {
    title: "Placement Assistance",
    description:
      "Receive available placement assistance and career support after course completion. Job opportunities and selection depend on employer requirements and individual performance.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Start with the fundamentals of digital marketing, including online business concepts, search engines, audience research, and marketing channels.",
  },
  {
    title: "Specialized Learning Paths",
    description:
      "Explore different areas such as SEO, social media marketing, content strategy, paid advertising, and analytics according to your learning interests.",
  },
  {
    title: "Interactive Learning",
    description:
      "Understand concepts through multimedia learning resources, video lessons, quizzes, discussions, and practical learning activities.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through hands-on assignments, campaign exercises, and projects based on digital marketing situations.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop an understanding of current marketing platforms, tools, strategies, and trends through relevant learning content.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Benefit from expert guidance, practical explanations, and examples that help connect digital marketing theory with professional applications.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn at your own pace with available online resources and flexible study arrangements that support different schedules.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning assistance, feedback, and guidance to address questions and improve your understanding throughout the course.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for professional opportunities with available career guidance, resume support, interview preparation, and placement assistance.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69b35] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d69b35]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c58a27]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function BestOnlineDigitalMarketingCoursesArunachalPradesh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ad4c]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses in Arunachal Pradesh
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d69b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We offer online digital marketing
              learning experiences designed to help individuals develop
              relevant knowledge and practical skills for the evolving digital
              landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, entrepreneur,
              or beginner, our courses help you understand digital marketing
              concepts, explore modern tools, and work toward your professional
              goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d69b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold tracking-wide text-white">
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
            title="Empowering Digital Marketers Through Education"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            in Arunachal Pradesh with the knowledge and tools needed to
            understand the digital world. We recognize the importance of
            staying informed in a competitive market, which is why our
            learning content focuses on relevant trends, strategies, platforms,
            and technologies.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To provide accessible and practical digital marketing
                education that helps learners develop relevant skills and
                confidence for professional growth.
              </p>
            </div>

            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to foster a learning environment that promotes
                excellence, innovation, creativity, and continuous improvement
                for learners at different experience levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="A Better Way to Learn Digital Marketing Online"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our online learning approach combines expert guidance, updated
            course content, interactive resources, and flexible study options
            to help learners build a strong foundation in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Online Courses"
            title="Unleash Your Potential with Digital Marketing"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam's online digital marketing courses are designed to
            introduce learners to essential marketing concepts while
            encouraging practical application. Explore different areas of
            digital marketing and develop skills that can support your
            professional journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Take the Next Step in Your Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-white/80">
              Build your understanding of SEO, social media, content
              marketing, paid campaigns, and analytics through structured
              online learning with Eduratnam.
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
            Learning digital marketing is an important step toward exploring
            professional opportunities. Eduratnam aims to support learners
            with career preparation, practical guidance, and available
            placement assistance as they move from education toward employment.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placement.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Prepare for Your Professional Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your professional profile, understand employer
              expectations, and prepare for digital marketing opportunities.
              Career guidance and placement assistance are provided subject to
              available services and opportunities; employment is not
              guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Structured Approach"
            title="A Learning Method Designed for Digital Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we follow a structured learning approach that
            combines foundational knowledge, specialized topics, interactive
            content, and practical exercises. Our objective is to help learners
            understand digital marketing and gradually develop the skills
            needed to apply their knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Education That Goes Beyond Traditional Learning
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach focuses on helping learners understand, practice,
              and improve. From foundational concepts to practical assignments
              and career preparation, every learning step is intended to
              support your growth in the digital marketing field.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e4ad4c]">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
            Learn Digital Marketing Online with Eduratnam
          </h2>

          <p className="mb-9 text-[15px] leading-[1.9] text-white/75">
            Start building your digital marketing knowledge with flexible
            online learning, practical activities, expert guidance, and career
            support. Take the next step toward your goals with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}