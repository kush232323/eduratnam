
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals through practical insights, industry examples, and real-world case studies.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Develop practical skills through projects, exercises, simulations, and workshops based on real digital marketing activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore SEO, social media marketing, paid advertising, analytics, content strategy, and other essential digital marketing topics.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully completing the course requirements and assessments.",
  },
  {
    title: "Learning Infrastructure",
    description:
      "Access a supportive learning environment with relevant technology, learning resources, and practical training facilities.",
  },
  {
    title: "Our Commitment",
    description:
      "We focus on nurturing talent, encouraging creativity, and helping learners build the skills required for the digital marketing industry.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get support with resume preparation, interview practice, career guidance, and relevant job opportunities where available.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats such as online sessions, weekend classes, and recorded learning resources, subject to course availability.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow an organized curriculum covering SEO fundamentals, social media strategies, paid campaigns, content marketing, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply concepts through practical exercises, projects, case studies, and simulations designed around real-world marketing activities.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current digital marketing practices, emerging trends, and professional strategies through expert guidance and examples.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Strengthen your understanding through interactive learning activities, workshops, discussions, and sessions where available.",
  },
  {
    title: "Practical Application",
    description:
      "Build practical experience by working on assignments and projects that can help demonstrate your digital marketing knowledge.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get guidance and constructive feedback to understand your progress, improve your skills, and work toward your learning goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Develop professional connections through collaborative activities, learning communities, and available networking opportunities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Explore updated learning topics that reflect changes in digital platforms, marketing tools, and industry practices.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in available learning and networking events to interact with fellow learners, professionals, and digital marketing enthusiasts.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group assignments and practical projects to improve teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with Eduratnam learners and alumni for knowledge sharing, guidance, and professional interaction.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn from workshops, seminars, and expert sessions where available, while gaining exposure to professional perspectives.",
  },
  {
    title: "Networking Assignments",
    description:
      "Practice professional communication and outreach through structured assignments designed to develop networking skills.",
  },
  {
    title: "Digital Marketing Community",
    description:
      "Explore online forums, professional groups, and digital marketing communities to exchange ideas and learn from others.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, job-market expectations, resume preparation, and interview skills through available career guidance.",
  },
  {
    title: "Industry Insights",
    description:
      "Build awareness of industry developments and marketing trends that can help you participate in informed professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Gain additional exposure through industry visits and guest sessions whenever these opportunities are organized and available.",
  },
  {
    title: "Online Networking",
    description:
      "Use available online learning and communication platforms to exchange knowledge, discuss projects, and stay connected with peers.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69b35] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d69b35]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c58a27]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingCertificationCourseArunachalPradesh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ad4c]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course in Arunachal Pradesh
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d69b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Excellence!
            </h2>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Arunachal Pradesh. In today's
              dynamic online business environment, understanding digital
              marketing strategies is an important step toward building a
              successful career.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or entrepreneur,
              our learning approach helps you develop relevant knowledge and
              practical skills to explore opportunities in the digital world.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d69b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold tracking-wide text-white">
                LEARN. PRACTICE. GROW.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Education That Builds Digital Skills"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition and
            achievement through comprehensive digital marketing education.
            With a commitment to excellence, innovation, and industry
            relevance, we aim to help learners develop the knowledge and
            practical abilities needed in the digital marketing field.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and practical,
                helping learners understand modern marketing tools, platforms,
                and strategies.
              </p>
            </div>
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to nurturing talent, encouraging creativity,
                supporting continuous learning, and guiding learners toward
                their professional goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Build Your Future with the Right Learning Experience"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing certification course combines structured
            learning, practical activities, expert guidance, and career support
            to help learners develop a strong foundation in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-white/80">
              Develop practical knowledge, understand digital platforms, and
              explore career possibilities with a learning experience designed
              around your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Excellence"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a balanced combination of theoretical knowledge,
            practical skills, and awareness of industry developments. Our
            approach focuses on building a comprehensive foundation through
            structured learning and guided practice.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning Beyond Theory
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our goal is to help learners understand how digital marketing
              works in practical situations. Through assignments, projects,
              mentorship, and continuous learning, you can gradually develop
              the confidence to apply your knowledge in real-world scenarios.
            </p>
          </div>
        </div>
      </section>

      {/* Networking */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Networking"
            title="Building Your Network with Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In the fast-paced world of digital marketing, building professional
            connections can be as valuable as developing technical skills.
            Eduratnam encourages learners to exchange ideas, collaborate on
            projects, and explore opportunities to connect with the wider
            digital marketing community.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Through Connections and Collaboration
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join a learning environment where knowledge sharing, teamwork,
              professional communication, and career awareness are encouraged.
              Available networking events, sessions, and community activities
              may vary depending on the course schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e4ad4c]">
            Your Digital Future Starts Here
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
            Begin Your Digital Marketing Journey with Eduratnam
          </h2>
          <p className="mb-9 text-[15px] leading-[1.9] text-white/75">
            Whether you are a student, working professional, or entrepreneur,
            take the next step toward understanding the digital world. Learn
            practical skills, explore new possibilities, and work toward your
            professional goals with Eduratnam.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
