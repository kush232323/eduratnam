
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical knowledge, industry insights, and real-world digital marketing examples into the learning experience.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing topics, including Search Engine Optimization (SEO), Social Media Marketing (SMM), PPC advertising, email marketing, and content marketing.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Every learner has different goals and learning needs. Our training approach supports different experience levels and helps learners progress at a suitable pace.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Explore a learning environment designed to support practical activities, technology-enabled learning, collaboration, and interactive sessions.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Prepare for professional opportunities with career guidance, resume-building support, interview preparation, and placement assistance subject to eligibility and availability.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start your digital marketing journey by understanding the core principles of online marketing, SEO, social media marketing, email marketing, and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, on-page SEO, off-page optimization, technical SEO, search engine algorithms, and techniques for improving website visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn how to plan social media campaigns, create engaging content, manage business profiles, connect with audiences, and analyze campaign performance.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Explore paid advertising platforms such as Google Ads and Bing Ads. Learn campaign planning, keyword selection, ad copywriting, budget management, and optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Develop email marketing skills through audience segmentation, list building, personalized messaging, campaign planning, and performance analysis.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Understand content strategy, blog writing, infographics, video content, storytelling, and techniques for creating useful and engaging content.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Learn web analytics, data interpretation, reporting, user behavior analysis, and methods for measuring the performance of digital marketing campaigns.",
  },
];

const approach = [
  {
    title: "Curriculum for Jharkhand's Market",
    description:
      "Explore digital marketing concepts through examples relevant to businesses, startups, and organizations in Jharkhand, while understanding broader digital marketing practices.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in discussions, collaborative activities, practical exercises, and interactive sessions that help strengthen your understanding of digital marketing.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical marketing examples and campaign scenarios to understand how businesses approach online promotion, audience engagement, and digital growth.",
  },
  {
    title: "Local Understanding, Global Perspectives",
    description:
      "Learn about local business requirements while exploring digital marketing platforms, strategies, and opportunities used across different markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply concepts through campaign exercises, digital marketing plans, content creation, and practical projects to develop implementation skills.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep exploring changes in search engines, advertising platforms, social media, analytics tools, and emerging digital marketing technologies.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and digital marketing enthusiasts through available learning and networking opportunities to exchange ideas and experiences.",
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

export default function DigitalMarketingTrainingJharkhand() {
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
            Digital Marketing Training In Jharkhand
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
              Unlock the power of digital marketing with Eduratnam,
              a destination for comprehensive and practical digital
              marketing training in Jharkhand. Our mission is to
              empower individuals with the skills and knowledge
              needed to explore opportunities in the dynamic world
              of digital marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to
              enhance your skills or a beginner planning to enter
              the digital marketing field, our learning programs
              introduce you to important concepts, tools, and
              strategies used in online marketing.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital Marketing Training at Eduratnam"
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

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="About Eduratnam"
            title="Building Digital Marketing Skills for a Digital Future"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential
            of digital marketing. In an era where online presence is
            important for businesses and professionals, understanding
            digital marketing has become a valuable skill.
          </p>

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            With this vision, our training approach focuses on
            providing structured learning across essential digital
            marketing disciplines. Learners can explore search engine
            optimization, social media marketing, paid advertising,
            email campaigns, content development, and analytics.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            We aim to combine theoretical understanding with practical
            activities so that learners can develop the confidence to
            apply their knowledge in different digital marketing
            situations.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To empower individuals with relevant digital marketing knowledge and practical skills that help them participate confidently in the growing digital economy."
            />

            <InfoCard
              title="Our Mission"
              description="To provide accessible and structured digital marketing training that supports learners through practical education, industry-relevant topics, and continuous development."
            />
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="What Makes Our Digital Marketing Training Valuable"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program can help you build
            a strong foundation in digital marketing. Eduratnam
            emphasizes relevant curriculum, practical understanding,
            learner-focused instruction, and career development support.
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
            eyebrow="Our Training Programs"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            The digital marketing industry is dynamic and constantly
            evolving. Our course topics introduce learners to
            important strategies, tools, and techniques needed to
            understand the digital landscape. Whether you are a
            beginner or an experienced professional, explore the
            subjects that match your learning goals.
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
              Enroll Today and Transform Your Digital Knowledge
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Choose learning topics that match your interests and
              professional goals. Develop practical knowledge and
              understand how digital marketing strategies can be
              used to improve online visibility and audience engagement.
            </p>
          </div>

        </div>
      </section>

      {/* Training Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Training Approach"
            title="Nurturing Excellence Through Practical Digital Marketing Education"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take a learner-focused approach to
            digital marketing training in Jharkhand. Our objective
            goes beyond explaining concepts. We aim to create a
            learning environment that encourages creativity,
            collaboration, innovation, and practical skill development.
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
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a professional looking to improve your
              existing skills or an aspiring marketer starting from
              the basics, a structured learning journey can help you
              understand the opportunities in digital marketing.
              Keep learning, practice new strategies, and build the
              skills needed to navigate the changing digital landscape.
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
            Start Your Digital Marketing Training with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Explore digital marketing training in Jharkhand and take
            a step toward developing your online marketing skills.
            Learn essential concepts, practice useful techniques,
            and prepare yourself to explore opportunities in the
            digital world.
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
