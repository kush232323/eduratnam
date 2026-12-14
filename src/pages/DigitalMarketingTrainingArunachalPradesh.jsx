
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced industry professionals who share practical knowledge, real-world insights and guidance about the evolving digital marketing landscape.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing subjects, including SEO, social media marketing, PPC advertising, email marketing and content marketing.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Develop your knowledge at a suitable pace through learning activities designed to accommodate different experience levels and learning requirements.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Access an engaging learning environment through available classroom facilities and online learning options designed to support digital education.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume preparation support and interview assistance to help you explore suitable digital marketing opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start your learning journey by understanding the core principles of digital marketing, including SEO, social media marketing, email marketing and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page and off-page optimization, SEO tools and website improvement techniques to develop organic search visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Understand social media platforms, campaign planning, content creation, audience engagement and strategies for building an online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Explore paid advertising concepts, including Google Ads, campaign creation, keyword selection, ad copywriting and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized messaging, campaign planning and email performance analysis.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Develop skills in creating engaging blog posts, infographics, videos and other content formats to attract and connect with target audiences.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, data interpretation, reporting and campaign measurement to make informed digital marketing decisions.",
  },
];

const approach = [
  {
    title: "Curriculum for Regional Business Needs",
    description:
      "Explore digital marketing concepts with attention to the opportunities and challenges faced by businesses, startups and professionals in Arunachal Pradesh.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions and hands-on activities that help connect theoretical knowledge with practical applications.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical marketing examples and business scenarios to understand how digital strategies can be planned, implemented and evaluated.",
  },
  {
    title: "Expert Guidance and Perspectives",
    description:
      "Learn from experienced instructors and gain insights into digital marketing practices, tools and strategies used across different industries.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through projects and exercises, including digital marketing plans and campaign-related activities.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep developing your skills by exploring changes in digital platforms, marketing technologies and emerging industry practices.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and explore opportunities for collaboration, knowledge sharing and professional networking.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-[#d99a32]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#d99a32]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingTrainingArunachalPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e6a83e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training in Arunachal Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>, a learning
              destination for comprehensive digital marketing training in
              Arunachal Pradesh. Our mission is to help individuals develop
              the skills and knowledge needed to understand and work in the
              dynamic world of digital marketing.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to enhance
              your skills or a beginner exploring a new career path, our
              learning programs aim to support your growth through relevant
              concepts and practical knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Training"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Develop Digital Skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Learners in the Digital Era"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In a world where online presence is important
            for businesses and professionals, understanding digital
            marketing has become a valuable skill. Our goal is to provide
            learning opportunities that combine essential knowledge with
            practical applications.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To encourage individuals and professionals to understand
                digital marketing and develop the confidence to participate
                in the growing digital economy.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To provide structured learning, practical activities and
                guidance that help learners build relevant digital marketing
                knowledge and skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Training?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam aims to provide a learning experience that brings
            together expert guidance, relevant course content and practical
            learning. Explore the key features of our digital marketing
            training programs.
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

          <div className="mt-10 bg-[#102e48] p-8 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
              Join Eduratnam
            </p>
            <h3 className="mb-4 text-2xl font-bold">
              Start Building Your Digital Marketing Skills
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are starting from the basics or looking to improve
              your existing marketing knowledge, explore learning
              opportunities that support your personal and professional
              development.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing learning programs cover important areas
            of online marketing. Whether you are a beginner building a
            foundation or a professional strengthening existing skills,
            explore the subjects that match your learning goals.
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

          <div className="mt-10 bg-white p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Learn Beyond Theory
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your understanding through practical activities,
              projects and industry-relevant knowledge. Explore how SEO,
              social media, paid advertising, email marketing and analytics
              contribute to an effective digital marketing strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Our Approach to Digital Marketing Training in Arunachal Pradesh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond simply teaching concepts.
            We aim to create a learning environment that encourages
            creativity, practical knowledge, collaboration and continuous
            improvement. Our training approach focuses on helping learners
            understand how digital marketing works in different business
            situations.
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
              Embark on Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Build your knowledge, practice new techniques and explore the
              opportunities available in digital marketing. Eduratnam aims
              to support aspiring marketers and professionals with a
              structured learning experience that encourages long-term
              development.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
            Start Your Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-[42px]">
            Build Your Future with Digital Marketing Training
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d99a32]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards developing your digital marketing
            knowledge. Join Eduratnam, explore practical learning
            opportunities and prepare yourself to navigate the evolving
            digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
