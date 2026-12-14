
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69a32]" />
  </div>
);

const ContentItem = ({ number, title, children }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a32]">
      {number}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{children}</p>
    </div>
  </div>
);

const DigitalMarketingCourseOnlineKarnataka = () => {
  const courseModules = [
    {
      title: "Introduction to Digital Marketing",
      text: "Understand the fundamentals of digital marketing, its evolution, important terminology, and the strategies businesses use to build their online presence and reach their target audiences.",
    },
    {
      title: "Search Engine Optimization (SEO)",
      text: "Learn keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, and other optimization techniques that help improve website visibility and attract organic traffic.",
    },
    {
      title: "Social Media Marketing (SMM)",
      text: "Explore how to use social media platforms to build brand awareness, connect with audiences, create engaging content, manage communities, and understand social media advertising.",
    },
    {
      title: "Email Marketing",
      text: "Understand how to create email campaigns, organize subscriber lists, write engaging messages, improve campaign performance, and build meaningful customer relationships.",
    },
    {
      title: "Content Marketing",
      text: "Learn content planning, creation, and distribution strategies. Explore how blogs, articles, visuals, and other content formats can attract and engage a target audience.",
    },
    {
      title: "Pay-Per-Click (PPC) Advertising",
      text: "Understand paid advertising fundamentals, campaign structure, keyword targeting, bidding concepts, and ad optimization across platforms such as Google Ads and social media.",
    },
    {
      title: "Analytics and Data Insights",
      text: "Learn how analytics tools help measure website traffic, audience behavior, campaign performance, and marketing outcomes so that you can make informed decisions.",
    },
    {
      title: "Mobile Marketing",
      text: "Explore mobile-friendly marketing strategies, responsive content, mobile audience engagement, and ways businesses can connect with users through mobile devices.",
    },
    {
      title: "Practical Assignments and Projects",
      text: "Apply your knowledge through practical assignments and project-based activities that help you understand how digital marketing strategies work in real-world situations.",
    },
    {
      title: "Interactive Learning Experience",
      text: "Participate in available live sessions, discussions, and question-and-answer activities to interact with instructors and fellow learners.",
    },
    {
      title: "Course Completion Certification",
      text: "Receive a course completion certificate after successfully meeting the applicable program requirements. It can help demonstrate the knowledge and skills developed during your course.",
    },
  ];

  const differentiators = [
    {
      title: "Industry-Relevant Curriculum",
      text: "Our curriculum combines theoretical concepts with practical learning. Course topics are designed around important digital marketing practices, tools, technologies, and changing industry requirements.",
    },
    {
      title: "Expert Faculty with Real-World Experience",
      text: "Learn from instructors who bring practical knowledge and professional insights into the virtual classroom. Their guidance helps connect digital marketing concepts with real business applications.",
    },
    {
      title: "Practical Application through Real Projects",
      text: "Develop your understanding through hands-on assignments and projects based on real-world marketing scenarios. These activities can also help you demonstrate your learning and build practical experience.",
    },
    {
      title: "Interactive Learning Environment",
      text: "Take part in available live sessions, group discussions, and Q&A activities. Interact with instructors and other learners in a collaborative learning environment.",
    },
    {
      title: "Personalized Attention and Support",
      text: "Get learning support and guidance to help you understand difficult concepts, resolve questions, and improve your performance during assignments and projects.",
    },
    {
      title: "Industry Connections and Placement Assistance",
      text: "Explore career guidance and placement assistance to help you prepare for relevant opportunities. Support and introductions depend on available opportunities and program terms.",
    },
    {
      title: "Flexibility and Convenience",
      text: "Learn online from your preferred location and manage your learning around your daily commitments. Available schedules and course access depend on the enrolled program.",
    },
    {
      title: "Continuous Learning and Alumni Community",
      text: "Continue developing your knowledge through available learning resources and networking opportunities. Stay connected with fellow learners and explore further learning options.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a43b]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online In Karnataka
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69a32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need to develop relevant skills and knowledge. As a
              destination for digital marketing course online in Karnataka,
              we aim to provide comprehensive and industry-relevant learning
              for aspiring marketers, students, professionals, and
              entrepreneurs.
            </p>

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we are passionate about nurturing talent and
              supporting success in digital marketing. Our learning approach
              combines theoretical concepts with practical applications,
              helping learners understand important strategies and how they
              can be used in real-world situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d69a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course Online"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Learning Experience"
            title="Digital Marketing Course Online In Karnataka at Eduratnam"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course online in Karnataka is designed to
            help learners develop the knowledge and practical understanding
            needed to navigate the evolving digital landscape. Explore
            different areas of online marketing and build a foundation for
            your professional journey.
          </p>

          <h3 className="mb-5 text-xl font-bold text-[#173957]">
            Course Overview
          </h3>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Your Digital Marketing Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From SEO and social media marketing to paid advertising and
              analytics, explore important digital marketing disciplines
              through structured learning and practical activities. Begin
              developing skills that can support your future career and
              business goals.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Karnataka?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our digital marketing course focuses on more than
            theoretical learning. We aim to create a learning experience
            built around practical knowledge, instructor guidance, flexible
            learning, and career development support.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Choose Eduratnam for Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your understanding of digital marketing through
              structured lessons, practical activities, and learning
              support. Join Eduratnam and take a step towards building
              knowledge for the changing world of online marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a43b]">
            Start Learning Today
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Your Success in Digital Marketing Starts Here!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Embark on your digital marketing journey with Eduratnam. Learn
            important digital marketing concepts, explore practical
            applications, and develop skills that can help you move towards
            your career or business goals. Join a learning community where
            excellence meets innovation.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-[#d69a32] bg-[#d69a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-transparent hover:text-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineKarnataka;
