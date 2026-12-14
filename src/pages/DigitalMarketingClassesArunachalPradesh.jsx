
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical insights, industry knowledge, and guidance to help you understand real-world marketing strategies.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing topics, including SEO, social media marketing, content marketing, email marketing, analytics, and more.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your knowledge through practical exercises, live projects, case studies, and simulations that help you apply concepts in real-world situations.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully completing the course requirements and assessments.",
  },
  {
    title: "Career Support",
    description:
      "Prepare for professional opportunities with resume-building guidance, interview preparation, career counselling, and placement assistance.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose suitable learning formats, including online sessions, in-person classes where available, or a blended learning approach.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop your skills with relevant digital marketing tools, learning resources, and practical exercises designed around industry workflows.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "Learn by doing through real-world projects, case studies, and practical exercises. Apply your knowledge to digital marketing situations and build skills that can support your professional goals.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study a curriculum covering essential digital marketing concepts, current practices, tools, and techniques to understand the changing digital landscape.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Explore learning options according to your existing knowledge, interests, and career aspirations, whether you are a beginner or an experienced professional.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Learn with guidance from experienced faculty and receive support in understanding industry trends, career development, and practical marketing strategies.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Develop the habit of continuous learning through updated learning materials, webinars, useful resources, and interaction with fellow learners.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Get familiar with relevant digital marketing platforms, analytics tools, and resources through guided demonstrations and practical learning activities.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Build knowledge and practical confidence that can help you pursue career growth, freelance opportunities, or your own digital business initiatives.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Explore important digital marketing modules, from search engine optimization and content strategy to social media marketing and analytics. Build a broad understanding of the digital ecosystem.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Work on practical exercises and project-based activities to understand campaign planning, content creation, performance analysis, and digital marketing strategy development.",
  },
  {
    title: "Industry Insights from Experienced Experts",
    description:
      "Understand professional practices and industry trends through the experience and guidance of faculty members familiar with the digital marketing field.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Choose a learning direction that matches your goals. Whether you are starting your career or upgrading existing skills, focus on the topics most relevant to your journey.",
  },
  {
    title: "Mentorship for Guided Success",
    description:
      "Receive learning and career guidance to help you understand professional expectations, improve your skills, and plan your next steps in digital marketing.",
  },
  {
    title: "Continuous Learning for Future-Ready Professionals",
    description:
      "Stay connected with learning resources and industry developments to keep improving your digital marketing knowledge as platforms and strategies evolve.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d49a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-extrabold text-[#d49a35]">
        {String(number).padStart(2, "0")}
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c28b2d]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingClassesArunachalPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0aa45]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes
          </h1>
          <p className="mt-3 text-base font-medium text-gray-200 sm:text-lg">
            In Arunachal Pradesh
          </p>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d49a35]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d49a35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing classes in Arunachal Pradesh
              </strong>
              . Our learning programs are designed to help beginners,
              students, entrepreneurs, and working professionals develop
              practical knowledge and essential digital marketing skills.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to begin a new career, improve your marketing
              knowledge, or grow your business online, Eduratnam provides a
              learning environment focused on practical understanding,
              mentorship, and continuous improvement.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing learning"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e0aa45]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. With a focus on educational quality,
            practical learning, and continuous improvement, we aim to help
            learners understand the opportunities and challenges of the
            digital marketing industry.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d49a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Our vision is to encourage personal and professional growth
                in the digital world. We aspire to nurture knowledgeable,
                creative, and forward-thinking individuals who can use digital
                marketing skills to create meaningful opportunities for
                themselves and their businesses.
              </p>
            </div>

            <div className="border-l-4 border-[#d49a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We focus on providing relevant learning experiences through
                expert guidance, practical exercises, updated course content,
                and career development support. Our goal is to help learners
                build confidence and become better prepared for the digital
                landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam?"
            title="Why Choose Our Digital Marketing Classes in Arunachal Pradesh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program can make a difference in
            your professional journey. At Eduratnam, we combine structured
            learning, practical exposure, expert guidance, and career support
            to create a meaningful digital marketing learning experience.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to upgrade
              your skills or a beginner interested in entering the digital
              industry, Eduratnam can help you take the next step. Explore
              our Digital Marketing classes in Arunachal Pradesh and begin
              developing the knowledge needed to grow in the online world.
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. Our approach combines
            practical experience, strategic thinking, mentorship, and
            continuous learning to help learners understand the evolving
            digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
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

      {/* Unique Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Unique Approach"
            title="Navigating Success: Your Path to Digital Marketing Mastery"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our learning experience is designed to help you develop a
            well-rounded understanding of digital marketing. From core
            concepts to practical campaign activities, each learning area
            supports your journey towards becoming more confident in the
            digital space.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <div
                key={index}
                className="flex gap-5 border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-[#d49a35] text-lg font-extrabold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-bold leading-snug text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.9] text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to explore the possibilities of digital marketing?
              Join Eduratnam and experience a learning journey that goes
              beyond theory. Develop practical skills, understand industry
              practices, and work towards your professional goals with
              confidence. Your digital journey begins here!
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0aa45]">
            Start Your Digital Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-[40px]">
            Build Your Future with Digital Marketing Skills
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d49a35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards your career and business goals with
            Eduratnam. Explore our Digital Marketing classes in Arunachal
            Pradesh and develop the practical knowledge needed to navigate
            the ever-changing digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d49a35] px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}