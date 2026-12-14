
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical knowledge, digital marketing insights, and real-world examples into the learning process.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Go beyond theoretical concepts through practical assignments, campaign exercises, case studies, and project-based learning activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing subjects, including SEO, social media marketing, paid advertising, analytics, email marketing, and content strategy.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements may receive a course completion certificate from Eduratnam, subject to course terms.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Explore a learning environment designed to support technology-enabled education, practical activities, collaboration, and interactive sessions.",
  },
  {
    title: "Supportive Learning Community",
    description:
      "Become part of a learning environment where students, mentors, and digital marketing enthusiasts can exchange ideas and share knowledge.",
  },
  {
    title: "Career Guidance",
    description:
      "Prepare for professional opportunities through available resume-building guidance, interview preparation, and career development support.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options and schedules that can help students, working professionals, and entrepreneurs manage their education.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering digital marketing fundamentals, SEO, social media strategies, paid advertising, content marketing, and analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical exercises, campaign planning, case studies, and project-based activities.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand digital marketing trends, commonly used platforms, and professional practices through practical examples and instructor guidance.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Explore opportunities to participate in interactive workshops, discussions, and learning sessions where available.",
  },
  {
    title: "Practical Application",
    description:
      "Work on relevant digital marketing exercises that help develop practical understanding and demonstrate your growing skills.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get guidance and feedback on learning progress, skill development, and career goals through available mentoring support.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Build professional connections by interacting with fellow learners, participating in collaborative activities, and exploring industry communities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Keep learning about changes in digital platforms, marketing tools, search engine practices, and emerging technologies.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Explore available events and learning sessions that bring learners and digital marketing professionals together for knowledge sharing.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group assignments and practical activities that encourage teamwork and professional communication.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and exchange experiences, career insights, and professional knowledge where available.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Participate in relevant workshops and seminars when available to learn about professional practices and interact with experienced individuals.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop communication and outreach skills through activities that encourage interaction with people in the digital marketing field.",
  },
  {
    title: "Digital Marketing Community",
    description:
      "Engage with online forums, professional groups, and digital marketing communities to exchange ideas and follow industry developments.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Explore career guidance covering job roles, skill requirements, resume preparation, and interview readiness.",
  },
  {
    title: "Industry Insights",
    description:
      "Stay informed about digital marketing developments and learn how professionals approach changing business and marketing challenges.",
  },
  {
    title: "Guest Lectures and Industry Exposure",
    description:
      "Explore guest sessions and industry-related learning opportunities when offered as part of the available program.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use available online learning and communication platforms to interact with fellow learners and share knowledge beyond classroom sessions.",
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

export default function DigitalMarketingCertificationCourseJharkhand() {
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
            Digital Marketing Certification Course In Jharkhand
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
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's
              Digital Marketing Certification Course in Jharkhand.
              In the dynamic landscape of online business,
              understanding digital marketing strategies is an
              important step toward developing relevant professional
              skills.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, our learning approach introduces you to
              essential digital marketing concepts and practical
              techniques that can support your learning and career
              development goals.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Certification Course"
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
            title="Bridging the Gap Between Ambition and Achievement"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential
            of education. Our mission is to help learners develop
            relevant knowledge and practical skills through structured
            digital marketing education.
          </p>

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing Certification Course introduces
            learners to important areas such as search engine
            optimization, social media marketing, paid advertising,
            email marketing, content strategy, and data analytics.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            We focus on combining theoretical understanding with
            practical activities, helping learners become familiar
            with the tools, strategies, and techniques used in the
            digital marketing industry.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To empower individuals with relevant digital marketing knowledge, practical skills, and the confidence to explore opportunities in the digital economy."
            />

            <InfoCard
              title="Our Mission"
              description="To provide structured and accessible digital marketing education that connects learning with practical application and professional development."
            />
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Develop Your Skills with a Learner-Focused Approach"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            Selecting the right digital marketing course can help
            you build a strong foundation for your future. Eduratnam
            focuses on practical education, relevant learning topics,
            instructor guidance, and opportunities for skill development.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold md:text-2xl">
              Build Your Digital Marketing Knowledge
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Develop an understanding of digital marketing tools
              and strategies through structured learning, practical
              activities, and guidance. Your learning journey can
              help you prepare for new challenges in the digital world.
            </p>
          </div>

        </div>
      </section>

      {/* Certification Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Approach"
            title="Nurturing Digital Excellence Through Practical Education"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital
            marketing requires a combination of theoretical knowledge,
            practical skills, and an understanding of industry dynamics.
            Our approach focuses on helping learners develop a
            well-rounded understanding of the digital marketing field.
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

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Learn Today and Prepare for Tomorrow
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with new
              technologies, platforms, and customer expectations.
              Continuous learning and practical application can help
              you build adaptable skills and understand the changing
              needs of the digital industry.
            </p>
          </div>

        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Professional Networking"
            title="Build Your Network with Eduratnam's Digital Marketing Course"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional connections can
            complement your knowledge and practical skills.
            Interacting with other learners and industry communities
            can help you exchange ideas, understand career paths,
            and stay informed about developments in the field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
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
              Connect, Collaborate, and Grow
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join a learning journey that encourages knowledge
              sharing, collaboration, and professional development.
              Explore available networking and learning opportunities
              while developing the skills needed to participate in
              the digital marketing community.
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
            Start Your Digital Marketing Certification Journey with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step toward developing your digital
            marketing knowledge. Explore Eduratnam's certification
            course in Jharkhand, strengthen your practical skills,
            and prepare yourself to explore opportunities in the
            growing digital world.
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
