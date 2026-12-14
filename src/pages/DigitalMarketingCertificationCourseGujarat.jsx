
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals through practical insights, real-world examples, and industry-focused guidance.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Build practical skills through hands-on activities, live projects, simulations, and workshops based on real digital marketing challenges.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore SEO, social media marketing, analytics, content strategy, and other essential areas of modern digital marketing.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the program and its required learning activities.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Learn in a supportive environment with access to modern learning resources, technology, and practical training facilities.",
  },
  {
    title: "Our Commitment",
    description:
      "We focus on nurturing talent, encouraging creativity, and supporting learners through mentorship and career-oriented education.",
  },
  {
    title: "Industry-Aligned Learning",
    description:
      "Develop knowledge and skills aligned with current digital marketing practices and the changing requirements of the industry.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get career support through resume guidance, interview preparation, and assistance in exploring relevant job opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore suitable learning options such as weekend sessions, online learning modules, and recorded lectures, subject to availability.",
  },
];

const learningApproach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured curriculum covering digital marketing fundamentals, SEO, social media strategies, analytics, and other essential topics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical exercises, case studies, live projects, and digital marketing simulations.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current industry trends and best practices with guidance and insights from experienced professionals.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning sessions, workshops, and seminars designed to expand your understanding of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Work on practical assignments and projects that help you develop experience and build a portfolio of your learning.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Benefit from individual guidance, constructive feedback, and career-related suggestions based on your learning progress and goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and digital marketing professionals through collaborative activities and networking opportunities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Explore updated learning topics and current digital marketing practices to keep your knowledge relevant in a changing industry.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in networking activities that bring learners, alumni, and industry professionals together to exchange ideas and experiences.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group assignments and practical projects that encourage teamwork and professional connections.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and gain useful perspectives, guidance, and professional insights.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn from industry-focused workshops and seminars while interacting with professionals and exploring current marketing practices.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop communication and professional outreach skills through assignments that encourage interaction with people in the field.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, social media communities, and industry events to connect with digital marketing enthusiasts and professionals.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, job trends, and skill requirements through career-oriented guidance and learning sessions.",
  },
  {
    title: "Industry Insights",
    description:
      "Stay informed about digital marketing developments and use your knowledge to participate in meaningful professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Gain exposure to professional environments through industry interactions and guest sessions, subject to availability.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use suitable online platforms and learning communities to exchange knowledge, connect with peers, and collaborate beyond the classroom.",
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

export default function DigitalMarketingCertificationCourseGujarat() {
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
            Digital Marketing Certification Course In Gujarat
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
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's
              Digital Marketing Certification Course in Gujarat. In the
              dynamic landscape of online business, staying ahead requires
              a deep understanding of digital marketing strategies.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Eduratnam is your learning partner, helping you develop the
              skills and knowledge needed to understand digital marketing
              and grow in the digital age.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN. PRACTICE. GROW.
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Building Digital Skills for a Better Future"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition
            and achievement by offering a comprehensive Digital Marketing
            Certification Course in Gujarat. With a commitment to
            excellence, innovation, and industry relevance, we focus on
            delivering learning experiences that help students, working
            professionals, and entrepreneurs understand the digital world.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              description="To make digital marketing education accessible and meaningful by combining foundational knowledge, practical learning, and career-oriented guidance."
            />
            <InfoCard
              title="Our Commitment"
              description="We aim to nurture talent, encourage creativity, and support learners through relevant curriculum, mentorship, and a collaborative learning environment."
            />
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
          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Whether you are a student, working professional, or
            entrepreneur looking to expand your digital presence,
            Eduratnam provides a learning environment focused on practical
            knowledge, industry awareness, and continuous development.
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
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Excellence"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a holistic approach combining theoretical knowledge,
            practical skills, and an understanding of industry dynamics.
            Our approach focuses on developing the comprehensive skill
            set needed to grow in the competitive digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our approach is not just about education; it is about
              transformation. Through practical learning, mentorship,
              industry insights, and collaborative activities, we aim to
              help learners become confident and adaptable digital
              marketing professionals.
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
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            In the fast-paced world of digital marketing, building a
            professional network is an important part of career growth.
            Along with developing relevant skills, learners can explore
            opportunities to connect with peers, alumni, and professionals
            within the digital marketing community.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Connect, Collaborate and Grow
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we believe that professional growth involves
              both what you learn and the connections you build. Join us
              in Gujarat to develop your digital marketing knowledge,
              exchange ideas, and explore opportunities for continued
              learning and career development.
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
            Your Future in Digital Marketing Starts Here!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b35]" />
          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step toward developing your digital marketing
            skills with Eduratnam. Learn, practice, connect, and prepare
            yourself for opportunities in the evolving digital world.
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
