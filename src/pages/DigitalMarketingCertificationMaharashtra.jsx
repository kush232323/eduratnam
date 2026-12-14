
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals. Gain practical insights, industry knowledge, and real-world examples that help you understand current marketing practices.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Go beyond theoretical concepts with practical exercises, project-based learning, case studies, and activities designed to help you apply your knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, content strategy, paid advertising, and analytics.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the course requirements. It can help demonstrate the skills and knowledge gained during your learning journey.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn through an environment designed to support practical activities, discussions, and access to relevant learning resources.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to build a supportive learning community where students, mentors, and digital enthusiasts can develop their skills and explore new opportunities.",
  },
  {
    title: "Industry-Aligned Learning",
    description:
      "Our learning content focuses on relevant digital marketing concepts and practices to help students understand the skills used in the industry.",
  },
  {
    title: "Career and Placement Assistance",
    description:
      "Get career guidance that may include resume-building support, interview preparation, and information about relevant opportunities, subject to availability.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options designed to support different schedules and learning preferences. Class timings and online resources depend on the course plan.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured curriculum covering essential digital marketing concepts, from SEO fundamentals to social media strategies, advertising, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Understand concepts through practical exercises, case studies, assignments, and project-based activities that help you develop real-world skills.",
  },
  {
    title: "Industry Insights",
    description:
      "Explore current digital marketing trends and practices through relevant examples, discussions, and guidance from experienced professionals.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning activities and workshops, where available, to strengthen your understanding and encourage continuous learning.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through practical tasks and projects. Build examples of your work that can help demonstrate your capabilities to potential employers or clients.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get guidance and feedback on your learning progress, practical assignments, and career-related questions, subject to mentorship availability.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Explore opportunities to interact with fellow learners and digital marketing professionals through collaborative activities and relevant community events.",
  },
  {
    title: "Continuous Updates",
    description:
      "Learn about evolving digital marketing tools, platforms, and techniques through course content that aims to remain relevant to industry developments.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in networking activities, where available, to interact with fellow learners, professionals, and members of the digital marketing community.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group activities and practical assignments. These experiences help develop teamwork, communication, and professional relationships.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and gain useful perspectives about their learning experiences and professional journeys.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn from workshops and seminars, where available, and interact with professionals to understand industry practices and emerging trends.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop your professional communication skills through activities that encourage interaction with people working in digital marketing.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, professional communities, and social media groups to connect with digital marketing enthusiasts and exchange ideas.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career options, job requirements, and skill expectations through career guidance and learning discussions, subject to availability.",
  },
  {
    title: "Industry Insights",
    description:
      "Stay informed about digital marketing developments and use your knowledge to participate in meaningful professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Explore industry exposure opportunities and guest sessions, where organized, to understand professional environments and learn from experienced speakers.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use relevant online communities and professional platforms to exchange knowledge, connect with peers, and explore collaborative opportunities.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`${center ? "text-center" : ""} mb-10`}>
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

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99a32]/50 text-sm font-bold text-[#c58a27] transition-all duration-300 group-hover:bg-[#d99a32] group-hover:text-white">
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d99a32] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

export default function DigitalMarketingCertificationMaharashtra() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center px-5 py-14">
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2aa48]">
            Eduratnam Education
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Certification Course In Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Maharashtra. In the dynamic
              landscape of online business, staying ahead requires a strong
              understanding of digital marketing strategies.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to empower students, working professionals, and
              entrepreneurs with relevant knowledge and practical skills to
              understand and grow in the digital marketing field.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[320px] w-full object-cover shadow-lg md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e2aa48]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam Education</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Building Skills for the Digital Future"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition and
            achievement by offering a comprehensive Digital Marketing
            Certification Course for learners in Maharashtra. With a focus on
            learning, innovation, and industry relevance, we aim to help
            individuals build a strong foundation in digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To empower learners with the knowledge, confidence, and practical understanding needed to explore opportunities in the evolving digital world."
            />
            <InfoCard
              title="Our Commitment"
              description="To create a supportive learning environment that encourages practical education, creativity, continuous improvement, and professional development."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Certification?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program is an important step toward
            developing your digital marketing skills. Eduratnam focuses on
            practical learning, relevant course content, and guidance to help
            learners understand the digital marketing industry.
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

          <div className="mt-10 border-l-4 border-[#d99a32] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or entrepreneur
              looking to expand your digital presence, Eduratnam can help you
              explore the fundamentals and practical applications of digital
              marketing. Take the next step toward developing your digital
              skills in Maharashtra.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Approach"
            title="Nurturing Digital Excellence"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a holistic approach combining theoretical knowledge,
            practical skills, and an understanding of industry dynamics. Our
            learning approach aims to help you develop the skills needed to
            explore the competitive digital landscape.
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

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold text-white">
              Learn, Apply, and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Our approach goes beyond conventional learning methods. We aim
              to help you understand digital marketing concepts, apply your
              knowledge through practical activities, and develop confidence
              as you progress toward your professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Networking */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Connections"
            title="Building Your Network with Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In the fast-paced world of digital marketing, building professional
            connections can be as valuable as developing technical skills.
            Eduratnam encourages learners to explore networking, collaboration,
            and community engagement opportunities within the digital
            marketing ecosystem.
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

          <div className="mt-10 border-l-4 border-[#d99a32] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Your Skills and Professional Network
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe that professional growth involves both
              what you learn and the connections you build. Explore digital
              marketing communities, collaborate with fellow learners, and
              develop the confidence to engage with professionals. Join us in
              Maharashtra and take a step toward your digital marketing
              learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
            Begin Your Journey
          </p>
          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step in Digital Marketing
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Develop your digital marketing knowledge with Eduratnam. Explore
            the course, strengthen your practical understanding, and take a
            confident step toward your learning and career goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-[#d99a32] bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-transparent hover:text-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
