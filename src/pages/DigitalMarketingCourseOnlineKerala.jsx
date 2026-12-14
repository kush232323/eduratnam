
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

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, major channels, and strategies used to promote products and services online.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and techniques that help improve website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Understand how to build brand awareness, create engaging content, manage online communities, and plan social media campaigns across popular platforms.",
  },
  {
    title: "Email Marketing",
    description:
      "Explore email campaign planning, audience segmentation, content creation, subscriber engagement, and methods for measuring email marketing performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop content strategies and learn how to create useful blogs, articles, website content, and social media material to attract and engage audiences.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn paid advertising fundamentals, campaign setup, audience targeting, keyword selection, bidding concepts, and performance optimization for advertising platforms.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, track important performance indicators, interpret reports, and use data to make informed marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly content, mobile audience behavior, and digital marketing strategies designed to reach users through smartphones and other mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your knowledge through practical assignments and project-based activities that help you understand digital marketing concepts in real-world business situations.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in available live sessions, discussions, and question-and-answer activities to interact with instructors and fellow learners.",
  },
];

const reasons = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum covering important digital marketing concepts, practical activities, tools, and strategies that reflect changing industry requirements.",
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Gain insights from experienced instructors who share their knowledge, practical examples, and professional perspectives during online learning sessions.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Strengthen your understanding through assignments and practical projects that simulate digital marketing challenges and help you demonstrate your skills.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage in online sessions, discussions, collaborative activities, and question-and-answer sessions that encourage active participation.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and support to understand difficult concepts, work through assignments, and improve your digital marketing knowledge.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Receive career guidance, resume preparation support, interview preparation, and assistance in exploring relevant job and internship opportunities.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn through online classes and available course materials, with scheduling options designed to help you balance learning with personal and professional commitments.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Explore available learning resources and networking opportunities while staying connected with fellow learners and alumni.",
  },
];

const DigitalMarketingCourseOnlineKerala = () => {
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
            Digital Marketing Course Online in Kerala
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
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need to develop relevant digital skills and knowledge.
              As a destination for{" "}
              <strong className="text-[#173957]">
                digital marketing course online in Kerala
              </strong>
              , we aim to provide comprehensive and practical learning for
              aspiring marketers and entrepreneurs.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our curriculum combines theoretical concepts with practical
              applications to help learners understand digital marketing
              strategies and how they work in real-world situations.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert guidance, interactive online sessions, and
              practical assignments, Eduratnam aims to help you build a
              foundation for your digital marketing journey.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Course"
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

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="About Eduratnam"
            title="Nurturing Talent and Driving Digital Marketing Success"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about helping individuals develop
            knowledge and practical skills in the dynamic field of digital
            marketing. Our online learning approach focuses on combining
            essential concepts with activities that encourage practical
            understanding.
          </p>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                To support learners in developing relevant digital marketing
                skills and understanding the opportunities offered by the
                growing digital economy.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Approach
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We combine structured lessons, instructor guidance, online
                interaction, and practical assignments to create a supportive
                digital marketing learning experience.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Kerala: Unlock Your Full Potential"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course online in Kerala covers a broad range
            of modules designed to help you understand the key areas of online
            marketing. Explore the topics and practical activities included
            in the learning journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Course Completion and Learning Recognition
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learners who successfully complete the course requirements may
              receive a course-completion certificate from Eduratnam, according
              to the applicable course terms. Build your knowledge and
              demonstrate the skills developed throughout your learning journey.
            </p>
          </div>

        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Eduratnam"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Kerala?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on providing a learning experience that
            combines practical knowledge, interactive online education, and
            career development guidance. Here are some features of our
            approach.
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

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience the Eduratnam Difference
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose a learning journey that goes beyond textbooks and
              conventional lectures. Develop your digital marketing
              understanding through structured online lessons, practical
              activities, and continued learning support.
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
            Start Learning Today
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with Digital Marketing Skills!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Join Eduratnam's online digital marketing course in Kerala and
            explore the knowledge, practical activities, and learning support
            that can help you move towards your professional goals.
            Your digital marketing journey starts here!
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

export default DigitalMarketingCourseOnlineKerala;
