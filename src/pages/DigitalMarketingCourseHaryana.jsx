
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    text: "Learn how search engines work, optimize websites, improve keyword rankings, and drive organic traffic through effective SEO strategies.",
  },
  {
    title: "Social Media Marketing",
    text: "Understand how to use social media platforms to create engaging campaigns, connect with audiences, and build a strong online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Learn the fundamentals of paid advertising, campaign planning, audience targeting, budget management, and performance optimization.",
  },
  {
    title: "Content Marketing",
    text: "Develop compelling content strategies that attract your target audience, communicate brand value, and increase brand awareness.",
  },
  {
    title: "Analytics and Reporting",
    text: "Understand digital marketing analytics, measure campaign performance, interpret data, and make informed marketing decisions.",
  },
];

const whyChoose = [
  {
    title: "Industry Expertise",
    text: "Learn from experienced professionals and gain insights into real-world digital marketing practices, industry trends, and effective strategies.",
  },
  {
    title: "Practical Learning Environment",
    text: "Build practical knowledge through exercises, assignments, and activities that help you understand how digital marketing works in real situations.",
  },
  {
    title: "Tailored Curriculum",
    text: "Explore an updated curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Modern Learning Facilities",
    text: "Access a learning environment and relevant digital tools that support experimentation, practical learning, and skill development.",
  },
  {
    title: "Placement Assistance",
    text: "Get career guidance, resume-building support, interview preparation, and assistance in exploring relevant internship and job opportunities.",
  },
  {
    title: "Flexible Learning Options",
    text: "Choose suitable learning options, including online classes and weekend batches, subject to availability.",
  },
  {
    title: "Comprehensive Skill Development",
    text: "Develop a balanced understanding of SEO, PPC, social media, content marketing, and analytics for different digital marketing roles.",
  },
  {
    title: "Networking Opportunities",
    text: "Connect with fellow learners and participate in learning activities, workshops, and networking opportunities where available.",
  },
  {
    title: "Career-Focused Learning",
    text: "Build knowledge and practical capabilities that can help you prepare for opportunities across the growing digital marketing industry.",
  },
];

