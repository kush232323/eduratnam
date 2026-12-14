
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Learn essential digital marketing topics, including SEO, social media marketing, content creation, paid advertising, email marketing, and analytics through a structured online learning experience.",
  },
  {
    title: "Industry-Relevant Learning Content",
    description:
      "Explore digital marketing concepts, tools, and strategies that reflect current online marketing practices and help you understand the changing digital landscape.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn through guidance and practical insights from experienced instructors who help connect digital marketing theory with real-world applications.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Strengthen your understanding through practical assignments, campaign exercises, case studies, and projects that encourage you to apply what you learn.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Study through online learning resources at a pace that suits your schedule. Access your learning materials according to the course format and applicable access terms.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully fulfilling the applicable course requirements and completing your learning journey.",
  },
];

const courseBenefits = [
  {
    title: "Learn from Anywhere",
    description:
      "Access online learning resources from your preferred location and study without the need for daily classroom travel.",
  },
  {
    title: "Flexible Learning Schedule",
    description:
      "Manage your learning around work, education, and personal commitments with a self-paced approach wherever supported by the course format.",
  },
  {
    title: "Comprehensive Learning Resources",
    description:
      "Explore structured lessons and learning materials covering SEO, social media, paid advertising, content marketing, email marketing, and analytics.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Improve your understanding through video-based lessons, quizzes, practical activities, and other interactive resources where available.",
  },
  {
    title: "Practical Skill Development",
    description:
      "Apply concepts through assignments, campaign planning, and project-based activities designed to strengthen your digital marketing knowledge.",
  },
  {
    title: "Career-Oriented Knowledge",
    description:
      "Build an understanding of digital marketing roles, professional skills, campaign management, and the tools used in modern online marketing.",
  },
];

