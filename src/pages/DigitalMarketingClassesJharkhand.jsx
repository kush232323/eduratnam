
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing trainers who share practical knowledge, industry insights, and real-world examples to help you understand modern marketing strategies.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing topics, including SEO, social media marketing, content marketing, email marketing, paid advertising, and analytics.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your understanding through practical exercises, projects, case studies, and campaign-based activities that connect concepts with real-world applications.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements may receive an Eduratnam course completion certificate documenting their learning.",
  },
  {
    title: "Career Support",
    description:
      "Get career-oriented guidance, resume preparation assistance, interview preparation, and information about relevant opportunities where available.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available classroom, online, and blended learning formats according to your schedule, learning preferences, and program availability.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Learn in a supportive environment with access to relevant digital tools, learning resources, and practical activities.",
  },
];

const aboutBenefits = [
  {
    title: "Educational Excellence",
    description:
      "We focus on structured digital marketing education supported by practical concepts, relevant examples, and guidance from experienced trainers.",
  },
  {
    title: "Innovative Learning",
    description:
      "Explore learning methods that combine updated course topics, practical activities, and digital resources to understand the changing online landscape.",
  },
  {
    title: "Holistic Approach",
    description:
      "Develop a broad understanding of SEO, social media, content marketing, email marketing, paid advertising, and analytics.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through relevant projects, case studies, exercises, and digital marketing activities.",
  },
  {
    title: "Career Development",
    description:
      "Build professional skills through career guidance, resume preparation, interview practice, and available placement assistance.",
  },
  {
    title: "Flexible Learning",
    description:
      "Choose from available classroom and online learning formats to make your educational journey more convenient.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "Our learning approach emphasizes practical activities, projects, case studies, and simulations that help you apply digital marketing concepts in relevant scenarios.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore course topics that reflect important digital marketing practices, tools, strategies, and developments across online platforms.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Explore learning areas according to your interests, experience, and professional goals, with available learning formats suited to different requirements.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Receive learning guidance and practical insights from experienced trainers to help you understand industry concepts and work towards your goals.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Keep developing your knowledge by exploring relevant updates, industry resources, emerging technologies, and changing digital marketing practices.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with relevant digital marketing tools and resources used for SEO, social media management, content planning, and campaign analysis.",
  },
  {
    title: "Outcome-Oriented Learning",
    description:
      "Develop practical knowledge and professional confidence to support your career development, business goals, or interest in digital marketing.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Explore essential digital marketing modules covering SEO, content strategy, social media marketing, paid advertising, email marketing, and analytics to develop a broad understanding of the digital landscape.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Apply your knowledge through practical projects involving digital campaign planning, content creation, keyword research, performance analysis, and marketing strategy development.",
  },
  {
    title: "Industry Insights from Experienced Trainers",
    description:
      "Understand industry trends, marketing practices, and real-world challenges through practical examples and guidance from experienced digital marketing professionals.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Build your learning journey around your interests and goals. Whether you are a beginner or an experienced professional, explore relevant topics and learning activities.",
  },
  {
    title: "Mentorship for Guided Learning",
    description:
      "Get guidance on course topics, practical activities, professional development, and understanding the changing digital marketing environment.",
  },
  {
    title: "Continuous Learning for Future-Ready Skills",
    description:
      "Develop a habit of continuous learning by staying informed about digital marketing updates, tools, technologies, and evolving industry practices.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div className="mt-5 h-[3px] w-16 bg-[#d69a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d69a35]/50 text-sm font-bold text-[#c58b2c] transition-colors group-hover:bg-[#d69a35] group-hover:text-white">
        {String(number).padStart(2, "0")}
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

function InfoCard({ title, description }) {
  return (
    <div className="border-l-[3px] border-[#d69a35] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">
        {title}
      </h3>

      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingClassesJharkhand() {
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

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0aa4e] sm:text-sm">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Classes In Jharkhand
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d69a35]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a35]" />

            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the power of digital marketing with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>.
              Our comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing Classes in Jharkhand
              </strong>{" "}
              are designed to help learners understand the digital
              landscape and develop the knowledge and practical skills
              needed to explore opportunities in online marketing.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a marketing professional looking to improve
              your skills or a beginner interested in starting a digital
              marketing journey, explore structured learning and practical
              concepts with Eduratnam.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing classes"
              className="relative z-10 h-[300px] w-full object-cover shadow-lg sm:h-[370px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                LEARN. PRACTICE. GROW.
              </p>

              <p className="mt-1 text-xs text-gray-200">
                Build Your Digital Skills
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we focus on providing a learning experience that
            combines relevant course content, practical activities, expert
            guidance, and flexible learning options. Our goal is to help
            learners build a useful understanding of digital marketing.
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

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Enroll Today and Transform Your Future!
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Take the next step towards developing your digital marketing
              skills. Explore practical learning, understand online
              marketing strategies, and build knowledge that can support
              your personal and professional goals.
            </p>
          </div>

        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Know About Us"
            title="About Eduratnam: Transforming Futures Through Digital Excellence"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering
            individuals to thrive in the digital age. We aim to help
            learners understand the changing world of online marketing
            through structured education, practical knowledge, and
            industry-relevant learning experiences.
          </p>

          <h3 className="mb-5 text-xl font-bold text-[#173957]">
            Our Vision
          </h3>

          <p className="mb-10 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Our vision is to support personal and professional growth
            through digital marketing education. We aim to encourage
            learners to use digital knowledge creatively and confidently
            in their careers, businesses, and professional journeys.
          </p>

          <h3 className="mb-6 text-xl font-bold text-[#173957]">
            Why Eduratnam?
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {aboutBenefits.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Your Digital Journey Begins Here
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are an experienced professional aiming to
              upskill or a newcomer eager to explore digital marketing,
              Eduratnam offers a learning environment focused on knowledge,
              practical understanding, and professional development.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. Our approach
            combines practical learning, strategic thinking, guidance,
            and relevant industry concepts to help learners understand
            and navigate the changing digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Learn Digital Marketing with Confidence
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Our aim is to help you develop relevant digital marketing
              knowledge through practical activities, learning resources,
              and guidance. Build your understanding and take confident
              steps towards your digital marketing goals with Eduratnam.
            </p>
          </div>

        </div>
      </section>

      {/* Unique Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Learning Excellence"
            title="Navigating Success: Our Unique Approach to Digital Marketing Mastery"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Our learning approach is designed to help learners build
            digital marketing knowledge step by step. From understanding
            essential modules to applying practical strategies, we focus
            on developing a balanced learning experience.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Are you ready to develop your digital marketing skills and
              explore the opportunities of the online world? Join Eduratnam
              and experience a learning journey that combines practical
              knowledge, industry insights, and professional development.
              Your digital success journey begins here!
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0aa4e]">
            Start Your Journey
          </p>

          <h2 className="mb-5 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Discover Digital Marketing Excellence with Eduratnam!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-8 text-[15px] leading-[2] text-gray-200">
            Take your first step towards digital marketing excellence.
            Learn essential strategies, develop practical knowledge, and
            explore new opportunities with Eduratnam. Your digital journey
            starts here!
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69a35] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>

        </div>
      </section>

    </main>
  );
}
