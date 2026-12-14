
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

const ContentItem = ({ number, title, children }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
      {number}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {children}
      </p>
    </div>
  </div>
);

const highlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn SEO techniques to improve website visibility in search engine results, understand keyword research, optimize website content, and work towards increasing organic traffic.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to use social media platforms to create engaging campaigns, connect with target audiences, and build a consistent online presence for brands.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, campaign setup, audience targeting, budget planning, and performance optimization to make informed advertising decisions.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop content strategies that connect with audiences through useful blogs, website content, social media posts, and other digital formats.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand digital marketing data, monitor campaign performance, interpret analytics, and use reports to make data-driven marketing decisions.",
  },
];

const reasons = [
  {
    title: "Industry Expertise",
    description:
      "Learn from experienced professionals and gain insights into digital marketing practices, industry trends, and strategies used in real-world projects.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Build practical knowledge through exercises, assignments, case studies, and activities that help you understand how digital marketing works.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important areas of digital marketing.",
  },
  {
    title: "Learning Facilities",
    description:
      "Access a learning environment designed to support practical activities, experimentation, and the development of digital marketing skills.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume-building support, interview preparation, and assistance in exploring relevant internship and job opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore flexible learning options, including online classes and weekend batches, subject to course availability and scheduling.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Develop a broad understanding of SEO, social media, PPC advertising, content marketing, analytics, and other essential digital marketing skills.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through learning activities, workshops, and networking opportunities where available.",
  },
  {
    title: "Learning and Career Growth",
    description:
      "Build a foundation for exploring different digital marketing roles and continue developing your skills as the industry evolves.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Our learning approach combines theoretical concepts with practical exercises, helping learners understand different aspects of digital marketing in a structured way.",
  },
  {
    title: "Practical Application",
    description:
      "Work through hands-on exercises, case studies, and project-based activities to understand how digital marketing strategies can be applied to real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics and tools while learning about current practices, changing trends, and emerging technologies.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical knowledge, industry insights, and guidance throughout the learning process.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Receive learning support and guidance to help address questions, understand challenging concepts, and progress through the course.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Participate in practical projects that help strengthen your understanding and give you opportunities to demonstrate your digital marketing knowledge.",
  },
  {
    title: "Interactive Classrooms",
    description:
      "Take part in discussions, collaborative activities, and interactive learning sessions that encourage participation and knowledge sharing.",
  },
  {
    title: "Career Development Support",
    description:
      "Get guidance with resume preparation, interview readiness, and exploring relevant career opportunities after completing the course.",
  },
];

const benefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course-completion certificate after successfully meeting the course requirements. It can help document your learning and skills development.",
  },
  {
    title: "Learning Resources",
    description:
      "Access available learning materials and resources to revise important concepts and strengthen your understanding of digital marketing.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and alumni where community and networking opportunities are available.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Explore additional workshops, learning sessions, and advanced topics when available to continue improving your digital marketing knowledge.",
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance on potential career paths, digital marketing specializations, and professional development opportunities.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Receive career support such as resume-building guidance, interview preparation, and assistance in exploring relevant job opportunities.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Learn how digital marketing can support business growth, online promotion, audience development, and the launch of your own venture.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Participate in available networking sessions, workshops, and learning events to connect with other digital marketing learners and professionals.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit available course materials according to the access period and terms provided with your course enrollment.",
  },
];

const DigitalMarketingCourseKerala = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Eduratnam Education
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Kerala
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

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Success!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive
              <strong className="text-[#173957]">
                {" "}Digital Marketing course in Kerala.
              </strong>{" "}
              At Eduratnam, we understand the dynamic landscape of the digital
              world and are committed to empowering you with the knowledge and
              skills needed to excel in digital marketing.
            </p>

            <p className="mb-4 text-[15px] leading-[1.95] text-gray-600">
              Our expert-led learning combines industry insights with practical
              activities to help you understand the latest digital marketing
              trends, tools, and strategies.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or aspiring
              entrepreneur, this course can help you build a foundation in
              different areas of digital marketing.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[350px] w-full object-cover shadow-xl md:h-[420px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px] text-white">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="What You Will Learn"
            title="Digital Marketing Course Highlights"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore essential digital marketing skills through a structured
            curriculum covering search engines, social media, paid advertising,
            content creation, and analytics.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {highlights.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Enroll in our Digital Marketing course in Kerala and take the
              first step towards developing skills for the evolving digital
              industry. Join Eduratnam and turn your interest in digital
              marketing into practical knowledge.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we aim to provide a learning experience that helps
            individuals understand digital marketing and develop relevant
            practical skills. Here are some reasons to consider learning with us.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam as your learning partner and build a foundation
              in digital marketing through structured lessons, practical
              activities, and career development guidance.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Excellence in Kerala"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach to digital marketing education focuses
            on practical skills, industry insights, and structured learning.
            We aim to help learners understand the competitive digital
            landscape with confidence.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience Practical Digital Marketing Education
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Begin your digital marketing journey with Eduratnam. Develop
              your understanding through practical learning, instructor
              guidance, and project-based activities.
            </p>
          </div>

        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="After-Course Benefits: Elevate Your Digital Marketing Career with Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our Digital Marketing course in Kerala is the beginning
            of your learning journey. Eduratnam aims to support learners with
            useful resources and career guidance as they work towards their
            professional goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to be a learning partner throughout your digital
              marketing journey. Continue building your knowledge, improving
              your skills, and exploring new opportunities in the digital world.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Take the First Step
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Start Your Digital Marketing Journey in Kerala!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Develop practical digital marketing skills with Eduratnam.
            Explore our course, learn from structured training, and take
            the next step towards your digital career goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>

        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingCourseKerala;
