
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and relevant examples to help you understand digital marketing concepts.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing areas, including SEO, social media marketing, content marketing, email marketing, paid advertising, and analytics.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your understanding through practical exercises, case studies, assignments, and project-based activities that help connect theory with application.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully fulfilling the applicable course requirements and assessments.",
  },
  {
    title: "Career Support",
    description:
      "Get career-oriented guidance that may include resume-building tips, interview preparation, and information about relevant professional opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats, including online sessions and other class options, depending on the course schedule and availability.",
  },
  {
    title: "Learning Resources",
    description:
      "Develop your skills with relevant learning materials, practical activities, and digital marketing resources that support your educational journey.",
  },
];

const aboutBenefits = [
  {
    title: "Educational Excellence",
    description:
      "Eduratnam aims to deliver quality digital marketing education through structured learning content, professional guidance, and relevant practical examples.",
  },
  {
    title: "Innovative Learning",
    description:
      "Explore learning methods that combine explanations, practical activities, assignments, and current digital marketing concepts.",
  },
  {
    title: "Holistic Approach",
    description:
      "Build a broad understanding of the digital ecosystem through SEO, social media, content marketing, email marketing, analytics, and other important topics.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through practical exercises, projects, and case studies that help you understand how digital marketing strategies work.",
  },
  {
    title: "Career Development",
    description:
      "Prepare for professional opportunities with career guidance, resume support, interview preparation, and relevant learning assistance, subject to availability.",
  },
  {
    title: "Flexible Learning",
    description:
      "Choose from available learning formats and schedules that can help you balance your studies with personal and professional responsibilities.",
  },
  {
    title: "Eduratnam Learning Community",
    description:
      "Explore opportunities to interact with fellow learners, exchange ideas, and learn more about the changing digital marketing industry.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "We believe in learning by doing. Practical exercises, case studies, assignments, and project-based activities help you apply digital marketing concepts in different scenarios.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore course content covering relevant digital marketing trends, tools, techniques, and best practices to develop an understanding of the current digital landscape.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Every learner has different goals. Explore relevant learning areas and available course formats according to your interests, experience, and professional aspirations.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Get learning guidance and practical insights from experienced professionals through the mentorship and support options available in your course.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Digital marketing changes regularly. Develop a habit of continuous learning by exploring updated resources, industry developments, and relevant educational materials.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Understand the role of digital marketing tools and analytics resources through practical activities and examples relevant to the industry.",
  },
  {
    title: "Outcome-Oriented Learning",
    description:
      "Build knowledge and practical confidence that can support your goals, whether you want to improve your career prospects, work with clients, or promote your own business.",
  },
];

const mastery = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Explore important digital marketing modules covering SEO, content strategy, social media marketing, online advertising, and analytics. Develop a broad understanding of the different areas of digital marketing.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Apply your knowledge through practical projects and assignments. Understand how to plan digital campaigns, analyze information, and develop marketing strategies for different objectives.",
  },
  {
    title: "Industry Insights from Experienced Professionals",
    description:
      "Learn about digital marketing practices and emerging trends through professional guidance, relevant examples, and practical explanations.",
  },
  {
    title: "Personalized Learning for Your Goals",
    description:
      "Explore learning areas that match your interests and career objectives. Whether you are a beginner or an experienced professional, focus on developing skills relevant to your journey.",
  },
  {
    title: "Mentorship for Guided Learning",
    description:
      "Get guidance on course topics, practical activities, industry practices, and career-related questions through the available learning support.",
  },
  {
    title: "Continuous Learning for Future-Ready Skills",
    description:
      "Stay informed about changes in digital marketing through relevant learning resources, industry updates, and opportunities to expand your knowledge.",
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

export default function DigitalMarketingClassesManipur() {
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
            Digital Marketing Classes in Manipur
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
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive Digital Marketing Classes in Manipur. If you are
              ready to develop your skills and understand the dynamic world of
              online marketing, our learning programs can help you explore
              essential digital marketing concepts.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, a student, or a working professional,
              Eduratnam aims to provide relevant knowledge and practical
              learning experiences to help you progress in the digital
              landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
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

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Classes?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on helping learners understand the digital
            marketing ecosystem through structured course content, practical
            activities, and professional guidance. Explore the learning
            benefits that can support your digital marketing journey.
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

          <div className="mt-10 border-l-4 border-[#d99a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve
              your skills or a beginner eager to enter digital marketing,
              Eduratnam can help you explore the art and science of online
              marketing. Take the next step toward your learning goals.
            </p>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to develop their knowledge and skills for the digital age. Our
            focus is on providing relevant digital marketing education that
            helps learners understand online platforms, marketing strategies,
            and the opportunities available in the digital ecosystem.
          </p>

          <div className="mb-10 border-l-4 border-[#d99a32] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Our Vision
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our vision is to encourage personal and professional growth in
              the digital world by helping learners build relevant skills,
              develop creative thinking, and understand the power of digital
              marketing for careers and businesses.
            </p>
          </div>

          <h3 className="mb-6 text-xl font-bold text-[#173957]">
            What Makes Eduratnam a Learning Destination?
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

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold text-white">
              Your Digital Journey Begins Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Whether you are an experienced professional aiming to upskill
              or a newcomer eager to explore digital marketing, Eduratnam
              provides a learning environment focused on knowledge, practical
              understanding, and continuous development.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Nurturing Digital Mastery Through Practical Learning"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. Our learning approach
            combines practical activities, strategic thinking, professional
            guidance, and continuous learning to help learners understand the
            changing digital landscape.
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

          <div className="mt-10 border-l-4 border-[#d99a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Confidence
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach is designed to support your learning journey
              through practical understanding, relevant resources, and
              guidance. Develop your digital marketing knowledge and work
              toward your personal and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Mastery */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Digital Marketing Mastery"
            title="Navigating Success with Our Learning Approach"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing involves multiple skills, tools, and strategies.
            Eduratnam aims to provide a comprehensive learning experience
            through relevant modules, hands-on activities, professional
            insights, and opportunities for continuous development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {mastery.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to explore the world of digital marketing and
              develop skills for the future? Join Eduratnam and experience a
              learning journey focused on practical knowledge, industry
              understanding, and continuous improvement. Your digital
              learning journey begins here!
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
            Start Your Journey
          </p>
          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Build Your Future with Digital Marketing
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore digital marketing classes with Eduratnam. Develop
            practical knowledge, understand online marketing strategies, and
            take the next step toward your learning and career goals.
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
