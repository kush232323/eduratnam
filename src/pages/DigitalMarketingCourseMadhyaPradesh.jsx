
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn the fundamentals of SEO, keyword research, on-page optimization, technical SEO, and link-building strategies to improve website visibility and organic search performance.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to use social media platforms to create engaging content, connect with target audiences, build brand awareness, and support business growth.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, campaign planning, audience targeting, budget management, and performance optimization to understand how PPC campaigns work.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn how to plan and create valuable content that connects with audiences, supports brand communication, and contributes to digital marketing goals.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand website and campaign analytics, performance measurement, reporting methods, and how data can support better marketing decisions.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    description:
      "Learn digital marketing concepts through expert-led instruction, practical explanations, and insights into strategies used in the professional marketing environment.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop practical knowledge through assignments, case studies, projects, and exercises that help connect theoretical concepts with real-world applications.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important areas of digital marketing.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with digital marketing tools and technologies used for website optimization, content planning, campaign management, and performance analysis.",
  },
  {
    title: "Career Guidance",
    description:
      "Prepare for professional opportunities with guidance on resume development, interview preparation, career planning, and exploring relevant job openings.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available learning formats, including online sessions and suitable batch schedules, according to your course options and personal commitments.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Build a broader understanding of SEO, social media, PPC advertising, content marketing, and analytics to develop skills relevant to different digital marketing roles.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through available learning activities, discussions, workshops, and networking opportunities.",
  },
  {
    title: "Learning and Growth",
    description:
      "Develop your knowledge through structured education, practical learning, and continuous improvement to support your long-term digital marketing goals.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Our course combines theoretical concepts with practical activities, helping learners understand digital marketing from different perspectives and develop a well-rounded foundation.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through hands-on exercises, case studies, and projects that encourage you to apply digital marketing concepts to practical situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore course topics that reflect important digital marketing practices, emerging technologies, current tools, and changing industry requirements.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through structured instruction and practical insights from experienced professionals who help explain digital marketing concepts and their applications.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Get learning assistance and guidance to address questions, understand difficult concepts, and make progress according to your individual learning requirements.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Work through practical assignments and projects that help you understand campaign planning, content development, optimization, and marketing performance.",
  },
  {
    title: "Interactive Learning",
    description:
      "Participate in discussions, collaborative activities, and interactive learning sessions that encourage knowledge sharing and a better understanding of course topics.",
  },
  {
    title: "Career Development Support",
    description:
      "Prepare for your professional journey with career guidance, resume-building support, interview preparation, and job opportunity assistance where available.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a certificate after successfully completing the course and meeting the applicable requirements. It can help demonstrate your learning and the digital marketing topics you have studied.",
  },
  {
    title: "Learning Resources",
    description:
      "Explore available educational resources and relevant materials that can help you revise important concepts and continue developing your digital marketing knowledge.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and professionals through available community activities, knowledge-sharing opportunities, and professional interactions.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Continue exploring new digital marketing concepts, tools, and strategies through relevant learning resources and additional educational opportunities.",
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance on possible digital marketing career paths, specialization areas, professional development, and ways to prepare for employment opportunities.",
  },
  {
    title: "Job Opportunity Assistance",
    description:
      "Receive guidance on resume preparation, interview skills, and identifying relevant job opportunities. Assistance depends on available services and applicable course terms.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Explore how digital marketing knowledge can support business promotion, online brand development, customer engagement, and your entrepreneurial interests.",
  },
  {
    title: "Professional Networking",
    description:
      "Make use of available networking and learning activities to exchange ideas, connect with other learners, and understand developments in the digital marketing industry.",
  },
  {
    title: "Revision and Learning Support",
    description:
      "Revisit available course resources and learning materials according to the access terms of your course to refresh important concepts and strengthen your understanding.",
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

function DigitalMarketingCourseMadhyaPradesh() {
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
            Digital Marketing Course in Madhya Pradesh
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
              Your Gateway to Digital Success!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our
              comprehensive digital marketing course in Madhya Pradesh.
              At Eduratnam, we understand the dynamic landscape of
              the digital world and are committed to helping learners
              develop the knowledge and skills needed to excel in
              digital marketing.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our expert-led learning approach combines industry
              insights, practical exercises, and a structured curriculum
              covering essential digital marketing topics. Develop
              your understanding of the tools and strategies used
              in today's online business environment.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner or a professional looking
              to improve your existing skills, Eduratnam provides
              learning opportunities to help you work towards your
              digital marketing goals.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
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

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore Our Digital Marketing Course Modules"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course is designed to introduce
            learners to important areas of online marketing. Explore
            essential concepts, understand practical strategies,
            and develop skills that can support your digital
            marketing journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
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
              Take the First Step Towards Digital Success
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Enroll in the digital marketing course in Madhya
              Pradesh and begin exploring the knowledge and skills
              required in the digital world. Join Eduratnam and
              turn your interest in digital marketing into
              practical expertise.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on creating a learning experience
            that combines professional guidance, practical
            understanding, and relevant course content. Our
            approach is designed to help learners build confidence
            and develop a strong foundation in digital marketing.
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

          <div className="mt-9 border-l-4 border-[#d99b32] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Make Eduratnam Your Learning Partner
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Choose a structured learning journey that helps you
              understand digital marketing, develop practical
              abilities, and explore professional opportunities
              in the growing digital industry.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Excellence in Madhya Pradesh"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our approach to digital
            marketing education. Our methodology goes beyond
            traditional learning by combining practical skills,
            industry insights, and structured instruction.
            We aim to help learners understand the digital
            landscape and develop confidence through learning.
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
              Experience Learning Beyond Traditional Education
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              From foundational concepts to practical projects
              and career development guidance, our learning
              approach is designed to support your growth.
              Join Eduratnam and take a meaningful step towards
              developing your digital marketing expertise.
            </p>
          </div>

        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Beyond the Course"
            title="After-Course Benefits: Elevate Your Digital Marketing Career"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing your digital marketing course is an
            important step in your professional journey.
            At Eduratnam, we encourage continuous learning
            and skill development. Explore the different
            ways you can continue building your knowledge
            and preparing for future opportunities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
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
              Continue Growing with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Your learning journey does not have to end with
              course completion. Keep exploring new digital
              marketing concepts, improving your practical
              skills, and developing your professional profile.
              Eduratnam encourages you to keep learning and
              working towards your goals.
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
            Start Your Digital Journey
          </p>

          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Transform Your Future with Digital Marketing Skills
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the first step towards your digital marketing
            goals with Eduratnam. Explore our digital marketing
            course in Madhya Pradesh, develop practical knowledge,
            and prepare yourself for opportunities in the
            ever-evolving digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>

        </div>
      </section>

    </main>
  );
}

export default DigitalMarketingCourseMadhyaPradesh;
