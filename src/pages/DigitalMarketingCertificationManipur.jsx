
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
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

const aboutItems = [
  {
    title: "Our Mission",
    description:
      "Our mission is to bridge the gap between ambition and achievement by offering practical and comprehensive digital marketing education. We aim to help learners develop the knowledge and confidence required to work in the evolving digital landscape."
  },
  {
    title: "Our Commitment",
    description:
      "At Eduratnam, we are committed to excellence, innovation, and industry relevance. We focus on nurturing talent, encouraging creativity, and helping students and professionals build skills that support their career goals."
  }
];

const reasons = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into the learning process."
  },
  {
    title: "Practical Learning Approach",
    description:
      "Go beyond theoretical concepts with practical exercises, projects, simulations, and workshops designed to help you understand how digital marketing works."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important areas of digital marketing, including SEO, social media marketing, content strategy, paid advertising, and analytics."
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the course requirements may receive an Eduratnam course completion certificate to document their learning journey."
  },
  {
    title: "Learning Environment",
    description:
      "Access a learning environment designed to support focused study, practical activities, and interaction with instructors. Available facilities may vary by learning mode."
  },
  {
    title: "Career Guidance",
    description:
      "Get guidance on resume preparation, interview readiness, portfolio development, and exploring opportunities in the digital marketing field."
  },
  {
    title: "Industry-Oriented Learning",
    description:
      "Understand current digital marketing practices through relevant examples, case studies, and practical activities aligned with industry requirements."
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options and schedules according to your requirements. Online and other learning arrangements depend on course availability."
  },
  {
    title: "Supportive Learning Community",
    description:
      "Learn alongside fellow students and digital marketing enthusiasts, exchange ideas, participate in discussions, and develop your professional confidence."
  }
];

const approachItems = [
  {
    title: "Structured Curriculum",
    description:
      "Our course follows a structured learning path covering essential digital marketing concepts, from SEO fundamentals to social media strategies and data analytics."
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical exercises, case studies, live project activities, and simulations that help develop useful digital marketing skills."
  },
  {
    title: "Industry Insights",
    description:
      "Understand industry trends and best practices with guidance from experienced instructors and relevant examples from the digital marketing field."
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning activities, discussions, workshops, and seminars where available to strengthen your understanding of digital marketing."
  },
  {
    title: "Practical Application",
    description:
      "Work on practical assignments and projects that help you understand campaign planning, content creation, online promotion, and performance measurement."
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning support, constructive feedback, and guidance to help identify areas for improvement and work towards your individual learning goals."
  },
  {
    title: "Networking Opportunities",
    description:
      "Build professional connections through group activities, collaborative projects, learning discussions, and available industry interaction opportunities."
  },
  {
    title: "Continuous Updates",
    description:
      "Digital marketing changes frequently. The course content and learning examples are designed to reflect relevant tools, platforms, and evolving industry practices."
  }
];

const networkingItems = [
  {
    title: "Networking Events",
    description:
      "Participate in networking activities and events where available to interact with fellow learners, instructors, and digital marketing professionals."
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group assignments and practical projects. These activities help develop teamwork, communication, and professional collaboration skills."
  },
  {
    title: "Alumni Connections",
    description:
      "Connect with fellow learners and alumni where networking opportunities are available. Share experiences, discuss career paths, and learn from others."
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Attend relevant workshops and seminars, where available, to understand industry practices and interact with professionals from the digital marketing field."
  },
  {
    title: "Networking Assignments",
    description:
      "Develop professional outreach and communication skills through activities that encourage you to research and connect with people working in digital marketing."
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, social media communities, and industry discussions to stay informed and connect with digital marketing enthusiasts."
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career options, job-market expectations, and skill requirements through available career guidance and learning support sessions."
  },
  {
    title: "Industry Insights",
    description:
      "Use your course knowledge to participate in meaningful professional discussions and understand emerging trends, tools, and digital marketing strategies."
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Gain exposure to professional environments through guest lectures or industry interaction sessions when such activities are organized and available."
  },
  {
    title: "Online Networking",
    description:
      "Use suitable online platforms and professional communities to exchange ideas, share learning experiences, and collaborate with other digital marketing learners."
  }
];

export default function DigitalMarketingCertificationManipur() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Eduratnam Education
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course In Manipur
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-amber-500" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's
              Digital Marketing Certification Course in Manipur. In
              today's dynamic online business environment, understanding
              digital marketing strategies can help you stay competitive
              and explore new career opportunities.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, our learning approach focuses on developing
              practical knowledge and skills to help you understand the
              digital marketing landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-amber-400">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">
                Digital Excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Who We Are"
            title="About Eduratnam"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition
            and achievement by offering a comprehensive Digital Marketing
            Certification Course. With a commitment to excellence,
            innovation, and industry relevance, we aim to help learners
            build a strong foundation in digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {aboutItems.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-amber-500 bg-white p-7 shadow-sm"
              >
                <h3 className="mb-3 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Eduratnam is more than a place to learn digital marketing.
              It is a learning community focused on nurturing talent,
              encouraging creativity, and helping individuals work
              towards their professional goals in the digital world.
            </p>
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
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program is an important step
            towards developing your digital marketing skills. Eduratnam
            focuses on practical education, relevant course content,
            and learning support to help you progress with confidence.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Start Your Journey
            </p>
            <h3 className="mb-4 text-2xl font-bold">
              Build Skills for the Digital Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Whether you are beginning your career, upgrading your
              professional skills, or growing your business, digital
              marketing knowledge can help you understand and navigate
              today's online opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="How We Teach"
            title="Our Approach: Nurturing Digital Excellence"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a combination of theoretical knowledge, practical
            skills, and awareness of industry developments. Our learning
            approach is designed to help students develop a well-rounded
            understanding of the digital marketing field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approachItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Learn Beyond Theory
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our focus is on helping learners understand how digital
              marketing concepts are applied in real situations. Through
              structured lessons, practical activities, and learning
              guidance, you can work towards becoming a more confident
              digital marketing professional.
            </p>
          </div>
        </div>
      </section>

      {/* Networking Section */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Connect and Grow"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course in Manipur"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In the fast-paced world of digital marketing, professional
            connections can support learning and career development.
            Along with developing practical skills, learners can explore
            opportunities to connect with fellow students, instructors,
            and professionals in the digital marketing community.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networkingItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Grow Your Professional Connections
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Your growth in digital marketing depends on continuous
              learning, practical experience, and meaningful professional
              interactions. Make the most of learning communities,
              collaborative activities, and available networking
              opportunities as you develop your digital marketing journey.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Begin Your Transformation
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Start Your Digital Marketing Journey with Eduratnam
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-20 bg-amber-500" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards developing your digital marketing
            knowledge and practical skills. Join Eduratnam's Digital
            Marketing Certification Course in Manipur and explore the
            opportunities of the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>

    </main>
  );
}
