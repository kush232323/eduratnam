
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, marketing channels, and the strategies businesses use to build an online presence."
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical fundamentals, and optimization techniques that help improve website visibility in search engines."
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and social media advertising strategies."
  },
  {
    title: "Email Marketing",
    description:
      "Understand email campaign planning, audience segmentation, engaging email content, subscriber management, and campaign performance measurement."
  },
  {
    title: "Content Marketing",
    description:
      "Develop content strategies, learn content creation techniques, and understand how blogs, articles, videos, and other formats support digital marketing goals."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising concepts, campaign setup, keyword targeting, audience selection, bidding strategies, and ad performance optimization."
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to understand website and campaign data, track important performance indicators, and use analytics insights to improve marketing decisions."
  },
  {
    title: "Mobile Marketing",
    description:
      "Understand mobile-friendly content, mobile audience behavior, responsive experiences, and strategies for reaching audiences through mobile devices."
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your knowledge through practical exercises, assignments, and projects that simulate common digital marketing activities and business scenarios."
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in online learning activities, discussions, instructor interactions, and Q&A sessions according to the course schedule."
  }
];

const differentiators = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study a combination of essential concepts and practical activities across SEO, social media, content marketing, email marketing, and paid advertising."
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Learn from experienced instructors who share useful insights, examples, and practical knowledge from the digital marketing field."
  },
  {
    title: "Practical Application Through Projects",
    description:
      "Work on practical assignments and marketing projects that help you understand how digital marketing concepts are applied in real-world situations."
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage in online learning sessions, discussions, and collaborative activities that encourage participation and knowledge sharing."
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and assistance with course concepts and project-related questions to help you progress confidently."
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Receive career guidance, resume support, interview preparation, and information about relevant opportunities where available."
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online with flexible study options and access available course materials according to the applicable course schedule and access policy."
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Explore additional learning resources and connect with fellow learners through alumni and networking activities where available."
  }
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69a36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ item, index }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-xl font-bold text-[#d69a36]">
      {String(index + 1).padStart(2, "0")}
    </span>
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

const DigitalMarketingCourseOnlineAssam = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e5ae4d] sm:text-sm">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Assam
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-[#d69a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d69a36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At <strong>Eduratnam</strong>, we understand that the digital
              landscape is constantly evolving. To thrive in today's
              competitive market, individuals need relevant skills and
              knowledge. Our
              <strong> digital marketing course online in Assam</strong>
              is designed to help aspiring marketers, students, and
              entrepreneurs understand the modern digital environment.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              We combine structured learning, practical applications,
              interactive online sessions, and career-focused guidance to
              support learners in developing their digital marketing
              capabilities.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-2 border-[#d69a36]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course Online"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e5ae4d]">
                Learn • Practice • Succeed
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Building Digital Marketing Skills Through Practical Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic world of digital marketing.
            Our curriculum brings together important marketing concepts and
            practical applications to help learners understand how digital
            strategies work in real-world scenarios.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Expert Faculty
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Learn from experienced instructors who bring practical
                knowledge, industry insights, and useful examples into the
                online learning environment.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Comprehensive Curriculum
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Explore SEO, social media marketing, content marketing,
                email marketing, PPC advertising, analytics, and other
                important digital marketing subjects.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Interactive Learning
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Participate in online sessions, practical assignments, and
                collaborative activities designed to make learning more
                engaging.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Flexible Learning
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Study online and manage your learning around personal and
                professional commitments, subject to the course schedule
                and access terms.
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
            title="Our Digital Marketing Course Online in Assam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to explore the world of digital marketing? Our
            course covers a wide range of modules designed to introduce you
            to the essential knowledge and practical skills required to
            understand online marketing strategies.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Unlock Your Full Potential
            </h3>

            <p className="mb-5 max-w-3xl text-[15px] leading-[1.95] text-gray-200">
              Embark on your digital marketing learning journey with
              Eduratnam. Develop your understanding of modern marketing
              channels, practice essential techniques, and work towards
              your professional goals.
            </p>

            <a
              href="/contact"
              className="inline-block bg-[#d69a36] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="What Sets Apart Our Digital Marketing Course Online in Assam?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on more than just course content. Our
            learning experience is built around practical understanding,
            expert guidance, interactive education, and helping learners
            develop skills relevant to the digital marketing environment.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Beyond Textbooks and Lectures
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for a learning experience that connects
              digital marketing concepts with practical activities. Build
              your knowledge, explore new strategies, and take meaningful
              steps towards your career aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ae4d]">
            Your Digital Journey Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Where Excellence Meets Innovation!
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d69a36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Join Eduratnam's Digital Marketing Course Online in Assam and
            begin developing the knowledge and skills needed to understand
            the digital world. Learn online, explore practical marketing
            activities, and take the next step towards your future goals.
          </p>

          <a
            href="/contact"
            className="inline-block bg-[#d69a36] px-9 py-4 text-sm font-bold uppercase tracking-[2px] text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineAssam;
