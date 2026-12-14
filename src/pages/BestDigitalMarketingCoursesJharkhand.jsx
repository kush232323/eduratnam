
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Our digital marketing courses cover the complete spectrum of digital marketing, from foundational concepts to advanced strategies and industry best practices.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through hands-on training in SEO, paid advertising, social media marketing, content creation, and other important digital marketing areas.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals who bring practical knowledge, industry insights, and real-world examples into the learning experience.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, explore learning options that match your current skills and career aspirations.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply your knowledge through hands-on projects, case studies, campaign exercises, and practical assignments.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-focused guidance through resume-building workshops, mock interviews, and networking opportunities, subject to availability.",
  },
  {
    title: "Learning Facilities",
    description:
      "Explore a learning environment designed to encourage creativity, collaboration, practical training, and innovation.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available online learning options and flexible schedules that can help you balance education with other commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners, alumni, and digital marketing enthusiasts to exchange ideas and learn from shared experiences.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Explore updated learning topics that reflect changing digital marketing trends, platforms, technologies, and industry practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation with an introduction to digital marketing channels, strategies, online promotion, and industry best practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, on-page SEO, technical SEO, link building, website optimization, and search engine visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn how to plan, create, manage, and optimize paid advertising campaigns using platforms such as Google Ads and Bing Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, campaign management, and performance analysis.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Learn content planning, storytelling, copywriting, blog creation, and strategies for developing engaging content.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, audience segmentation, email content creation, automation concepts, and campaign analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn to understand campaign data, track performance, interpret reports, and use insights to improve marketing strategies.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore product promotion, e-commerce SEO, online advertising, conversion optimization, and customer engagement strategies.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-first marketing, app promotion, location-based marketing, responsive experiences, and mobile audience engagement.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing strategies, emerging technologies, campaign optimization, and current digital marketing trends.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Learn by doing through practical projects, real-world examples, campaign exercises, and case studies that help connect theory with implementation.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study topics related to current digital marketing platforms, tools, technologies, trends, and professional practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain insights from experienced instructors and understand how digital marketing concepts are applied in practical situations.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Explore learning paths suited to different experience levels, from beginners building foundational knowledge to professionals developing specialized skills.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Improve your understanding through assessments, quizzes, practical assignments, and constructive feedback during the learning process.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, collaborative activities, workshops, and group projects to strengthen your understanding.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Prepare for professional opportunities with guidance on resumes, interview preparation, and career development.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options to make your digital marketing education easier to manage.",
  },
  {
    title: "Community and Networking",
    description:
      "Interact with learners and digital marketing enthusiasts, exchange knowledge, and build professional connections.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Develop an adaptable mindset by exploring emerging marketing practices and changes in the digital landscape.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-amber-500" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-amber-500">
        {String(number).padStart(2, "0")}
      </span>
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
    <div className="border-l-[3px] border-amber-500 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function BestDigitalMarketingCoursesJharkhand() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Jharkhand
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-amber-500" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape
              with Eduratnam, your destination for the best digital
              marketing courses in Jharkhand. We understand the
              constantly changing nature of the digital world and aim
              to equip learners with the skills and knowledge needed
              to explore opportunities in this evolving industry.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, entrepreneur, student, or
              working professional, our learning programs introduce
              you to essential digital marketing concepts and practical
              strategies.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing courses"
              className="relative z-10 h-[350px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Your Digital Marketing Journey"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in helping individuals and
            businesses develop their understanding of digital
            marketing. Our mission is to make relevant digital
            marketing knowledge accessible through structured learning
            programs designed for different experience levels.
          </p>

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Our courses focus on practical learning, industry-related
            topics, and the application of digital marketing strategies.
            Learners can explore SEO, SEM, social media marketing,
            content marketing, analytics, and other important
            disciplines.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            Through practical exercises, projects, case studies, and
            career guidance, we aim to help learners build confidence
            and prepare for different digital marketing opportunities.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To empower learners with relevant digital marketing knowledge, practical skills, and the confidence to participate in the growing digital economy."
            />
            <InfoCard
              title="Our Mission"
              description="To provide structured, accessible, and practical digital marketing education that supports learners in developing their skills and professional goals."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Build Your Future with the Right Digital Marketing Skills"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing learning program is
            an important step toward developing your skills. Eduratnam
            focuses on practical knowledge, relevant curriculum, and
            learner support to create a meaningful learning experience.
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
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Best Digital Marketing Courses in Jharkhand"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing learning topics
            designed to help you understand the major channels,
            platforms, tools, and techniques used in online marketing.
            Each course area introduces concepts that can support
            practical skill development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold md:text-2xl">
              Start Your Digital Marketing Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are starting from the basics or looking to
              expand your existing knowledge, explore the available
              Eduratnam courses and choose learning topics that align
              with your interests and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Education Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Education Approach"
            title="A Practical and Learner-Focused Approach to Digital Marketing"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that effective digital
            marketing education goes beyond traditional classroom
            learning. Our approach focuses on practical activities,
            relevant knowledge, and continuous skill development to
            help learners understand how digital marketing works in
            real-world situations.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Learn, Apply, and Keep Growing
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with changing
              technologies, platforms, and customer behavior. By
              developing practical skills and staying curious about
              new trends, you can build a strong foundation for your
              future learning and career development.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-[850px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Begin Your Journey
          </p>
          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step Towards Digital Marketing Excellence
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Explore the best digital marketing courses in Jharkhand
            with Eduratnam. Develop your knowledge, strengthen your
            practical skills, and prepare yourself to explore new
            opportunities in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
