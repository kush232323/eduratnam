
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world examples to help you understand modern marketing strategies.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through practical exercises, campaign activities, case studies, and project-based learning that connect concepts with real marketing situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics, including SEO, social media marketing, paid advertising, analytics, email marketing, and content strategy.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the applicable course requirements. It provides a record of your learning and achievement.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Learn in a supportive environment with technology-enabled classrooms and digital learning resources designed to make your educational experience engaging.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to nurture talent, encourage creativity, and support learners through structured education, practical activities, and guidance throughout their learning journey.",
  },
  {
    title: "Career-Oriented Learning",
    description:
      "Develop knowledge and practical skills relevant to digital marketing roles. Course content is designed to help learners understand the requirements of the modern digital workplace.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Explore career guidance, resume-building support, interview preparation, and placement assistance where available. Employment opportunities depend on individual qualifications and employer requirements.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats and schedules designed to support different learner needs. Weekend classes, online learning, and recorded resources may be available depending on the course arrangement.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering digital marketing fundamentals, SEO, social media strategies, paid advertising, content marketing, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Learn by doing through practical exercises, campaign planning, case studies, and project activities that help you understand how digital marketing concepts work in real situations.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current marketing practices, evolving digital platforms, and industry trends through examples and insights shared during the learning experience.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning activities, discussions, and workshops where available. These sessions help learners exchange ideas and understand different marketing approaches.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through marketing plans, content activities, campaign exercises, and practical assignments that can help demonstrate your developing skills.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance and constructive feedback to help identify areas for improvement and work toward your individual digital marketing goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Explore opportunities to connect with fellow learners, instructors, and digital marketing professionals through available collaborative activities and community interactions.",
  },
  {
    title: "Continuous Updates",
    description:
      "Stay familiar with changing digital marketing practices, platform developments, emerging technologies, and new strategies through updated learning content where available.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Explore networking sessions and learning events where available. Such activities can help you interact with fellow learners and professionals and exchange useful ideas.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group activities and practical assignments. Collaboration helps develop teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners where an alumni community or relevant activities are available. Exchange experiences and learn from different career journeys.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Participate in workshops, guest sessions, and seminars where available to learn about industry practices and interact with professionals.",
  },
  {
    title: "Networking Assignments",
    description:
      "Practice professional communication and outreach through learning activities that encourage you to research digital marketing professionals and understand their career experiences.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, professional groups, social media communities, and industry discussions to stay connected with the wider digital marketing ecosystem.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, skill requirements, resume preparation, and interview expectations through career guidance and support where available.",
  },
  {
    title: "Industry Insights",
    description:
      "Build awareness of digital marketing trends, campaign strategies, and changing business requirements to participate more confidently in professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Learn from industry visits and guest lectures when organized as part of the available course activities. These experiences can provide additional exposure to professional environments.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use relevant online communities and professional networking platforms to exchange knowledge, connect with peers, and explore digital marketing discussions.",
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

export default function DigitalMarketingCertificationCourseChhattisgarh() {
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
            Digital Marketing Certification Course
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
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69b36]" />
            <p className="text-[15px] leading-[2] text-gray-600">
              Unlock the power of the digital world with Eduratnam's Digital
              Marketing Certification Course in Chhattisgarh. In today's
              competitive online environment, understanding digital marketing
              strategies can help individuals and businesses build a stronger
              digital presence.
            </p>
            <p className="mt-4 text-[15px] leading-[2] text-gray-600">
              Whether you are a student, working professional, entrepreneur,
              or aspiring marketer, this learning journey is designed to help
              you develop essential knowledge and practical skills for the
              evolving digital landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#d69b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 left-5 z-20 bg-[#173957] px-7 py-3 text-sm font-bold tracking-wider text-white">
              LEARN. CERTIFY. GROW.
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
          <p className="max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to help learners develop relevant
            knowledge and practical capabilities through a structured Digital
            Marketing Certification Course in Chhattisgarh. With a focus on
            learning, innovation, and industry relevance, we aim to create an
            environment where students can explore their potential and work
            toward their professional goals.
          </p>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible through
                structured lessons, practical learning, and relevant skills
                that help learners understand the modern digital environment.
              </p>
            </div>
            <div className="border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to encouraging creativity, supporting
                continuous learning, and providing learners with guidance
                throughout their digital marketing education journey.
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
            title="Develop Skills for the Digital World"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Discover a learning experience that combines essential digital
            marketing concepts, practical activities, and career-oriented
            guidance to help you work toward your goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Begin Your Digital Transformation
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a student, professional, or entrepreneur,
              develop your understanding of digital marketing with Eduratnam.
              Build your knowledge, explore practical strategies, and prepare
              yourself to adapt to the changing digital environment.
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

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Excellence"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Mastering digital marketing requires a combination of theoretical
            knowledge, practical skills, and an understanding of industry
            developments. Our learning approach focuses on helping students
            build a balanced skill set through structured education and
            practical exposure.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 border-l-4 border-[#d69b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Practice, and Transform
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our approach is designed to go beyond conventional learning.
              Through practical activities, mentorship where available, and
              continuous learning, you can strengthen your understanding and
              work toward becoming a confident digital marketing professional.
            </p>
          </div>
        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Networking"
            title="Build Your Network with Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Building professional connections can complement your digital
            marketing knowledge. Explore opportunities to exchange ideas,
            collaborate with other learners, and understand the wider digital
            marketing community through networking and learning activities
            where available.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-9 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Your Knowledge and Professional Connections
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam's digital marketing learning journey in
              Chhattisgarh. Develop relevant skills, explore professional
              communities, and take meaningful steps toward your career goals.
              Your digital marketing journey begins with learning and
              consistent practice.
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
            Your Future in Digital Marketing Starts Here!
          </h2>
          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d69b36]" />
          <p className="text-[15px] leading-[2] text-gray-300">
            Learn the art and science of digital marketing with Eduratnam.
            Build your knowledge, strengthen your practical understanding, and
            take the next step toward your digital goals.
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
