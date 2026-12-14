
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn how search engines work, understand keyword research, on-page and off-page SEO, technical SEO, and strategies to improve website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to use social media platforms to create engaging campaigns, connect with target audiences, build brand awareness, and strengthen an online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, campaign planning, audience targeting, ad creation, budget management, and performance optimization.",
  },
  {
    title: "Content Marketing",
    description:
      "Learn to plan and create useful content strategies through blogs, articles, website content, and other formats that attract and engage audiences.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand website and campaign analytics, performance measurement, reporting, and data-driven decision-making to evaluate digital marketing results.",
  },
];

const whyChooseItems = [
  {
    title: "Industry Expertise",
    description:
      "Learn from instructors with practical knowledge of digital marketing. Understand industry practices, useful strategies, and current marketing concepts through expert guidance.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop practical understanding through exercises, assignments, case studies, and project-based activities that connect theoretical concepts with real marketing situations.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important areas of digital marketing.",
  },
  {
    title: "Learning Facilities",
    description:
      "Access a supportive learning environment and relevant digital marketing tools and resources, depending on your selected course format.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume preparation support, and interview preparation. Placement or internship assistance may be available subject to course terms and opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online classes and weekend batches to find a learning schedule that suits your personal and professional commitments.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Build a broad understanding of SEO, social media marketing, PPC advertising, content marketing, and analytics to prepare for different digital marketing responsibilities.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with fellow learners and instructors, exchange ideas, and develop professional connections through available learning activities and community opportunities.",
  },
  {
    title: "Career-Focused Learning",
    description:
      "Develop relevant knowledge and practical skills that can support your professional growth and help you explore opportunities in the digital marketing field.",
  },
];

const approachItems = [
  {
    title: "Holistic Learning Experience",
    description:
      "Experience a balanced learning process that combines digital marketing concepts with practical exercises. Understand how different marketing channels work together to build an effective online presence.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your knowledge through hands-on exercises, case studies, and project-based activities. Apply marketing concepts to practical scenarios and understand how campaigns are developed.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn important digital marketing topics aligned with current industry practices. Explore SEO, social media marketing, content marketing, paid advertising, and analytics.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who can explain digital marketing concepts through practical examples, industry insights, and structured guidance.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Receive learning guidance based on your progress, interests, and learning requirements. Develop a better understanding of topics that are important to your goals.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Work through practical assignments and project exercises that help you understand campaign planning, content creation, marketing execution, and performance evaluation.",
  },
  {
    title: "Interactive Classrooms",
    description:
      "Participate in discussions, collaborative activities, and interactive learning sessions that encourage knowledge sharing and better understanding of digital marketing concepts.",
  },
  {
    title: "Career Development Support",
    description:
      "Prepare for professional opportunities with career guidance, resume-building suggestions, interview preparation, and information about digital marketing roles.",
  },
];

const afterCourseItems = [
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. Use it to document your learning experience and acquired knowledge.",
  },
  {
    title: "Learning Resources",
    description:
      "Access additional learning materials and resources where available under the applicable course terms. These resources can help you revise concepts and strengthen your understanding.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and available community activities. Share ideas, exchange knowledge, and learn from the experiences of others.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Explore available workshops, refresher sessions, and advanced learning opportunities to improve your knowledge as digital marketing platforms continue to evolve.",
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance on digital marketing career paths, specialization options, professional development, and skills that may help you prepare for different industry roles.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Receive career support such as resume preparation, interview guidance, and information about relevant opportunities. Placement assistance depends on program terms and available openings.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Explore the fundamentals of starting a digital marketing service or business. Understand client requirements, service planning, online promotion, and business development basics.",
  },
  {
    title: "Networking and Alumni Activities",
    description:
      "Participate in available learning and networking activities to stay connected with other learners and remain aware of developments in the digital marketing field.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit course materials for the period and duration specified in your selected program. Review important concepts and refresh your understanding when needed.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d99b36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d99b36] text-sm font-bold text-[#d99b36] transition-colors duration-300 group-hover:bg-[#d99b36] group-hover:text-white">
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

const DigitalMarketingCourseMaharashtra = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2ad50] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b36]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-5 h-[3px] w-16 bg-[#d99b36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing course in Maharashtra
              </strong>
              . At Eduratnam, we understand the dynamic digital landscape and
              focus on helping learners develop the knowledge and practical
              skills needed to explore this growing field.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our course introduces you to essential digital marketing
              strategies, tools, and platforms. Learn from structured lessons
              and practical activities designed to connect concepts with
              real-world marketing applications.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, student, working professional, or
              business owner, Eduratnam provides learning opportunities to
              help you take the next step in your digital journey.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-32 w-32 border-r-[5px] border-t-[5px] border-[#d99b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[350px] w-full object-cover shadow-xl md:h-[420px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore the Essential Areas of Digital Marketing"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing course in Maharashtra introduces learners
            to important marketing channels and techniques. Build an
            understanding of how businesses attract audiences, promote
            products and services, and measure online marketing performance.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Take the first step towards developing your digital marketing
              skills. Join Eduratnam and explore the knowledge, practical
              learning, and guidance that can help you move towards your
              professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Your Partner for a Digital Marketing Journey"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on creating a learning experience that
            combines relevant knowledge, practical exposure, and career
            guidance. Explore the reasons learners can consider Eduratnam for
            their digital marketing education.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {whyChooseItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Turn Your Aspirations into Achievements
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam as a learning partner and begin developing the
              skills required to understand the changing world of digital
              marketing. Explore the available course options and take a
              confident step towards your learning goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Digital Marketing Excellence Through Practical Learning"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            learning. We focus on combining digital marketing concepts with
            practical activities, industry insights, and individual learning
            guidance to help students understand the competitive digital
            environment.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {approachItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Beyond Traditional Education
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning methodology encourages curiosity, practical
              understanding, and continuous improvement. Begin your digital
              marketing journey with Eduratnam and explore the possibilities
              of the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Continue Growing Your Digital Marketing Career"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Completing a Digital Marketing course in Maharashtra can be an
            important step in your professional development. Eduratnam aims
            to support learners with guidance and learning opportunities
            beyond the classroom, according to the selected program.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {afterCourseItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Marketing Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing is a continuously evolving field. Keep
              developing your knowledge, explore new tools, and strengthen
              your practical skills. Eduratnam encourages continuous learning
              as you work towards your career and business goals.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2ad50]">
            Start Your Digital Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Begin Your Digital Marketing Career with Eduratnam
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d99b36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore our Digital Marketing course in Maharashtra and take the
            next step towards building your digital skills. Learn important
            marketing concepts, gain practical understanding, and prepare
            yourself for opportunities in the digital landscape.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseMaharashtra;
