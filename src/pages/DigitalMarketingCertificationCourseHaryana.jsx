
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals and gain practical insights, industry knowledge, and real-world perspectives.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Develop your skills through hands-on projects, practical exercises, case studies, simulations, and workshops.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore SEO, social media marketing, paid advertising, content strategy, analytics, and other important digital marketing topics.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the program, subject to the applicable course requirements.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Learn with the support of modern classroom resources, technology, and learning facilities designed to support your development.",
  },
  {
    title: "Supportive Learning Community",
    description:
      "Become part of a learning environment that encourages creativity, collaboration, knowledge sharing, and professional growth.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get guidance with resume preparation, interview practice, and career opportunities. Placement assistance depends on eligibility and available opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore learning options designed to accommodate different schedules and learning preferences, subject to course availability.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering digital marketing fundamentals, SEO, social media strategies, paid advertising, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply concepts through practical projects, case studies, campaign exercises, and simulations based on real-world marketing situations.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current digital marketing practices, emerging trends, and industry requirements through practical examples and expert guidance.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Explore digital marketing topics through interactive sessions, discussions, workshops, and learning activities.",
  },
  {
    title: "Practical Application",
    description:
      "Build practical experience through marketing exercises and projects that can help demonstrate your understanding and skills.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance, constructive feedback, and career-related suggestions according to your interests and learning goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through collaborative activities, learning communities, and networking opportunities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Keep learning about changing digital platforms, marketing technologies, tools, and strategies through updated learning resources.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in networking activities and events, where available, to interact with learners, professionals, and people interested in digital marketing.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group assignments and practical projects to develop teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and exchange experiences, insights, and professional guidance.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn from workshops, seminars, and expert sessions that introduce you to practical industry perspectives and emerging marketing practices.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop professional communication and outreach skills through activities that encourage interaction with people in the digital marketing field.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, professional groups, social media communities, and industry events to expand your knowledge and connections.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, job roles, skill requirements, and professional development opportunities through career-focused guidance.",
  },
  {
    title: "Industry Insights",
    description:
      "Stay informed about digital marketing trends and developments so you can participate in meaningful professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Explore industry exposure opportunities and guest sessions, subject to availability, to understand professional digital marketing environments.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use relevant online communities and professional platforms to share ideas, exchange knowledge, and collaborate with other learners.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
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

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99b32]/50 text-sm font-bold text-[#c58a25] transition group-hover:bg-[#d99b32] group-hover:text-white">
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
}

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b32] bg-white p-6 shadow-[0_5px_25px_rgba(15,40,65,0.05)]">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingCertificationCourseHaryana() {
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
        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a33a]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course In Haryana
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Haryana. In today's
              competitive online business environment, understanding digital
              marketing strategies can help individuals and businesses build
              their online presence and reach the right audiences.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our learning approach focuses on developing practical knowledge
              and digital marketing skills through structured lessons,
              practical exercises, and industry-relevant topics.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or entrepreneur,
              this course is designed to help you explore digital marketing
              and work towards your professional goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[390px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e2a53d]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">
                Digital Marketing Certification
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
            title="Bridging the Gap Between Ambition and Achievement"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to support learners through
            comprehensive digital marketing education that combines
            foundational concepts, practical skills, and industry-relevant
            knowledge. We aim to create an environment where students can
            develop their understanding and prepare for the changing demands
            of the digital world.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Learning Mission"
              description="Help learners understand the digital marketing landscape through structured education, practical activities, and relevant learning resources."
            />
            <InfoCard
              title="Practical Skill Development"
              description="Encourage learners to apply concepts through projects, case studies, campaign exercises, and practical assignments."
            />
            <InfoCard
              title="Industry-Relevant Education"
              description="Explore current digital marketing topics, commonly used tools, marketing platforms, and evolving industry practices."
            />
            <InfoCard
              title="Career and Professional Growth"
              description="Support learners with career guidance, professional development resources, and placement assistance based on eligibility and available opportunities."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-[#173957] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-white">
              More Than Just a Course
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Eduratnam aims to create a supportive learning community where
              students, mentors, and digital enthusiasts can exchange ideas,
              develop practical knowledge, and work towards professional
              growth. Our focus is on helping learners become confident and
              adaptable in the digital marketing field.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Build Your Digital Skills with the Right Learning Support"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Selecting the right digital marketing course is an important step
            towards developing your skills. Explore the learning features and
            support available through Eduratnam.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Prepare for Your Next Opportunity
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Build a foundation in digital marketing, improve your practical
              understanding, and explore the skills needed across different
              marketing roles. Your learning journey can be the first step
              towards new professional opportunities.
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
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a balanced combination of theoretical knowledge,
            practical skills, and an understanding of industry developments.
            Our approach is designed to help learners build a comprehensive
            skill set and develop confidence in applying digital marketing
            strategies.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning That Goes Beyond Theory
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our approach combines structured lessons, practical
              application, expert guidance, and continuous learning. We aim
              to help you understand not just what digital marketing is, but
              also how different strategies can be used to address real
              business and marketing challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Networking */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Networking"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course in Haryana"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional connections can complement
            your technical knowledge and learning experience. Eduratnam
            encourages collaboration, community participation, and
            professional interaction to help learners understand the wider
            digital marketing ecosystem.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Your Skills and Professional Connections
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Your development in digital marketing involves more than
              learning tools and techniques. Collaboration, communication,
              networking, and continuous knowledge sharing can also help you
              grow. Take part in learning activities and build connections
              that support your professional journey.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a33a]">
            Your Digital Future Starts Here
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Start Your Digital Marketing Certification Journey in Haryana
          </h2>
          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d99b32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Be prepared to learn, innovate, and grow in the digital world.
            Choose Eduratnam to strengthen your digital marketing knowledge,
            develop practical skills, and take the next step towards your
            professional goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}