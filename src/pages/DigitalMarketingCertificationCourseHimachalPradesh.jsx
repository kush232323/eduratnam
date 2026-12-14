
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn digital marketing concepts with guidance from experienced trainers who share practical knowledge, industry insights, and real-world examples.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Go beyond theoretical concepts through practical exercises, projects, workshops, and campaign-based learning activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore essential topics such as SEO, social media marketing, paid advertising, web analytics, and content strategy.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully meet the applicable course completion requirements may receive a certificate from Eduratnam to document their learning.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Learn in a supportive environment with access to relevant technology, digital tools, and learning resources.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to nurture talent, encourage creativity, and help learners develop the knowledge and confidence required to explore digital marketing opportunities.",
  },
  {
    title: "Career and Placement Assistance",
    description:
      "Get guidance with resume preparation, interview skills, and career opportunities. Placement assistance is subject to program terms and available opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options and study resources according to your schedule and program availability.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Our digital marketing course covers important areas of online marketing, from SEO fundamentals to social media strategies, paid campaigns, content marketing, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Understand concepts by applying them through practical exercises, case studies, campaign planning, and project-based activities.",
  },
  {
    title: "Industry Insights",
    description:
      "Learn about digital marketing trends, tools, and best practices through industry-related examples and guidance from experienced trainers.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning activities, discussions, and workshops that encourage knowledge sharing and a better understanding of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Work on relevant digital marketing activities such as keyword research, content planning, SEO exercises, and social media campaign development.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance and constructive feedback to help identify areas for improvement and work towards your learning and career goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Build professional connections through available collaborative activities, learning communities, and networking opportunities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Stay informed about changing digital platforms, emerging marketing tools, and industry developments through relevant learning updates.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in available networking activities that bring learners and professionals together to exchange knowledge and experiences.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group activities and practical projects to develop teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni and Peer Connections",
    description:
      "Connect with fellow learners and available alumni communities to exchange experiences, discuss learning opportunities, and share professional insights.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Explore workshops and seminars where available to learn about industry practices and interact with professionals.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop professional communication skills through activities involving industry research, outreach planning, and professional engagement.",
  },
  {
    title: "Digital Marketing Community",
    description:
      "Explore online forums, social media communities, and industry groups to exchange ideas and stay connected with the wider digital marketing ecosystem.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, skill requirements, resume preparation, and interview practices through available career guidance resources.",
  },
  {
    title: "Industry Insights",
    description:
      "Develop an understanding of current digital marketing trends, tools, and business practices to participate confidently in professional discussions.",
  },
  {
    title: "Guest Lectures and Industry Interaction",
    description:
      "Learn from available guest sessions and industry interactions that provide additional perspectives on professional digital marketing work.",
  },
  {
    title: "Online Networking",
    description:
      "Use available online learning and communication platforms to interact with peers, exchange knowledge, and collaborate beyond the classroom.",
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

export default function DigitalMarketingCertificationCourseHimachalPradesh() {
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
            Digital Marketing Certification Course In Himachal Pradesh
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
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a35]" />

            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the power of the digital realm with{" "}
              <strong className="text-[#173957]">Eduratnam's</strong>{" "}
              comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing Certification Course in Himachal Pradesh
              </strong>
              . In today's dynamic online business environment, understanding
              digital marketing strategies is an important step towards
              developing relevant professional skills.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, our learning approach helps you explore digital
              marketing concepts, understand industry practices, and develop
              the knowledge needed to navigate the digital landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[300px] w-full object-cover shadow-lg sm:h-[370px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                LEARN. CERTIFY. GROW.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Build Your Digital Skills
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
            title="About Eduratnam"
          />

          <p className="mb-10 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition
            and achievement by providing structured digital marketing
            learning opportunities. With a focus on practical knowledge,
            innovation, and relevant industry concepts, we aim to help
            learners build a strong foundation in digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To make digital marketing education accessible and meaningful, helping learners understand the evolving digital economy and prepare for opportunities in the online business environment."
            />

            <InfoCard
              title="Our Mission"
              description="To deliver structured learning experiences that combine digital marketing concepts, practical activities, and learner guidance to support personal and professional development."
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

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            Choosing the right digital marketing course can help you build
            relevant skills and understand the practical requirements of
            the industry. Eduratnam focuses on structured learning,
            practical exposure, and career-oriented guidance.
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

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Start Your Digital Transformation!
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a student, working professional, or
              entrepreneur looking to expand your digital presence,
              Eduratnam can help you take the next step in your learning
              journey. Explore digital marketing concepts and develop
              practical skills for the changing online world.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Excellence"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a holistic approach combining theoretical knowledge,
            practical skills, and an understanding of industry dynamics.
            Our learning approach is designed to help learners develop a
            comprehensive understanding of the digital marketing field.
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

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Learn Beyond Traditional Education
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Our approach focuses on developing practical understanding,
              encouraging creativity, and helping learners become familiar
              with digital marketing tools and strategies. The goal is to
              support your journey towards becoming a confident and
              adaptable digital marketing professional.
            </p>
          </div>

        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Professional Connections"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[2] text-gray-600">
            In the fast-paced world of digital marketing, professional
            connections and knowledge sharing can support your growth.
            Along with developing relevant skills, learners can explore
            networking opportunities through collaborative learning,
            professional communities, and available industry interactions.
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

          <div className="mt-10 border-l-4 border-[#d69a35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Grow Your Skills and Professional Network
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we understand that professional development
              involves both what you learn and how you connect with others.
              Explore digital marketing learning opportunities, exchange
              ideas with fellow learners, and build your understanding of
              the professional digital marketing environment.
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
            Your Future in Digital Marketing Starts Here!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-8 text-[15px] leading-[2] text-gray-200">
            Join Eduratnam and take the first step towards developing
            digital marketing knowledge and practical skills. Learn,
            explore, connect, and work towards your professional goals
            in the digital world.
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