const placement = [
  {
    title: "Career Guidance",
    description:
      "Get guidance on digital marketing career paths, relevant job roles, skill requirements, and ways to prepare for opportunities in the digital industry.",
  },
  {
    title: "Resume Building Support",
    description:
      "Understand how to prepare a professional resume that highlights your digital marketing knowledge, practical assignments, projects, and relevant skills.",
  },
  {
    title: "Interview Preparation",
    description:
      "Improve your interview readiness through guidance on common questions, communication, and presenting your learning experience confidently.",
  },
  {
    title: "Industry Awareness",
    description:
      "Explore digital marketing agencies, businesses, and different types of organizations that may offer opportunities relevant to your skills and interests.",
  },
  {
    title: "Internship Guidance",
    description:
      "Understand how to search and apply for relevant internships that can help you gain practical exposure and build professional experience.",
  },
  {
    title: "Ongoing Career Support",
    description:
      "Explore available career guidance and placement assistance after course completion, subject to Eduratnam's applicable support policies and opportunities.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Start with the fundamental principles of digital marketing. Understand online business promotion, target audiences, marketing channels, and the role of digital strategies.",
  },
  {
    title: "Specialized Learning Tracks",
    description:
      "Explore different areas of digital marketing, such as SEO, social media marketing, paid advertising, content strategy, and analytics, according to your learning interests.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through engaging educational resources, video lessons, quizzes, discussions, and case studies where available to make online education more effective.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through hands-on assignments, campaign exercises, content planning, and practical projects based on digital marketing scenarios.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop an understanding of current marketing tools, platform features, campaign practices, and changing digital industry trends.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Benefit from instructor guidance, practical explanations, and examples that help connect theoretical concepts with their application in digital marketing.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Follow a learning schedule that suits your personal and professional commitments, with course access and learning flexibility according to applicable terms.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning assistance and guidance to help address questions, understand difficult topics, and make progress toward your learning goals.",
  },
  {
    title: "Placement Support",
    description:
      "Explore career guidance, resume preparation, interview support, and relevant placement assistance where available to help you prepare for professional opportunities.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`${center ? "text-center" : ""} mb-10`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 bg-[#d69b36] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d69b36]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function BestOnlineDigitalMarketingCoursesChhattisgarh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ae50]">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d69b36]" />

          <p className="mt-4 text-sm font-medium tracking-[2px] text-gray-200">
            CHHATTISGARH
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-5 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />

            <p className="text-[15px] leading-[2] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. Our online learning experience is
              designed to help learners in Chhattisgarh develop the knowledge
              and skills needed to understand the ever-evolving digital
              landscape.
            </p>

            <p className="mt-4 text-[15px] leading-[2] text-gray-600">
              Whether you are a student, working professional, entrepreneur,
              or beginner, our learning approach helps you explore modern
              marketing strategies and develop practical digital marketing
              knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing courses"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wider text-white">
              LEARN. PRACTICE. GROW.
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

          <p className="max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            in Chhattisgarh with the knowledge and practical understanding
            needed to navigate the online business environment. We recognize
            the importance of staying informed about changing digital
            marketing practices, which is why our learning approach focuses
            on relevant topics, structured lessons, and skill development.
          </p>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To help learners develop digital marketing knowledge through
                accessible online education, practical learning activities,
                and an understanding of current industry practices.
              </p>
            </div>

            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to create a learning environment that encourages
                excellence, innovation, flexibility, and continuous growth for
                beginners as well as experienced learners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Discover a Better Way to Learn Digital Marketing Online"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Explore an online learning experience that combines structured
            course content, practical activities, expert guidance, and
            flexibility to help you work toward your digital marketing goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Unleash Your Potential with Eduratnam!
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Build your understanding of SEO, social media marketing,
              content strategy, analytics, and other important digital
              marketing areas. Choose Eduratnam to begin a structured online
              learning journey and develop skills for the modern digital
              environment.
            </p>

            <a
              href="/contact"
              className="mt-6 inline-block border border-[#d69b36] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#f0bd60] transition hover:bg-[#d69b36] hover:text-[#173957]"
            >
              Enquire Now
            </a>
          </div>
        </div>
      </section>

      {/* Online Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Online Learning Benefits"
            title="Why Choose Online Digital Marketing Courses?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Online learning offers the flexibility to develop new skills
            while managing your daily responsibilities. Explore the benefits
            of learning digital marketing through an online format.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Anytime, Build Skills at Your Pace
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Make learning a part of your routine with an online approach
              that supports flexibility and consistent skill development.
              Explore digital marketing concepts and strengthen your
              understanding through lessons and practical activities.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Support"
            title="Career Guidance and Placement Assistance"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Learning digital marketing is an important step toward
            professional development. Eduratnam aims to support learners
            beyond course content through career guidance and preparation
            activities wherever available.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placement.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Take the Next Step Toward Your Career Goals
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your skills, prepare your professional profile, and
              explore relevant opportunities in the digital marketing field.
              Career guidance and placement assistance depend on available
              programs and applicable terms; employment is not guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Structured Approach"
            title="A Learning Methodology Designed for Digital Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our structured approach focuses on helping learners
            understand digital marketing step by step. From foundational
            knowledge to practical application, each learning area contributes
            to a more complete understanding of the digital marketing field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join Eduratnam and Experience Structured Online Learning
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Take a step toward developing valuable digital marketing
              knowledge. Learn essential concepts, practice relevant
              techniques, and build a stronger foundation for your digital
              journey with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2ad50]">
            Start Your Online Learning Journey
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Master Digital Marketing with Eduratnam
          </h2>

          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d69b36]" />

          <p className="text-[15px] leading-[2] text-gray-300">
            Don't settle for ordinary learning. Explore digital marketing
            through a flexible online learning experience, develop practical
            knowledge, and take the next step toward your professional goals.
            Your journey starts with Eduratnam!
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block bg-[#d69b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#173957] transition hover:bg-white"
          >
            Contact Eduratnam
          </a>
        </div>
      </section>
    </main>
  );
}
