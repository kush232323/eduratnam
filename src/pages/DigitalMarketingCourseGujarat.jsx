
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    text: "Understand how search engines work, optimize websites and improve organic visibility through keyword research, on-page SEO, technical SEO and link-building strategies.",
  },
  {
    title: "Social Media Marketing",
    text: "Learn to use social media platforms to create engaging campaigns, connect with audiences and build a consistent online brand presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Explore paid advertising concepts, campaign planning, audience targeting, budget management and performance optimization.",
  },
  {
    title: "Content Marketing",
    text: "Learn how to develop content strategies, create valuable content and connect with target audiences through blogs, articles and other digital formats.",
  },
  {
    title: "Analytics and Reporting",
    text: "Understand website and campaign performance through analytics, reporting and data-driven decision-making.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    text: "Learn from experienced instructors and gain practical insights into digital marketing strategies, tools and industry practices.",
  },
  {
    title: "Practical Learning Environment",
    text: "Strengthen your understanding through practical exercises, projects and activities that connect digital marketing theory with real-world applications.",
  },
  {
    title: "Tailored Curriculum",
    text: "Explore a comprehensive curriculum covering SEO, SEM, social media marketing, content marketing, analytics and other important digital marketing areas.",
  },
  {
    title: "Practical Tools and Resources",
    text: "Get exposure to relevant digital marketing tools and technologies that can help you understand professional marketing workflows.",
  },
  {
    title: "Career Assistance",
    text: "Access career guidance, resume preparation and interview support to help you prepare for digital marketing opportunities.",
  },
  {
    title: "Flexible Learning Options",
    text: "Explore available online classes and weekend batches to balance learning with your work, education and other commitments.",
  },
  {
    title: "Comprehensive Skill Development",
    text: "Build a broad skill set across SEO, social media, PPC advertising, content marketing and analytics.",
  },
  {
    title: "Networking Opportunities",
    text: "Interact with fellow learners and explore opportunities to exchange ideas, participate in learning activities and build professional connections.",
  },
  {
    title: "Learning-Focused Outcomes",
    text: "Develop practical knowledge and professional confidence through structured learning and skill-building activities.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    text: "Combine theoretical concepts with practical exercises and real-world scenarios to develop a well-rounded understanding of digital marketing.",
  },
  {
    title: "Practical Application",
    text: "Work through hands-on exercises, case studies and projects that help you apply digital marketing concepts to practical situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore digital marketing topics and tools aligned with current industry practices, from SEO to social media marketing.",
  },
  {
    title: "Expert-Led Instruction",
    text: "Learn with guidance from experienced professionals who share practical insights, industry knowledge and relevant examples.",
  },
  {
    title: "Personalized Guidance",
    text: "Receive learning support and guidance to help address your questions and progress through the course according to your learning needs.",
  },
  {
    title: "Project-Based Learning",
    text: "Build practical experience through projects that simulate digital marketing tasks and help you develop work samples for your portfolio.",
  },
  {
    title: "Interactive Classrooms",
    text: "Participate in discussions, collaborative exercises and interactive learning activities that encourage knowledge sharing.",
  },
  {
    title: "Career Development Support",
    text: "Prepare for professional opportunities with career guidance, resume-building assistance and interview preparation support.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certification",
    text: "Receive a course completion certificate after successfully meeting the applicable course requirements and assessments.",
  },
  {
    title: "Learning Resources",
    text: "Explore available learning resources and reference materials to revise concepts and continue developing your digital marketing knowledge.",
  },
  {
    title: "Alumni Connections",
    text: "Stay connected with fellow learners and explore opportunities for knowledge sharing, networking and professional collaboration.",
  },
  {
    title: "Continued Learning Opportunities",
    text: "Keep developing your expertise by exploring relevant workshops, learning resources and advanced digital marketing topics when available.",
  },
  {
    title: "Career Counseling",
    text: "Get guidance on possible digital marketing career paths, specialization areas and professional development goals.",
  },
  {
    title: "Job Preparation Assistance",
    text: "Prepare for job opportunities with resume guidance, interview preparation and career-related support.",
  },
  {
    title: "Entrepreneurial Guidance",
    text: "Explore digital marketing strategies that can support your business ideas, online presence and entrepreneurial goals.",
  },
  {
    title: "Alumni and Networking Activities",
    text: "Explore available alumni activities, networking sessions and learning events to stay connected with the digital marketing community.",
  },
  {
    title: "Course Material Access",
    text: "Revisit course concepts using learning materials available under the applicable course access terms.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, text }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b36]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
    </div>
  </div>
);

const DigitalMarketingCourseGujarat = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center px-5 py-14">
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ae4b]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Gujarat
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d99b36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99b36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with Eduratnam's
              comprehensive digital marketing course in Gujarat. We understand
              the dynamic landscape of the digital world and focus on
              empowering learners with the knowledge and skills needed to
              develop in this evolving field.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert-led instruction, practical learning, a
              customized curriculum and flexible learning options, you can
              build a strong foundation in digital marketing and work towards
              your professional goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Your Digital Learning Journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore the Key Areas of Digital Marketing"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course introduces you to essential
            strategies, platforms and tools used to build online visibility,
            connect with audiences and understand marketing performance.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Take the First Step Towards Success
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Enroll in the digital marketing course in Gujarat and begin
              developing the knowledge and practical skills needed to explore
              opportunities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a learning experience that
            combines industry knowledge, practical activities and career
            preparation to help learners develop their digital marketing
            capabilities.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Marketing Journey Starts Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam as your learning partner and work towards
              developing the skills, knowledge and confidence to grow in the
              ever-changing world of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Excellence in Gujarat"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our methodology goes beyond traditional education. We combine
            practical skills, industry insights and structured learning to
            help you understand digital marketing and navigate its changing
            professional landscape.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Education That Goes Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our focus is to help you develop practical understanding,
              strategic thinking and the confidence to apply digital marketing
              concepts in different professional situations.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Elevate Your Digital Marketing Career with Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing your digital marketing course is an important step in
            your learning journey. Continue building your knowledge and
            preparing for professional opportunities with the learning and
            career support available through Eduratnam.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Partner for Your Continued Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to support your digital marketing journey through
              structured learning, practical knowledge and career guidance.
              Keep exploring, improving your skills and discovering new
              possibilities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ae4b]">
            Start Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Transform Your Passion into Digital Marketing Skills!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards digital success with Eduratnam. Explore
            our digital marketing course in Gujarat and begin your journey
            towards learning, practicing and growing.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseGujarat;