const learningApproach = [
  {
    title: "Holistic Learning Experience",
    text: "Combine theoretical concepts with practical exercises and learning activities to understand the different aspects of digital marketing.",
  },
  {
    title: "Practical Application",
    text: "Strengthen your understanding through hands-on exercises, case studies, assignments, and practical marketing activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Learn essential digital marketing concepts and strategies covering SEO, social media, paid advertising, content, and analytics.",
  },
  {
    title: "Expert-Led Instruction",
    text: "Gain insights from experienced instructors who help explain marketing concepts, practical applications, and industry practices.",
  },
  {
    title: "Personalized Guidance",
    text: "Receive learning guidance and support to understand challenging topics, improve your skills, and progress through the course.",
  },
  {
    title: "Project-Based Learning",
    text: "Explore practical projects that simulate marketing challenges and help you develop work samples for your professional portfolio.",
  },
  {
    title: "Interactive Classrooms",
    text: "Participate in discussions, collaborative activities, and interactive learning sessions with instructors and fellow learners.",
  },
  {
    title: "Career Development Support",
    text: "Prepare for career opportunities with guidance on resume building, interview preparation, and exploring relevant job opportunities.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    text: "Receive a course-completion certificate after successfully meeting the applicable course requirements. It can help document your learning and acquired skills.",
  },
  {
    title: "Learning Resources",
    text: "Access available learning resources such as study materials, reference guides, and other educational content, subject to course terms.",
  },
  {
    title: "Alumni Connections",
    text: "Stay connected with fellow learners and alumni to exchange ideas, share experiences, and explore professional networking opportunities.",
  },
  {
    title: "Continued Learning Opportunities",
    text: "Continue developing your knowledge through available workshops, refresher sessions, and advanced learning opportunities.",
  },
  {
    title: "Career Counseling",
    text: "Get guidance on career paths, digital marketing specializations, professional development, and opportunities in the digital industry.",
  },
  {
    title: "Job Placement Assistance",
    text: "Receive support with resume preparation, interview guidance, and exploring relevant job opportunities. Placement is not guaranteed.",
  },
  {
    title: "Entrepreneurial Guidance",
    text: "Explore the fundamentals of starting a digital marketing business, developing service offerings, finding clients, and building a professional presence.",
  },
  {
    title: "Alumni Events and Networking",
    text: "Participate in available alumni interactions, networking sessions, and learning events to maintain professional connections.",
  },
  {
    title: "Course Material Access",
    text: "Revisit available course materials according to the access period and terms applicable to your enrolled course.",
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

export default function DigitalMarketingCourseHaryana() {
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
            Digital Marketing Course in Haryana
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
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive
              Digital Marketing course in Haryana. At Eduratnam, we understand
              the dynamic landscape of the digital world and are committed to
              empowering you with the knowledge and skills needed to excel in
              digital marketing.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Our learning approach combines expert guidance, practical
              activities, an industry-relevant curriculum, and flexible
              learning options to help you build a strong foundation in
              digital marketing.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN • PRACTICE • GROW
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / COURSE FEATURES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Our Course"
            title="Build Your Digital Marketing Skills with Eduratnam"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our Digital Marketing course in Haryana is designed to introduce
            learners to essential marketing concepts, practical techniques,
            and digital tools. Explore the skills needed to understand online
            audiences, promote businesses, and evaluate marketing performance.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Expert-Led Courses"
              text="Learn from experienced instructors and understand current digital marketing practices, tools, trends, and strategies."
            />
            <InfoCard
              title="Practical Learning"
              text="Strengthen your knowledge with hands-on exercises and practical activities that connect concepts with real-world applications."
            />
            <InfoCard
              title="Customized Curriculum"
              text="Explore a broad range of topics, including SEO, SEM, social media marketing, content marketing, and analytics."
            />
            <InfoCard
              title="Modern Learning Environment"
              text="Develop your skills in a learning environment supported by relevant digital tools and technologies."
            />
            <InfoCard
              title="Placement Assistance"
              text="Get career guidance and support in exploring internship and job opportunities after completing the course."
            />
            <InfoCard
              title="Flexible Learning Options"
              text="Explore online learning and weekend batch options, subject to availability, to suit your learning schedule."
            />
          </div>
        </div>
      </section>

      {/* COURSE HIGHLIGHTS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="What You Will Learn"
            title="Digital Marketing Course Highlights"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Develop a foundation in the major areas of digital marketing.
            Understand how different channels work together to increase online
            visibility, reach potential customers, and support business goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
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
              Turn Your Interest into Digital Marketing Skills
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Enroll in our Digital Marketing course in Haryana and begin
              developing the knowledge and practical skills needed to explore
              opportunities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we aim to provide a supportive and practical
            learning experience for individuals interested in building a
            future in digital marketing. Here are some reasons to explore our
            course.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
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
              Start Building Your Digital Future
            </h3>
            <p className="text-[15px] leading-[1.9] text-white/80">
              Learn essential digital marketing skills, gain practical
              understanding, and prepare to explore different career paths in
              the online marketing industry.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Excellence in Haryana"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            education. We focus on practical understanding, industry insights,
            guided learning, and the confidence to navigate the competitive
            digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border border-gray-200 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Beyond Traditional Education
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our learning methodology encourages you to understand concepts,
              apply your knowledge, work on practical activities, and
              continuously improve your digital marketing capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="After-Course Benefits: Elevate Your Digital Marketing Career"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Completing the Digital Marketing course in Haryana can be the
            beginning of your professional development journey. Explore the
            learning resources and career support available through Eduratnam,
            subject to applicable course terms and availability.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Keep improving your knowledge, build your professional
              portfolio, connect with other learners, and explore new
              opportunities in the evolving digital marketing industry.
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
            Your Digital Future Starts Here
          </p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Enroll in the Digital Marketing Course in Haryana
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b32]" />
          <p className="mb-9 text-[15px] leading-[2] text-white/75">
            Take the first step towards developing valuable digital marketing
            skills. Join Eduratnam, learn from practical experiences, and
            prepare yourself to explore opportunities in the digital realm.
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
