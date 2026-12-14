
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical industry knowledge, real-world examples, and valuable insights into digital marketing training."
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing subjects, including SEO, social media marketing, PPC advertising, email marketing, content marketing, and analytics."
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Develop your skills through a learning experience that considers different knowledge levels, learning styles, interests, and professional goals."
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Explore a learning environment supported by technology and online learning resources designed to make digital marketing education engaging and accessible."
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get career guidance, resume preparation support, interview practice, and information about relevant opportunities where available. Placement assistance does not guarantee employment."
  }
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start with the core principles of digital marketing. Understand major online channels, SEO basics, social media marketing, email marketing, and content creation."
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Explore keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, website optimization, and tools used to improve organic visibility."
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn how to plan social media campaigns, create engaging content, build an online presence, understand audiences, and measure campaign performance."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Understand paid advertising through platforms such as Google Ads. Learn campaign planning, keyword selection, ad copywriting, budget management, and optimization."
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Develop email marketing skills through audience segmentation, list management, personalized messaging, campaign planning, and performance analytics."
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Explore blog writing, visual content, infographics, video marketing, content planning, storytelling, and strategies for connecting with target audiences."
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand website analytics, user behavior, campaign reports, performance indicators, and how data can support better marketing decisions."
  }
];

const approach = [
  {
    title: "Curriculum for Assam's Market",
    description:
      "Explore digital marketing topics through examples relevant to businesses, startups, and professionals in Assam, while understanding wider industry practices."
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in discussions, collaborative activities, practical sessions, and group exercises that make learning more engaging and effective."
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Understand marketing challenges through practical case studies and examples. Learn to analyze campaigns and identify possible strategies for different businesses."
  },
  {
    title: "Local Insights, Global Perspectives",
    description:
      "Explore the needs of local businesses alongside wider digital marketing trends, platforms, tools, and marketing strategies."
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply concepts through digital marketing plans, content exercises, campaign activities, and practical projects that strengthen your understanding."
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing platforms, marketing tools, technologies, and industry practices through updated learning resources where available."
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and professionals through available networking activities, learning communities, and professional development opportunities."
  },
  {
    title: "Career-Focused Development",
    description:
      "Build professional confidence through practical learning, career guidance, resume support, and interview preparation."
  }
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 rounded-full bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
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

const DigitalMarketingTrainingAssam = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training In Assam
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a
              destination for comprehensive digital marketing training in
              Assam. Our mission is to help individuals develop the skills
              and knowledge needed to understand and work in the dynamic
              world of digital marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve
              your skills or a newcomer exploring a digital marketing
              career, our learning programs introduce you to essential
              concepts, practical techniques, and industry-relevant topics.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-[3px] border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-amber-300">
                Build Your Digital Skills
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
            title="Empowering Learners Through Digital Marketing Training"
          />

          <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In an era where online presence plays an
            important role for businesses and professionals, understanding
            digital marketing has become a valuable skill.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            With this vision, Eduratnam focuses on providing digital
            marketing training that combines essential knowledge, practical
            learning, and professional development. Our goal is to help
            learners understand the digital landscape and develop skills
            they can apply in different professional situations.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and useful
                for learners who want to develop their knowledge, improve
                their skills, and explore opportunities in the digital
                industry.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We focus on practical education, relevant learning
                materials, instructor guidance, and career development
                support to create a meaningful learning experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Training?"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program is an important step in
            developing your digital marketing knowledge. Eduratnam combines
            structured learning, practical activities, experienced
            instruction, and professional guidance to support your growth.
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

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Join Eduratnam and Start Learning
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you want to improve your existing marketing skills
              or explore a new professional direction, develop your
              understanding through structured digital marketing training.
              Take the next step towards building your digital skills.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            The digital marketing landscape is dynamic and continuously
            evolving. Our course topics introduce learners to essential
            strategies, platforms, tools, and techniques. Whether you are
            beginning your journey or looking to improve your existing
            knowledge, explore the subjects that match your goals.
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

          <div className="mt-10 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Digital Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for learning that goes beyond theoretical
              concepts. Explore practical exercises and industry-relevant
              topics to improve your understanding of online marketing
              and develop skills for your professional journey.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Eduratnam's Approach to Digital Marketing Training in Assam"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our learning approach, which
            focuses on practical knowledge, creativity, innovation, and
            skill development. We aim to help learners understand digital
            marketing concepts and apply their knowledge through meaningful
            learning activities.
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

          <div className="mt-10 rounded-sm bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Experience a learning approach that brings together
              practical activities, expert guidance, relevant topics, and
              an understanding of the digital landscape. Whether you are
              a professional looking to upskill or an aspiring marketer,
              take the opportunity to build your knowledge and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Build Your Future with Digital Marketing Training in Assam
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Develop your digital marketing knowledge with Eduratnam.
            Explore SEO, social media marketing, paid advertising,
            content marketing, email campaigns, and analytics. Take the
            first step towards improving your skills and discovering
            new opportunities in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingAssam;
