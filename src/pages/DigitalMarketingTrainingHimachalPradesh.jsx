
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world strategies.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, Social Media Marketing, PPC advertising, Email Marketing, Content Marketing, and other essential digital marketing topics.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Learn at a comfortable pace through a learning approach designed to accommodate different experience levels and learning needs.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Access a supportive learning environment with relevant digital tools, technology, and online learning resources.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and placement assistance subject to available opportunities and program terms.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding SEO, social media marketing, email marketing, content creation, and essential online marketing concepts.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, on-page SEO, off-page optimization, technical SEO, and SEO tools to improve website visibility and organic search performance.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn to plan and manage social media campaigns across platforms such as Facebook, Instagram, X, and LinkedIn while building audience engagement.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising through platforms such as Google Ads. Learn campaign planning, keyword selection, ad copywriting, budget management, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Understand email list building, audience segmentation, personalized communication, campaign creation, and performance analysis.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Learn to create engaging blogs, articles, infographics, videos, and other content formats that support brand awareness and audience engagement.",
  },
  {
    title: "Analytics and Data-Driven Decisions",
    description:
      "Understand website analytics, user behavior, campaign reporting, and performance measurement to make informed marketing decisions.",
  },
];

const approach = [
  {
    title: "Curriculum for Himachal Pradesh's Market",
    description:
      "Our learning approach considers the needs of businesses, startups, and professionals in Himachal Pradesh. Explore digital marketing strategies that can be applied to different local and wider business markets.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in discussions, collaborative activities, and practical sessions that help you understand digital marketing concepts and apply them in different situations.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical examples and marketing scenarios to understand how businesses use digital channels to reach audiences, promote services, and improve their online presence.",
  },
  {
    title: "Experienced Trainers and Industry Insights",
    description:
      "Learn important concepts and strategies with guidance from experienced trainers who help connect digital marketing theory with practical industry requirements.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through exercises and projects such as keyword research, content planning, SEO activities, social media campaigns, and digital marketing strategies.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Understand emerging tools, platform updates, industry developments, and changing digital marketing practices to keep your knowledge relevant.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners, exchange ideas, collaborate on activities, and build professional connections through available learning and networking opportunities.",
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

export default function DigitalMarketingTrainingHimachalPradesh() {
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
            Digital Marketing Training In Himachal Pradesh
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
              Unlock the power of digital marketing with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>, a
              destination for comprehensive and practical{" "}
              <strong className="text-[#173957]">
                digital marketing training in Himachal Pradesh
              </strong>
              . Our mission is to empower individuals with the skills and
              knowledge needed to thrive in the dynamic world of digital
              marketing.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are starting your career, improving your existing
              marketing skills, or exploring online business opportunities,
              our learning approach helps you understand the tools and
              strategies used in today's digital landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing training"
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

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="About Eduratnam"
          />

          <p className="mb-10 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In an era where online presence is important
            for businesses and professionals, understanding digital
            marketing has become a valuable skill. With this vision, we aim
            to provide structured digital marketing training in Himachal
            Pradesh, helping learners develop practical knowledge and
            confidence to explore opportunities in the digital world.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To make digital marketing education accessible and practical, helping learners understand the changing online business environment and develop skills for the digital economy."
            />
            <InfoCard
              title="Our Mission"
              description="To provide structured learning, practical exercises, and industry-relevant knowledge that supports students, professionals, entrepreneurs, and aspiring digital marketers."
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Choosing the right training program can make a difference in
            your digital marketing learning journey. Eduratnam focuses on
            practical concepts, structured lessons, and learner support to
            help you develop relevant digital marketing skills.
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
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that digital marketing is a dynamic
            and continuously evolving field. Our course topics introduce
            learners to important strategies, tools, and techniques used
            across digital platforms. Whether you are a beginner or an
            experienced professional, these learning areas can help you
            strengthen your understanding of online marketing.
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

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Enroll Today and Transform Your Digital Presence!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Choose Eduratnam to explore digital marketing beyond theory.
              Develop practical knowledge, understand industry-relevant
              concepts, and work towards your personal and professional
              goals with a structured learning experience.
            </p>
          </div>
        </div>
      </section>

      {/* Training Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Eduratnam's Approach to Digital Marketing Training in Himachal Pradesh"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our approach to digital marketing training goes
            beyond sharing information. We focus on creating a learning
            environment that encourages creativity, practical understanding,
            and the development of useful skills. Our aim is to help learners
            understand digital marketing concepts and apply them in relevant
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Enroll in Eduratnam's digital marketing training in Himachal
              Pradesh and explore a learning experience that combines
              practical knowledge, relevant strategies, and an understanding
              of the digital business environment. Whether you are a
              professional looking to improve your skills or an aspiring
              marketer beginning your journey, build your knowledge and
              take the next step towards your digital marketing goals.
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
            Join Eduratnam Today!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-8 text-[15px] leading-[2] text-gray-200">
            Don't just follow digital trends — learn how to understand and
            use them. Explore digital marketing training with Eduratnam and
            take a confident step towards new learning and career
            opportunities.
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
