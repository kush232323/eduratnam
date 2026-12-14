
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing trainers who share practical knowledge, industry insights, and real-world examples to help you understand online marketing strategies.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore an updated learning curriculum covering SEO, social media marketing, paid advertising, content creation, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Interactive Online Learning",
    description:
      "Engage with available video lessons, quizzes, practical exercises, and project-based activities that make online learning informative and engaging.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online according to your schedule and at a comfortable pace, making it easier to balance education with professional and personal commitments.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements may receive an Eduratnam course completion certificate documenting their learning.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to create a supportive learning environment that encourages excellence, innovation, creativity, and continuous professional development.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Build a well-rounded understanding of digital marketing through topics such as SEO, social media marketing, content creation, paid campaigns, email marketing, and analytics.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Explore relevant tools, marketing practices, platform updates, and strategies to understand the changing requirements of the digital marketing industry.",
  },
  {
    title: "Expert Instructors",
    description:
      "Learn important concepts with guidance from experienced trainers who connect theoretical knowledge with practical digital marketing examples.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply your knowledge through practical exercises such as keyword research, content planning, SEO activities, social media campaigns, and marketing strategy development.",
  },
  {
    title: "Flexible and Accessible Learning",
    description:
      "Access available online learning resources and study materials according to your schedule and the course format.",
  },
  {
    title: "Professional Skill Development",
    description:
      "Strengthen your understanding of digital marketing concepts and develop practical skills that can support your professional development.",
  },
];

const placementSupport = [
  {
    title: "Career Guidance",
    description:
      "Get guidance to understand digital marketing career paths, relevant job roles, required skills, and opportunities in the online marketing industry.",
  },
  {
    title: "Industry Awareness",
    description:
      "Understand the expectations of digital marketing employers and explore the skills commonly required for different professional roles.",
  },
  {
    title: "Resume Building",
    description:
      "Learn how to prepare a professional resume that highlights your digital marketing knowledge, practical projects, and relevant skills.",
  },
  {
    title: "Interview Preparation",
    description:
      "Improve your interview readiness through guidance on common questions, communication skills, and presenting your knowledge confidently.",
  },
  {
    title: "Internship and Job Opportunities",
    description:
      "Explore relevant internship and employment opportunities where available. Opportunities depend on eligibility, employer requirements, and availability.",
  },
  {
    title: "Continued Career Support",
    description:
      "Access available career guidance and placement assistance according to the applicable program terms and support arrangements.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Build a strong foundation by understanding digital marketing principles, online platforms, target audiences, marketing channels, and essential terminology.",
  },
  {
    title: "Specialized Learning Paths",
    description:
      "Explore different areas of digital marketing, including SEO, social media marketing, paid advertising, content marketing, and analytics, according to your interests.",
  },
  {
    title: "Interactive Learning",
    description:
      "Learn through available multimedia resources, video lessons, quizzes, discussions, and practical examples that support better understanding.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your knowledge through hands-on exercises and projects that help you apply digital marketing concepts to relevant scenarios.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Understand current marketing practices, tools, technologies, and platform developments to keep your knowledge relevant.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Benefit from guidance and practical insights from experienced trainers who help explain digital marketing concepts and their applications.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Follow a learning schedule that suits your routine and make use of available online learning resources at your own pace.",
  },
  {
    title: "Personalized Support",
    description:
      "Receive learning assistance, feedback, and guidance to help address questions and improve your understanding throughout the course.",
  },
  {
    title: "Placement Support",
    description:
      "Explore career guidance, resume preparation, interview practice, and available placement assistance to support your transition towards professional opportunities.",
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

export default function BestOnlineDigitalMarketingCoursesHimachalPradesh() {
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
            Best Online Digital Marketing Courses In Himachal Pradesh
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
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a35]" />

            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>, where
              innovation meets education. We aim to provide comprehensive{" "}
              <strong className="text-[#173957]">
                best online digital marketing courses in Himachal Pradesh
              </strong>{" "}
              to help learners develop the knowledge and skills needed to
              understand the ever-evolving digital landscape.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a beginner, student, working professional, or
              entrepreneur, our online learning approach helps you explore
              digital marketing strategies, tools, and techniques at your
              own pace.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing courses"
              className="relative z-10 h-[300px] w-full object-cover shadow-lg sm:h-[370px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                LEARN. PRACTICE. GROW.
              </p>

              <p className="mt-1 text-xs text-gray-200">
                Learn Digital Skills Online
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
            title="About Eduratnam"
          />

          <p className="mb-10 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            in Himachal Pradesh with the knowledge and tools needed to
            navigate the digital world. We understand the importance of
            staying informed in a competitive online environment. Our
            learning programs introduce learners to relevant trends,
            strategies, technologies, and practical digital marketing
            concepts.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              description="To provide accessible and structured online digital marketing education that helps learners understand modern marketing channels, develop practical skills, and work towards their professional goals."
            />

            <InfoCard
              title="Our Commitment"
              description="We aim to foster a learning environment that promotes excellence, innovation, creativity, and continuous growth for beginners, students, professionals, and entrepreneurs."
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

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Choosing the right online course can help you build a strong
            foundation in digital marketing. Eduratnam focuses on relevant
            course content, interactive learning, flexibility, and practical
            skill development to support your learning journey.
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
              Unleash Your Potential with Online Digital Marketing Courses
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Develop your digital marketing knowledge with structured
              learning, relevant course topics, and practical activities.
              Explore the skills and strategies that can help you understand
              the changing digital business environment.
            </p>
          </div>

        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Explore Course Benefits"
            title="Why Choose Eduratnam's Digital Marketing Courses?"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Eduratnam's online digital marketing courses introduce learners
            to important areas of the digital marketing industry. Our
            learning approach combines course knowledge, practical
            activities, and flexible online resources to support different
            learning needs.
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
            title="Career Guidance and Placement Assistance"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Learning digital marketing is an important step towards
            professional development. At Eduratnam, career-oriented guidance
            can help learners understand job requirements, prepare for
            interviews, and explore opportunities in the digital marketing
            industry.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Prepare for Your Professional Journey
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Build your understanding of digital marketing, strengthen
              your professional profile, and explore relevant career
              opportunities. Placement and internship support depend on
              eligibility, program terms, and available opportunities.
            </p>
          </div>

        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Structured Approach"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we follow a structured approach to digital
            marketing education. Our learning methodology is designed to
            help learners understand fundamental concepts, explore
            specialized areas, apply practical knowledge, and develop
            relevant professional skills.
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

          <div className="mt-10 border-l-4 border-[#d69a35] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              A Structured Path to Digital Marketing Success
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Join Eduratnam and experience an online learning approach
              that combines foundational knowledge, practical activities,
              flexible learning, and career-oriented guidance. Develop your
              understanding of digital marketing and take confident steps
              towards your learning and professional goals.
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
            Join Eduratnam and Build Your Digital Future!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-8 text-[15px] leading-[2] text-gray-200">
            Don't settle for limited learning opportunities. Explore
            online digital marketing education with Eduratnam, develop
            practical knowledge, and take the next step towards your
            professional goals. Your digital learning journey starts here!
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