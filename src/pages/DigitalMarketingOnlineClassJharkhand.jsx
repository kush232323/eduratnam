
import React from "react";

const onlineClassFeatures = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Explore digital marketing concepts with an understanding of local market needs and broader industry practices. Develop skills that can be applied across different business environments.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Learn through practical activities, case studies, projects, and examples that help you understand how digital marketing strategies are used in real situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study important digital marketing topics, tools, and techniques, including SEO, social media marketing, paid advertising, content marketing, and analytics.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your knowledge according to your current skill level and learning goals, whether you are starting as a beginner or improving existing digital marketing skills.",
  },
  {
    title: "Technology-Driven Learning",
    description:
      "Use online learning methods and relevant digital tools to understand marketing concepts and participate in interactive learning activities.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive guidance and feedback during your learning journey to help clarify concepts, improve practical understanding, and work towards your goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and participate in available collaborative activities to exchange ideas and develop professional connections.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "Our online class focuses on practical learning through projects, case studies, and exercises that help you apply theoretical concepts in a practical context.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Learning support is designed to accommodate different experience levels, helping beginners understand fundamentals and experienced learners strengthen their knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore digital marketing subjects that reflect current industry practices and learn about the tools and techniques used in online marketing.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical insights, useful examples, and guidance related to the digital marketing field.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Experience online learning through digital tools, interactive sessions, and relevant practical activities that support your understanding of marketing concepts.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Use assessments, exercises, and constructive feedback to understand your progress, identify areas for improvement, and strengthen your skills.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in learning discussions and collaborative activities where available. Connect with other learners and exchange ideas about digital marketing.",
  },
  {
    title: "Placement Assistance",
    description:
      "Access career guidance and placement assistance where available, which may include resume preparation, interview support, and information about relevant opportunities.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help you demonstrate the learning you have completed.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit course concepts and learning materials according to the access period and terms provided with your enrollment.",
  },
  {
    title: "Alumni Connections",
    description:
      "Connect with fellow learners and alumni through available community activities and networking opportunities.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Continue developing your knowledge through relevant learning materials, workshops, webinars, and additional resources when available.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Receive career support that may include resume guidance, interview preparation, and information about relevant job opportunities.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Get guidance on digital marketing career paths, specialization options, and professional development based on your interests and goals.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning options to strengthen your knowledge in selected areas of digital marketing. Discounts, if any, depend on current offers.",
  },
  {
    title: "Industry Events and Networking",
    description:
      "Participate in relevant events, seminars, and networking activities when available to learn about industry developments and connect with others.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69b36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69b36]">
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

const InfoCard = ({ title, description }) => (
  <div className="border-l-[3px] border-[#d69b36] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

export default function DigitalMarketingOnlineClassJharkhand() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-12 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0aa48]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-bold uppercase text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Jharkhand
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d69b36]" />
        </div>
      </section>

      {/* Introduction / About Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              digital marketing online class in Jharkhand for students,
              professionals, and entrepreneurs.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert-led instruction, interactive learning, practical
              activities, and flexible learning options, we aim to help
              learners understand the digital landscape and build useful
              marketing skills.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wide text-white">
              EDURATNAM
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Learn With Us"
            title="What Sets Apart Our Digital Marketing Online Class in Jharkhand?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Embark on a learning journey with Eduratnam, where practical
            knowledge, flexible online learning, and industry-relevant
            subjects come together to support your digital marketing goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {onlineClassFeatures.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on a Journey of Digital Excellence
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to become a digital marketing professional,
              improve your business knowledge, or explore an entrepreneurial
              venture, Eduratnam can support your learning journey. Join our
              digital marketing online class in Jharkhand and start building
              your understanding of the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our approach to delivering a digital marketing online class in
            Jharkhand focuses on a holistic learning experience. We combine
            practical activities, guided instruction, and relevant course
            content to help learners develop digital marketing knowledge.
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

          <div className="mt-8 border-l-4 border-[#d69b36] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Knowledge Meets Innovation
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam's learning approach brings together practical
              knowledge, technology-supported learning, and guidance.
              Develop your skills step by step and prepare to explore the
              opportunities available in digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="Unlocking After-Course Benefits"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our online class in Jharkhand is an important
            milestone in your learning journey. Eduratnam aims to provide
            continued learning resources and career-oriented support through
            the services and opportunities available to learners.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Continue Growing with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Your learning journey can continue beyond the online
              classroom. Make use of available learning resources, career
              guidance, and networking opportunities to keep improving
              your digital marketing knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0aa48]">
            Start Learning Online
          </p>
          <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>
          <p className="mb-8 text-[15px] leading-[1.95] text-gray-300">
            Take the first step towards digital excellence with Eduratnam's
            digital marketing online class in Jharkhand. Build practical
            knowledge, explore new skills, and move forward with confidence
            in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}
