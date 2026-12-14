
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into online learning.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore updated digital marketing topics, including SEO, social media marketing, content strategy, paid advertising, and analytics.",
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with video lessons, quizzes, practical exercises, and hands-on projects designed to make online learning informative and effective.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online at your own pace and according to your schedule, making it suitable for students, working professionals, and entrepreneurs.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the program and its required learning activities.",
  },
  {
    title: "Our Commitment",
    description:
      "We focus on creating a learning environment that encourages excellence, innovation, creativity, and continuous professional growth.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Build a broad understanding of digital marketing through topics such as SEO, social media marketing, content creation, online advertising, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Explore current digital marketing practices, tools, and strategies to understand the changing requirements of the online business landscape.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn through guidance and practical insights from experienced professionals who understand real-world digital marketing challenges.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply concepts through practical assignments and projects that help develop your skills and demonstrate your learning.",
  },
  {
    title: "Flexible Online Learning",
    description:
      "Access learning materials online and organize your study schedule around your personal, academic, or professional commitments.",
  },
  {
    title: "Professional Development",
    description:
      "Strengthen your digital marketing knowledge and build confidence to explore opportunities in different areas of the industry.",
  },
];

const placementSupport = [
  {
    title: "Dedicated Career Guidance",
    description:
      "Get career-oriented guidance to understand digital marketing roles, identify relevant opportunities, and plan your professional development.",
  },
  {
    title: "Industry Exposure",
    description:
      "Explore industry interactions and professional networking opportunities that can help you understand the digital marketing job market.",
  },
  {
    title: "Resume Building",
    description:
      "Improve your professional profile with guidance on presenting your skills, projects, learning achievements, and relevant experience.",
  },
  {
    title: "Interview Preparation",
    description:
      "Prepare for job interviews with guidance on common questions, communication skills, and explaining your practical project experience.",
  },
  {
    title: "Internship Guidance",
    description:
      "Explore relevant internship opportunities and understand how practical industry exposure can support your career development.",
  },
  {
    title: "Continued Career Support",
    description:
      "Access career guidance and placement assistance according to the support services and opportunities available through Eduratnam.",
  },
];

const structuredApproach = [
  {
    title: "Foundational Knowledge",
    description:
      "Start with the fundamental principles of digital marketing and gradually explore advanced concepts to build a strong learning foundation.",
  },
  {
    title: "Specialized Learning Tracks",
    description:
      "Explore different areas such as SEO, social media marketing, content marketing, and analytics according to your interests and career goals.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through multimedia lessons, video lectures, quizzes, and practical case studies that make online education engaging.",
  },
  {
    title: "Practical Application",
    description:
      "Work on hands-on assignments and projects to apply your knowledge and understand how digital marketing strategies work in practice.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Understand current digital marketing tools, techniques, and industry trends through learning content that evolves with the field.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain useful insights and practical perspectives through learning guidance from experienced digital marketing professionals.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Organize your online learning according to your schedule and progress through the course at a comfortable pace.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning assistance, query resolution, and guidance to help you stay on track throughout your educational journey.",
  },
  {
    title: "Placement Support",
    description:
      "Prepare for the professional world with career guidance, resume support, interview preparation, and information about relevant opportunities.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99b35]/50 text-sm font-bold text-[#c48a2e] transition group-hover:bg-[#d99b35] group-hover:text-white">
        {String(index + 1).padStart(2, "0")}
      </div>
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

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b35] bg-white p-6 shadow-[0_5px_25px_rgba(20,45,70,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function BestOnlineDigitalMarketingCoursesGujarat() {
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
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4c] sm:text-sm">
            Eduratnam Education
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Best Online Digital Marketing Courses in Gujarat
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-16 bg-[#d99b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam, where innovation meets education.
              We offer online learning experiences designed to help learners
              understand the latest digital marketing concepts and practices.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our goal is to empower individuals in Gujarat with the
              knowledge and skills needed to thrive in the ever-evolving
              digital landscape through flexible and practical online
              education.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN. PRACTICE. GROW.
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Digital Marketers Through Online Education"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital
            marketers in Gujarat with the knowledge and practical skills
            necessary to navigate the digital world. We understand the
            importance of staying ahead in a competitive market, which is
            why our online courses focus on current trends, strategies,
            tools, and technologies in digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              description="To provide accessible and structured online digital marketing education that helps learners develop relevant knowledge, practical skills, and confidence."
            />
            <InfoCard
              title="Our Commitment"
              description="We are committed to fostering a learning environment that encourages excellence, innovation, flexibility, and continuous growth for learners at different experience levels."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Learn Digital Marketing with Flexibility and Practical Knowledge"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {whyChoose.map((item) => (
              <InfoCard
                key={item.title}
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
            eyebrow="Online Course Benefits"
            title="Unleash Your Potential with Digital Marketing Education"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            Eduratnam's online digital marketing courses are designed to
            help learners build a well-rounded understanding of the field.
            From fundamental concepts to practical applications, explore
            the knowledge and skills required to understand today's
            digital marketing environment.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Skills for the Digital World
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Develop your understanding of online marketing through
              structured lessons, practical assignments, and flexible
              learning. Whether you are a student, working professional,
              or entrepreneur, online learning can help you take the next
              step toward your digital marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Placement Assistance and Career Guidance"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            Learning digital marketing is an important step toward
            professional development. Eduratnam also focuses on helping
            learners understand career opportunities and prepare for
            professional challenges through suitable career guidance
            and placement assistance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Prepare for Your Career Journey
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our career-oriented support focuses on helping learners
              present their skills, prepare for interviews, and explore
              relevant opportunities in the digital marketing field.
              Specific services and opportunities may vary based on
              availability.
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
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we take pride in our structured approach to
            digital marketing education. Our learning methodology
            combines foundational knowledge, interactive online lessons,
            practical assignments, expert guidance, and career-oriented
            support to create a comprehensive learning experience.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {structuredApproach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Structured Path to Success
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Join Eduratnam and experience an online learning approach
              that goes beyond traditional education. Build your
              knowledge, practice essential skills, and prepare to
              explore opportunities in the growing digital marketing
              industry.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4c]">
            Start Your Learning Journey
          </p>
          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Master Digital Marketing with Eduratnam!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b35]" />
          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step toward developing your digital marketing
            skills. Learn online, gain practical knowledge, and prepare
            yourself for opportunities in the evolving digital world.
            Your success story starts with Eduratnam!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
