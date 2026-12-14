
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, key terminology, major channels, and strategies used to promote businesses in the online world.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and strategies to improve website visibility in search engine results.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and paid social media advertising strategies.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand how to plan email campaigns, create engaging messages, organize subscriber lists, and measure campaign performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop skills in content planning, writing, storytelling, and distributing useful content to attract and engage the right audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the basics of paid advertising, Google Ads, campaign planning, keyword targeting, bidding strategies, and performance optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, performance metrics, audience behavior, and how data can support better marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-friendly marketing strategies, responsive content, mobile audience engagement, and ways to reach customers through mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your learning through practical assignments and project-based activities that help you understand digital marketing in real-world situations.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in online learning sessions, discussions, practical demonstrations, and question-and-answer activities to strengthen your understanding.",
  },
];

const differentiators = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum that combines fundamental concepts with practical applications. Course topics are designed around important digital marketing practices and evolving industry trends.",
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Understand digital marketing concepts through instructor-led learning, practical explanations, and insights that connect classroom knowledge with professional applications.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Develop your understanding through assignments and project-based activities that simulate common digital marketing tasks and help you build practical experience.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Take part in online sessions, discussions, and learning activities that encourage collaboration, knowledge sharing, and active participation.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and support to understand challenging topics, work through assignments, and improve your knowledge throughout the course.",
  },
  {
    title: "Career and Placement Assistance",
    description:
      "Explore career guidance and placement assistance, subject to availability, to understand relevant opportunities and prepare for digital marketing roles.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online from your preferred location and manage your study schedule according to available class timings and course arrangements.",
  },
  {
    title: "Continuous Learning Community",
    description:
      "Stay connected with fellow learners and explore available learning resources, discussions, and networking opportunities to support your ongoing development.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ item, index }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff3df] text-sm font-bold text-[#c48722] transition-all duration-300 group-hover:bg-[#d99b35] group-hover:text-white">
      {String(index + 1).padStart(2, "0")}
    </div>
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

const DigitalMarketingCourseOnlineChhattisgarh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4d] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online In Chhattisgarh
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d99b35]" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              LEARN • PRACTICE • GROW
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[40px]">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To succeed in today's competitive
              environment, learners need relevant knowledge and practical
              skills. Our digital marketing course online in Chhattisgarh
              is designed to help aspiring marketers, students, and
              entrepreneurs understand the opportunities of digital marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through structured lessons, practical activities, and
              interactive online learning, we aim to help learners build
              a strong foundation and develop useful digital marketing skills.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-[#d99b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Course"
              className="relative z-10 h-[320px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                EDURATNAM
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Learn Today, Grow Tomorrow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="ABOUT EDURATNAM"
            title="Building Digital Skills Through Quality Online Education"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic field of digital marketing.
            Our learning approach blends theoretical knowledge with
            practical applications so students can understand important
            concepts and explore how they work in real-world situations.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Expert Faculty",
                description:
                  "Learn important digital marketing concepts through expert-led instruction, practical explanations, and industry-oriented insights.",
              },
              {
                title: "Comprehensive Curriculum",
                description:
                  "Explore SEO, social media marketing, content marketing, email marketing, paid advertising, analytics, and other essential topics.",
              },
              {
                title: "Interactive Learning",
                description:
                  "Participate in online sessions, discussions, practical assignments, and collaborative learning activities.",
              },
              {
                title: "Industry-Relevant Projects",
                description:
                  "Apply your knowledge through practical projects and assignments based on common digital marketing scenarios.",
              },
              {
                title: "Placement Assistance",
                description:
                  "Access career guidance and placement support, subject to availability, to help you explore relevant professional opportunities.",
              },
              {
                title: "Flexibility and Convenience",
                description:
                  "Learn online from your preferred location and organize your learning around available class schedules and course arrangements.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#d99b35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Start Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Develop your knowledge, explore practical digital marketing
              concepts, and prepare yourself for the changing online
              landscape. Join a learning community focused on knowledge,
              innovation, and professional development.
            </p>
            <p className="mt-4 font-bold text-[#e5ad4d]">
              Your Success in Digital Marketing Starts Here!
            </p>
          </div>
        </div>
      </section>

      {/* COURSE OVERVIEW */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="COURSE OVERVIEW"
            title="Our Digital Marketing Course Online in Chhattisgarh: Unlock Your Full Potential"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to explore the world of digital marketing and
            develop skills for your professional journey? Our online
            digital marketing course covers essential modules that help
            you understand different marketing channels, tools, and
            practical strategies.
          </p>

          <h3 className="mb-5 text-xl font-bold text-[#173957]">
            What You Will Learn
          </h3>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Course Completion and Certification
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learners who successfully complete the course requirements
              can receive an Eduratnam course-completion certificate.
              The course is designed to help you build knowledge,
              strengthen practical understanding, and prepare for
              further learning in digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="WHY CHOOSE EDURATNAM"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Chhattisgarh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our focus goes beyond traditional lessons.
            We aim to create a learning experience that combines
            practical knowledge, interactive education, and career
            development support to help learners move forward in
            the digital marketing field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience the Eduratnam Difference
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose a learning journey that encourages curiosity,
              practical application, and continuous improvement.
              Explore digital marketing with Eduratnam and take
              meaningful steps toward your learning and career goals.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4d]">
            BEGIN YOUR LEARNING JOURNEY
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Shape Your Future with Digital Marketing
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward developing digital marketing
            knowledge and practical skills. Join Eduratnam's online
            digital marketing course in Chhattisgarh and start building
            a strong foundation for your future.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingCourseOnlineChhattisgarh;
