
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry insights, real-world examples, and current marketing strategies into the learning experience.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, Social Media Marketing, PPC Advertising, Email Marketing, Content Marketing, analytics, and other essential areas of digital marketing.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "A learner-focused approach helps beginners and working professionals learn at a suitable pace while developing skills according to their individual goals.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Learn in a supportive environment with technology-enabled classrooms and online learning resources designed to make digital marketing education engaging.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and placement assistance where available to help you explore relevant digital marketing opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding SEO, social media marketing, email marketing, content creation, and the fundamentals of online promotion.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, website optimization, and tools used to improve organic search visibility.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Understand how to plan and manage campaigns across platforms such as Facebook, Instagram, X, and LinkedIn while building audience engagement and brand awareness.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore Google Ads, Bing Ads, keyword selection, campaign structure, ad copywriting, budget planning, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized messaging, campaign planning, and performance measurement.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Discover how to create useful blog posts, infographics, videos, and other content formats that communicate brand messages and engage audiences.",
  },
  {
    title: "Analytics and Data-Driven Decisions",
    description:
      "Understand website analytics, user behavior, campaign reports, performance measurement, and how to use data to improve marketing decisions.",
  },
];

const approach = [
  {
    title: "Curriculum for Chhattisgarh's Market",
    description:
      "Explore digital marketing concepts through examples relevant to Chhattisgarh's business environment, including local businesses, emerging startups, and regional audiences.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in discussions, interactive sessions, collaborative activities, and practical exercises that make complex digital marketing concepts easier to understand.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical marketing examples and campaign scenarios to understand how businesses approach audience targeting, online visibility, and digital growth.",
  },
  {
    title: "Local Understanding, Global Perspectives",
    description:
      "Learn essential digital marketing strategies with guidance from experienced instructors and explore how marketing practices apply to both local and wider markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Strengthen your understanding through hands-on exercises, digital marketing plans, campaign activities, and practical assignments.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing digital marketing practices, emerging technologies, platform updates, and new strategies throughout your learning journey.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and explore opportunities for collaboration, knowledge sharing, and professional networking through available community activities.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`${center ? "text-center" : ""} mb-10`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 bg-[#d69b36] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d69b36]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingTrainingChhattisgarh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ae50]">
            Eduratnam Education
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d69b36]" />
          <p className="mt-4 text-sm font-medium tracking-[2px] text-gray-200">
            CHHATTISGARH
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-5 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />
            <p className="text-[15px] leading-[2] text-gray-600">
              Unlock the power of digital marketing with Eduratnam. Our
              comprehensive digital marketing training in Chhattisgarh is
              designed to help individuals develop practical knowledge and
              essential skills for the evolving online business environment.
            </p>
            <p className="mt-4 text-[15px] leading-[2] text-gray-600">
              Whether you are a beginner, a student, an entrepreneur, or a
              working professional, our learning approach helps you understand
              digital marketing concepts and explore how to apply them in
              real-world situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing training"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wider text-white">
              LEARN. PRACTICE. GROW.
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Building Digital Marketing Skills for the Future"
          />
          <p className="max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of digital
            marketing. In today's business environment, a strong online
            presence is important for businesses and professionals alike.
            Understanding the art and science of digital marketing can help
            learners explore new opportunities and adapt to changing industry
            requirements. Our goal is to provide structured learning that
            combines essential concepts with practical knowledge.
          </p>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and meaningful
                by helping learners develop the knowledge, confidence, and
                practical skills needed in the digital world.
              </p>
            </div>
            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to deliver relevant learning experiences through
                structured lessons, practical exercises, updated concepts, and
                career guidance wherever available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="A Learning Experience Designed Around Your Growth"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our training focuses on essential digital marketing skills,
            practical understanding, and learner development. Explore the
            features that make Eduratnam a valuable learning destination.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Join Eduratnam Today!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a marketing professional looking to enhance your
              skills or a newcomer exploring the digital marketing field,
              Eduratnam can help you begin your learning journey. Build your
              knowledge, practice new techniques, and take the next step toward
              your digital marketing goals.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block border border-[#d69b36] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#f0bd60] transition hover:bg-[#d69b36] hover:text-[#173957]"
            >
              Enquire Now
            </a>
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
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            The digital marketing landscape is constantly evolving. Our course
            topics are designed to introduce learners to important strategies,
            tools, and techniques. Beginners can build a foundation while
            experienced learners can strengthen their existing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Digital Presence!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Choose a learning path that helps you understand modern
              marketing practices and develop industry-relevant knowledge.
              Explore digital marketing with Eduratnam and take a confident
              step toward your professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Training Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Training Approach"
            title="Nurturing Excellence, Inspiring Success"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our approach goes beyond introducing concepts. We
            aim to create a learning environment that encourages creativity,
            innovation, collaboration, and practical skill development.
            Discover how our training approach supports your digital marketing
            journey in Chhattisgarh.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Enroll in digital marketing training at Eduratnam to explore a
              learning experience that brings together essential knowledge,
              practical activities, and an understanding of the local business
              environment. Whether you want to improve your existing skills
              or begin a new learning journey, take the opportunity to grow
              with digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2ad50]">
            Start Your Journey
          </p>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Shape Your Future with Digital Marketing
          </h2>
          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d69b36]" />
          <p className="text-[15px] leading-[2] text-gray-300">
            Don't just follow digital trends — learn how to understand and
            apply them. Connect with Eduratnam and take your first step toward
            developing valuable digital marketing skills.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block bg-[#d69b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#173957] transition hover:bg-white"
          >
            Contact Eduratnam
          </a>
        </div>
      </section>
    </main>
  );
}
