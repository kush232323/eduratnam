
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    text: "Understand the fundamentals of digital marketing, its evolution, important terminology, online marketing channels, and strategies that help businesses build their digital presence.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    text: "Learn keyword research, search engine fundamentals, on-page optimization, off-page SEO, technical SEO basics, and strategies for improving website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    text: "Understand how to use social media platforms for brand awareness, audience engagement, content creation, community management, and social media advertising.",
  },
  {
    title: "Email Marketing",
    text: "Explore email campaign planning, audience segmentation, email content creation, campaign optimization, and techniques for building meaningful subscriber relationships.",
  },
  {
    title: "Content Marketing",
    text: "Learn how to plan, create, and distribute valuable content across digital platforms to attract audiences, communicate brand messages, and support business goals.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Understand paid advertising concepts, campaign setup, audience targeting, keyword selection, bidding strategies, and performance optimization across advertising platforms.",
  },
  {
    title: "Analytics and Data Insights",
    text: "Learn how to interpret digital marketing data, track campaign performance, understand important metrics, and use analytics insights to improve marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    text: "Explore mobile-friendly content, mobile audience behavior, mobile advertising concepts, and strategies for reaching audiences through mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    text: "Apply your learning through practical assignments, exercises, and projects that simulate digital marketing activities and help develop work samples.",
  },
  {
    title: "Interactive Learning Experience",
    text: "Participate in available live sessions, discussions, and question-and-answer activities to exchange ideas with instructors and fellow learners.",
  },
  {
    title: "Course Completion Certification",
    text: "Receive a course-completion certificate after successfully meeting the applicable course requirements, subject to the program's certification terms.",
  },
];

const whyChoose = [
  {
    title: "Industry-Relevant Curriculum",
    text: "Study a curriculum that combines foundational concepts with practical learning and covers important digital marketing topics, tools, and industry practices.",
  },
  {
    title: "Expert Faculty",
    text: "Learn from experienced instructors who share practical knowledge, industry perspectives, and guidance to help you understand digital marketing concepts.",
  },
  {
    title: "Practical Application through Projects",
    text: "Strengthen your knowledge through practical projects and exercises based on common digital marketing activities and business scenarios.",
  },
  {
    title: "Interactive Learning Environment",
    text: "Engage in online learning activities, discussions, live sessions where available, and collaborative exercises with instructors and other learners.",
  },
  {
    title: "Personalized Attention and Support",
    text: "Get learning assistance and guidance to understand topics, address questions, and improve your progress throughout the course.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    text: "Explore career guidance, resume preparation, interview support, and assistance in identifying relevant job opportunities. Employment is not guaranteed.",
  },
  {
    title: "Flexibility and Convenience",
    text: "Learn online from a suitable location and organize your study schedule around your personal and professional commitments.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    text: "Explore available learning resources and networking opportunities that can help you stay connected and continue developing your knowledge after the course.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, text }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-[#d99b32]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b32] bg-white p-6 shadow-[0_5px_25px_rgba(20,45,70,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[14px] leading-[1.9] text-gray-600">{text}</p>
    </div>
  );
}

export default function DigitalMarketingCourseOnlineHaryana() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4c]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Haryana
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* INTRO */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need to develop the latest digital marketing skills
              and knowledge. Our digital marketing course online in Haryana
              is designed to empower aspiring marketers, professionals, and
              entrepreneurs with industry-relevant learning.
            </p>

            <p className="text-[15px] leading-[2] text-gray-600">
              With a focus on practical applications, expert guidance, and
              interactive online learning, we aim to help learners understand
              digital marketing concepts and apply them in real-world
              situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99b32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN • APPLY • SUCCEED
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Learners for Digital Success"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting success in the dynamic field of digital marketing.
            Our learning approach combines theoretical knowledge with
            practical applications to help learners understand important
            marketing concepts and develop useful professional skills.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Expert Faculty"
              text="Learn from experienced instructors who bring industry knowledge, practical insights, and professional guidance to the online classroom."
            />

            <InfoCard
              title="Comprehensive Curriculum"
              text="Explore SEO, social media marketing, content marketing, email marketing, paid advertising, analytics, and other essential topics."
            />

            <InfoCard
              title="Interactive Learning Environment"
              text="Participate in online sessions, discussions, assignments, and collaborative learning activities where available."
            />

            <InfoCard
              title="Industry-Relevant Projects"
              text="Apply your knowledge through practical assignments and projects designed around common digital marketing scenarios."
            />

            <InfoCard
              title="Placement Assistance"
              text="Get career guidance and support in exploring suitable internships and job opportunities after course completion."
            />

            <InfoCard
              title="Flexibility and Convenience"
              text="Learn online from the comfort of your home and organize your study schedule around your personal and professional commitments."
            />
          </div>

          <div className="mt-10 border-l-[3px] border-[#d99b32] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Marketing Journey Starts Here
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Join a learning community focused on digital marketing
              knowledge, practical skill development, and professional growth.
              At Eduratnam, we aim to help you build the foundation needed to
              explore the opportunities of the online world.
            </p>
          </div>
        </div>
      </section>

      {/* COURSE OVERVIEW */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Haryana"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Are you ready to explore the world of digital marketing and
            develop skills for the online industry? Our course covers a wide
            range of modules designed to introduce you to the essential
            concepts, tools, and techniques used in modern digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Today, Prepare for Tomorrow
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              From digital marketing fundamentals to practical assignments
              and campaign analysis, develop an understanding of how online
              marketing strategies support business growth and audience
              engagement.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Haryana?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we focus on more than just delivering course
            content. Our goal is to create a learning experience that
            combines relevant knowledge, practical activities, instructor
            guidance, and career-oriented support.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Experience the Eduratnam Difference
            </h3>

            <p className="text-[15px] leading-[1.9] text-white/80">
              Choose a learning experience that encourages practical
              understanding, continuous improvement, and professional
              development. Begin your online digital marketing journey with
              Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4c]">
            Where Excellence Meets Innovation
          </p>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Start Your Digital Marketing Journey with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b32]" />

          <p className="mb-9 text-[15px] leading-[2] text-white/75">
            Build your knowledge, develop practical skills, and prepare to
            explore opportunities in the digital marketing industry. Join
            Eduratnam's online course and take your first step towards
            digital excellence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}
