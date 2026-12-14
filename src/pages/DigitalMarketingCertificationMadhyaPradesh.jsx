
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into the learning experience.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Develop your understanding through practical exercises, projects, case studies, and activities that connect digital marketing concepts with real-world applications.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, paid advertising, analytics, email marketing, and content strategy.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course-completion certificate after successfully completing the program, subject to the applicable course requirements.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Experience a structured learning environment supported by modern technology, useful resources, and an engaging approach to digital marketing education.",
  },
  {
    title: "Our Commitment",
    description:
      "We aim to nurture talent, encourage creativity, and support learners through practical education, mentorship, and career-oriented learning opportunities.",
  },
  {
    title: "Industry-Relevant Knowledge",
    description:
      "Understand digital marketing concepts and practices that reflect current industry requirements and help you develop relevant professional skills.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Access career guidance, resume-building support, interview preparation, and assistance in exploring relevant digital marketing opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options designed to accommodate different schedules and learning preferences. Course format and availability may vary.",
  },
];

const ourApproach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering essential digital marketing topics, from SEO fundamentals to social media strategies, paid advertising, and analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Understand concepts through practical exercises, projects, case studies, and simulated marketing activities that help develop applicable skills.",
  },
  {
    title: "Industry Insights",
    description:
      "Learn about industry practices, current trends, and evolving digital marketing strategies through instructor guidance and relevant examples.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Explore digital marketing topics through interactive learning activities, workshops, discussions, and knowledge-sharing sessions where available.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through projects involving SEO activities, content planning, campaign concepts, and digital marketing strategies.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance and constructive feedback to help identify improvement areas, strengthen your understanding, and work toward your professional goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Build connections with fellow learners and participate in available learning and professional networking activities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Stay informed about digital marketing trends, platform developments, emerging technologies, and changing industry practices.",
  },
];

const networkingBenefits = [
  {
    title: "Networking Events",
    description:
      "Participate in available networking activities that encourage interaction with fellow learners, professionals, and members of the digital marketing community.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group activities and practical projects, developing teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and professionals for knowledge sharing, career insights, and guidance where available.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Gain exposure to practical industry perspectives through workshops, seminars, and knowledge-sharing sessions conducted as part of available learning activities.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop professional communication and outreach skills through learning activities that encourage interaction with people in the digital marketing field.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Learn how to participate in online forums, professional groups, and social media communities to exchange ideas and follow industry discussions.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand digital marketing career paths, job-market expectations, skill requirements, and professional development opportunities through career guidance.",
  },
  {
    title: "Industry Insights",
    description:
      "Build your understanding of current marketing practices and trends so you can participate in informed professional discussions.",
  },
  {
    title: "Industry Exposure and Guest Lectures",
    description:
      "Explore opportunities to learn from guest speakers, industry professionals, and practical business examples where such sessions are available.",
  },
  {
    title: "Online Networking",
    description:
      "Use relevant online communities and professional platforms to connect with learners, exchange knowledge, and develop professional relationships.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a27] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex-shrink-0">
      <span className="text-2xl font-extrabold text-[#d99a27]">
        {String(number).padStart(2, "0")}
      </span>
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c68a1e]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d99a27] bg-white p-6 shadow-[0_5px_25px_rgba(23,57,87,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const DigitalMarketingCertificationMadhyaPradesh = () => {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2a52f] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course In Madhya Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a27]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a27]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Madhya Pradesh. In today's
              dynamic online business environment, understanding digital
              marketing strategies is an important step toward professional
              growth.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to empower students, working professionals, and
              entrepreneurs with relevant knowledge and practical skills to
              understand and participate in the evolving digital marketing
              landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a27]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital Marketing Certification Course at Eduratnam"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn • Practice • Grow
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
            center
          />
          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to make digital marketing learning
            structured, practical, and relevant to the changing needs of the
            industry. With a focus on excellence and innovation, we aim to help
            learners build a strong foundation in digital marketing and work
            toward their professional ambitions.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To empower learners with digital marketing knowledge and practical skills that help them adapt to the opportunities and challenges of the digital economy."
            />
            <InfoCard
              title="Our Commitment"
              description="To encourage creativity, nurture talent, and support learners through structured education, practical learning activities, mentorship, and career-oriented guidance."
            />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing course can help you build
            relevant skills and develop a clearer understanding of the
            industry. Eduratnam focuses on practical learning, expert guidance,
            and industry-relevant course topics to support your learning
            journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Philosophy"
            title="Our Approach: Nurturing Digital Excellence"
            center
          />
          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            At Eduratnam, mastering digital marketing involves more than
            understanding theory. Our learning approach combines foundational
            concepts, practical activities, industry insights, and ongoing
            learning to help students develop a well-rounded understanding of
            digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {ourApproach.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a27] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Learn Beyond Theory with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Develop your knowledge through practical exercises, projects,
              case studies, and guidance. Our goal is to help you become a
              confident learner who can understand digital marketing
              challenges and explore solutions using relevant strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Networking */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Connect and Collaborate"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional relationships and knowledge
            sharing can be valuable alongside technical skills. Our learning
            approach encourages collaboration, communication, and engagement
            with the wider digital marketing community through available
            networking and learning opportunities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networkingBenefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border border-gray-200 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-extrabold text-[#173957]">
              Build Skills and Professional Connections
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that professional growth involves
              continuous learning, practical knowledge, and meaningful
              connections. Explore digital marketing concepts, exchange ideas,
              and develop your professional network as you work toward your
              career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a52f]">
            Start Your Digital Journey
          </p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Your Future in Digital Marketing Starts Here!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step toward your digital marketing goals with
            Eduratnam. Build relevant knowledge, strengthen your practical
            understanding, and explore new possibilities in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a27] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Join Eduratnam Today
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationMadhyaPradesh;
