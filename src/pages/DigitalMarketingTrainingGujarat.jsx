
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing instructors who bring practical industry knowledge, real-world insights, and professional guidance to the learning environment.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, PPC advertising, email marketing, content marketing, analytics, and other important digital marketing disciplines.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Develop your skills through a learning experience designed to accommodate different knowledge levels, learning styles, interests, and career goals.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Access available learning facilities, digital tools, and online resources designed to support an engaging and productive educational experience.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume preparation support, interview practice, and placement assistance to help explore opportunities in digital marketing.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding its core principles, important channels, online promotion strategies, SEO, social media, email marketing, and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and SEO tools to improve website visibility and organic search performance.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn to plan social media campaigns, create engaging content, build an online presence, manage communities, and understand advertising across popular social platforms.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Explore paid advertising platforms, campaign planning, keyword selection, ad copywriting, audience targeting, budget management, and campaign optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized messaging, campaign creation, and performance analysis to understand effective email marketing.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Develop content planning and storytelling skills through blog posts, articles, infographics, videos, and other digital content formats.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, user behavior, campaign reporting, important performance indicators, and data interpretation for informed marketing decisions.",
  },
];

const learningApproach = [
  {
    title: "Tailored Curriculum for Gujarat's Market",
    description:
      "Explore digital marketing concepts through examples and learning activities relevant to Gujarat's business environment, including local businesses and emerging startups.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions, collaborative activities, and practical exercises that help connect theory with real marketing situations.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Understand digital marketing challenges through case studies and practical examples based on local and global business scenarios.",
  },
  {
    title: "Local Expertise, Global Perspectives",
    description:
      "Develop an understanding of local market requirements while exploring digital marketing strategies and practices used across global markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through projects, campaign planning exercises, and practical assignments that help build confidence and marketing skills.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay familiar with relevant industry trends, emerging technologies, digital platforms, and evolving marketing strategies through continued learning.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and professionals, exchange ideas, collaborate on activities, and explore networking opportunities.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d99a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d99a35]">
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
    <div className="border-l-[3px] border-[#d99a35] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingTrainingGujarat() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5aa49]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training In Gujarat
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a35]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99a35]" />

            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a
              learning destination for comprehensive and practical digital
              marketing training in Gujarat. Our mission is to empower
              individuals with the skills and knowledge needed to thrive
              in the dynamic world of digital marketing.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a beginner, marketing professional,
              entrepreneur, or business owner, our training approach helps
              you understand digital platforms, marketing strategies, and
              practical techniques for professional development.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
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
            title="Building Digital Marketing Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. As online presence becomes increasingly
            important for businesses and professionals, developing
            practical digital marketing knowledge can open new learning
            and career possibilities.
          </p>

          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our training programs aim to combine essential marketing
            concepts with practical learning activities, helping learners
            understand the tools, strategies, and techniques used in
            today's digital environment.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              title="Our Learning Vision"
              description="Empower learners with relevant digital marketing knowledge and practical skills that help them understand the evolving online business environment."
            />

            <InfoCard
              title="Practical Education"
              description="Connect theoretical concepts with practical assignments, case studies, and marketing activities to strengthen real-world understanding."
            />
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Training in Gujarat?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Eduratnam focuses on providing a balanced learning experience
            through experienced instructors, comprehensive course content,
            personalized learning support, modern resources, and career
            guidance.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {whyChoose.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Join Eduratnam and Start Learning Today!
            </h3>

            <p className="text-[15px] leading-[2] text-gray-200">
              Whether you are looking to enhance your existing marketing
              skills or enter the digital marketing field, explore
              learning opportunities that can help you move towards your
              professional goals. Build your knowledge and prepare for
              the evolving digital landscape.
            </p>
          </div>

        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Digital marketing is a dynamic and constantly evolving field.
            Our course topics introduce learners to important marketing
            channels, tools, strategies, and practical techniques. The
            learning content is suitable for beginners as well as
            professionals looking to expand their knowledge.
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

          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Your Digital Presence
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Choose Eduratnam for learning that goes beyond theory.
              Explore practical skills and industry-relevant knowledge
              that can help you understand digital marketing and work
              towards your career or business goals.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Method"
            title="Eduratnam's Approach to Digital Marketing Training in Gujarat"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our approach goes beyond traditional education. We aim to
            create a learning environment that encourages creativity,
            practical knowledge, collaboration, and continuous
            professional development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>

            <p className="text-[15px] leading-[2] text-gray-200">
              Experience a learning approach that combines practical
              activities, expert guidance, and an understanding of the
              local business environment. Continue developing your
              knowledge and prepare to navigate the changing world of
              digital marketing.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">

        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5aa49]">
            Your Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Don't Just Follow Trends – Set Them!
          </h2>

          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step towards your digital marketing goals with
            Eduratnam. Explore our training programs, strengthen your
            practical knowledge, and prepare yourself for opportunities
            in the evolving digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>

        </div>
      </section>

    </main>
  );
}
