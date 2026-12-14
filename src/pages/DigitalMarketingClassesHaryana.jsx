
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
      "Explore essential digital marketing areas, including SEO, social media marketing, content marketing, email marketing, and analytics.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Develop practical skills through projects, case studies, assignments, and simulations based on real digital marketing activities.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the course and its required learning activities.",
  },
  {
    title: "Career Support",
    description:
      "Prepare for professional opportunities with career guidance, resume-building assistance, interview preparation, and placement support.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore suitable learning formats, including classroom sessions, online classes, and blended learning options, subject to availability.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Access a supportive learning environment with relevant digital marketing tools, technology, and practical learning resources.",
  },
];

const learningApproach = [
  {
    title: "Practical Application Over Theory",
    description:
      "Our learning approach emphasizes practical experience through projects, case studies, and simulations that help you apply digital marketing concepts.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore curriculum topics aligned with current digital marketing practices, tools, strategies, and evolving industry requirements.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Choose learning topics and suitable formats according to your interests, experience, learning needs, and professional goals.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Learn with guidance from experienced professionals who can share industry insights, practical suggestions, and career-related advice.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Stay informed about digital marketing developments through updated learning resources, webinars, and knowledge-sharing opportunities.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with relevant digital marketing platforms, software, and analytics tools through guided practical activities.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Develop knowledge and practical skills that can support your career development, professional growth, or digital business goals.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Explore the core pillars of digital marketing, from search engine optimization and content strategy to social media marketing and online campaigns.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Apply your learning through practical projects involving digital campaigns, content development, data analysis, and marketing strategies.",
  },
  {
    title: "Industry Insights from Experienced Professionals",
    description:
      "Understand industry trends and professional practices through insights and practical knowledge shared by experienced digital marketing professionals.",
  },
  {
    title: "Personalized Learning Paths for Your Journey",
    description:
      "Build a learning experience around your current knowledge and goals, whether you are a beginner, student, entrepreneur, or working professional.",
  },
  {
    title: "Mentorship for Guided Success",
    description:
      "Get guidance on learning progress, practical challenges, career development, and understanding the changing digital marketing landscape.",
  },
  {
    title: "Continuous Learning for Future-Ready Professionals",
    description:
      "Keep developing your knowledge through learning resources, updated topics, webinars, and opportunities to exchange ideas with other learners.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99b35]/50 text-sm font-bold text-[#c48a2e] transition group-hover:bg-[#d99b35] group-hover:text-white">
        {String(index + 1).padStart(2, "0")}
      </div>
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

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b35] bg-white p-6 shadow-[0_5px_25px_rgba(20,45,70,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingClassesHaryana() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4c] sm:text-sm">
            Eduratnam Education
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Classes in Haryana
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-16 bg-[#d99b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive Digital Marketing Classes in Haryana.
              Designed for aspiring marketers, students, and working
              professionals, our learning programs focus on developing
              the skills and knowledge needed to understand the digital
              landscape.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Learn from experienced professionals, explore practical
              marketing strategies, and build your understanding of the
              latest digital marketing concepts through structured
              learning and hands-on activities.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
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
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering
            individuals to thrive in the digital age. Established with
            a passion for education and a commitment to excellence,
            Eduratnam focuses on helping learners understand the
            practical and strategic aspects of digital marketing.
          </p>

          <div className="mb-8 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Our Vision
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our vision is to encourage personal and professional
              growth in the digital world by nurturing a community of
              forward-thinking learners who use digital marketing
              knowledge to create meaningful opportunities for their
              careers and businesses.
            </p>
          </div>

          <h3 className="mb-6 text-xl font-bold text-[#173957]">
            Why Eduratnam?
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              title="Educational Excellence"
              description="Learn through structured digital marketing education supported by experienced faculty and industry-oriented knowledge."
            />
            <InfoCard
              title="Innovative Learning"
              description="Explore practical learning activities and updated topics that reflect the latest digital marketing trends and technologies."
            />
            <InfoCard
              title="Holistic Approach"
              description="Develop a broad understanding of SEO, social media, content marketing, email marketing, analytics, and the digital ecosystem."
            />
            <InfoCard
              title="Practical Application"
              description="Strengthen your understanding through projects, case studies, practical assignments, and real-world marketing examples."
            />
            <InfoCard
              title="Career Development"
              description="Prepare for professional opportunities with career guidance, resume support, interview preparation, and placement assistance."
            />
            <InfoCard
              title="Flexible Learning"
              description="Explore classroom and online learning formats according to your schedule, learning preferences, and availability."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join the Eduratnam Community
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Eduratnam is more than a learning platform. It is a
              learning environment where students, mentors, and
              professionals can exchange knowledge, collaborate, and
              explore developments in the digital marketing industry.
              Whether you are experienced or just starting, your digital
              learning journey begins here.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Build Your Digital Marketing Skills with Confidence"
          />

          <div className="grid gap-5 md:grid-cols-2">
            {whyChoose.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a marketing professional looking to
              upskill or a beginner eager to enter digital marketing,
              Eduratnam offers a learning environment focused on
              practical knowledge and professional development.
              Take the next step toward your digital marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that mastering digital
            marketing goes beyond theory. It requires a combination
            of practical experience, strategic thinking, industry
            knowledge, and continuous learning. Our approach focuses
            on helping learners understand and apply digital
            marketing concepts with confidence.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning That Goes Beyond Theory
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our approach is about more than completing lessons.
              We aim to help learners develop practical abilities,
              understand industry expectations, and build confidence
              to explore new opportunities in the digital marketing
              field.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Unique Approach"
            title="Navigating Success Through Digital Marketing Mastery"
          />

          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            Explore a learning experience that brings together
            comprehensive modules, hands-on activities, industry
            insights, personalized guidance, and continuous
            professional development. Our goal is to help learners
            build relevant skills for the evolving digital world.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Are you ready to explore the ever-changing world of
              digital marketing? Join Eduratnam and develop your
              knowledge through a learning journey focused on
              practical skills, confidence, and digital excellence.
              Your digital success story begins here!
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4c]">
            Start Your Digital Journey
          </p>
          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step Toward Digital Excellence!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b35]" />
          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Develop your digital marketing knowledge, gain practical
            experience, and prepare yourself for new opportunities.
            Join Eduratnam and begin your journey toward a future
            in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
