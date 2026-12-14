
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Understand how search engines work, learn keyword research, on-page and off-page SEO, technical SEO fundamentals, and strategies for improving website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing",
    description:
      "Learn to use social media platforms to create engaging content, connect with audiences, build brand awareness, and plan effective social media campaigns.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, campaign planning, audience targeting, keyword selection, budget management, and performance optimization.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop content strategies that connect with your target audience. Learn content planning, writing, storytelling, blogging, and content distribution.",
  },
  {
    title: "Analytics and Reporting",
    description:
      "Understand website and campaign performance through analytics. Learn to interpret important metrics, evaluate results, and make data-informed marketing decisions.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    description:
      "Learn digital marketing concepts through guidance from experienced faculty. Understand professional practices, useful strategies, and changing industry trends.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop practical knowledge through guided exercises, case studies, campaign activities, and project-based learning that connect concepts with real-world applications.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other essential areas of digital marketing.",
  },
  {
    title: "Learning Resources and Tools",
    description:
      "Get familiar with relevant digital marketing tools, platforms, and technologies through demonstrations and practical learning activities.",
  },
  {
    title: "Placement Assistance",
    description:
      "Prepare for professional opportunities with career guidance, resume-building support, interview preparation, and placement assistance where opportunities are available.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore suitable learning formats, including online classes and weekend batches, subject to course availability and scheduling.",
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Build a broad skill set across SEO, social media marketing, PPC advertising, content marketing, analytics, and digital campaign management.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and faculty through learning activities and community interactions that can help you exchange ideas and knowledge.",
  },
  {
    title: "Career-Focused Learning",
    description:
      "Develop practical understanding and professional confidence to explore opportunities in digital marketing, freelancing, entrepreneurship, and related fields.",
  },
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Experience a learning approach that combines theoretical concepts with practical exercises. Understand different aspects of digital marketing through structured lessons and real-world examples.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through hands-on exercises, case studies, and project activities. Apply digital marketing concepts in practical situations and improve your problem-solving skills.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore essential digital marketing topics and practices, from SEO and social media marketing to content strategy and analytics, with attention to changing industry requirements.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who provide guidance, practical insights, and explanations of digital marketing concepts and professional workflows.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Get learning support based on your knowledge level, interests, and goals. Work towards understanding challenging concepts and progressing through the course confidently.",
  },
  {
    title: "Project-Based Learning",
    description:
      "Participate in project-based activities that simulate digital marketing tasks. Build practical experience and develop work samples that can help demonstrate your learning.",
  },
  {
    title: "Interactive Classrooms",
    description:
      "Participate in discussions, collaborative activities, and interactive learning sessions that encourage knowledge sharing and better understanding.",
  },
  {
    title: "Career Development Support",
    description:
      "Prepare for your next career step through guidance on resume preparation, interview skills, professional development, and placement assistance where available.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the applicable course requirements and assessments. It can help document your learning and completed training.",
  },
  {
    title: "Learning Resources",
    description:
      "Explore available learning resources such as reference materials, useful guides, and webinars, subject to the course plan and resource availability.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and available community activities to exchange ideas, share experiences, and learn from others.",
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Keep developing your knowledge by exploring additional learning materials, workshops, and advanced topics that may be available through Eduratnam.",
  },
  {
    title: "Career Counselling",
    description:
      "Get guidance on possible digital marketing career paths, specialization areas, skill development, and professional growth.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Access career support such as resume-building guidance, interview preparation, and information about relevant opportunities where available. Job placement is not guaranteed.",
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Explore the fundamentals of starting a digital marketing service or online business, including service planning, audience understanding, and digital promotion strategies.",
  },
  {
    title: "Networking and Community Interaction",
    description:
      "Participate in available networking activities and learning interactions to connect with people interested in digital marketing and professional development.",
  },
  {
    title: "Course Material Access",
    description:
      "Revisit course materials according to the access period and terms applicable to your selected course. Continued access is subject to the course policy.",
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

export default function DigitalMarketingCourseArunachalPradesh() {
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
            Digital Marketing Course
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
              Your Gateway to Digital Success!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d49a35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing course in Arunachal Pradesh
              </strong>
              . At Eduratnam, we understand the dynamic landscape of the
              digital world and aim to empower learners with the knowledge
              and practical skills needed to explore opportunities in digital
              marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, student, entrepreneur, or working
              professional, our learning approach focuses on practical
              understanding, expert guidance, and essential digital marketing
              strategies to support your growth.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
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

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore the Key Modules of Our Digital Marketing Course"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing course in Arunachal Pradesh covers
            important areas of online marketing. Develop an understanding of
            the platforms, techniques, and strategies used to promote brands,
            reach audiences, and evaluate digital campaign performance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Begin Your Digital Journey!
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Take the first step towards developing valuable digital
              marketing skills. Join Eduratnam, explore practical learning
              opportunities, and work towards building a rewarding future
              in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us?"
            title="Why Choose Eduratnam for Your Digital Marketing Journey?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on creating a learning experience that
            combines industry knowledge, practical activities, flexible
            learning, and career development support. Here are some reasons
            to explore our digital marketing program.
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
              Turn Your Aspirations into Achievements!
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam as your learning partner and start developing
              skills that can help you navigate the ever-evolving world of
              digital marketing. Build your knowledge, improve your
              capabilities, and take meaningful steps towards your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Excellence in Arunachal Pradesh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in a learning approach that goes
            beyond traditional classroom education. Our methodology focuses
            on practical skills, industry insights, personalized guidance,
            and the confidence needed to understand the competitive digital
            landscape.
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

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Elevate Your Digital Marketing Journey with Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing a digital marketing course is an important step in
            your learning journey. Eduratnam encourages continuous
            development by helping learners explore career guidance,
            additional learning resources, and opportunities to strengthen
            their professional skills.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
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
              Your Growth Doesn't Stop at Course Completion
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue exploring new strategies, improving your practical
              abilities, and learning about emerging digital platforms.
              With the right mindset and consistent practice, you can keep
              building your capabilities and move towards your professional
              goals.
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
            Join Eduratnam's Digital Marketing course in Arunachal Pradesh
            and take the first step towards a future filled with learning
            and new possibilities. Develop practical skills, understand
            industry trends, and work towards your digital career goals.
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
