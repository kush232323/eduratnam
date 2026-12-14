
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

const DigitalMarketingTrainingKarnataka = () => {
  const reasons = [
    {
      title: "Expert Faculty",
      text: "Learn from instructors with practical digital marketing knowledge and industry experience. Their guidance, insights, and real-world perspectives help you understand marketing concepts and their applications.",
    },
    {
      title: "Comprehensive Curriculum",
      text: "Explore important digital marketing disciplines, including Search Engine Optimization (SEO), Social Media Marketing (SMM), Pay-Per-Click (PPC) advertising, Email Marketing, Content Marketing, and Analytics.",
    },
    {
      title: "Personalized Learning Experience",
      text: "Every learner has different goals and learning requirements. Our learning approach supports different skill levels and helps you develop knowledge at a suitable pace.",
    },
    {
      title: "Learning Facilities and Resources",
      text: "Explore the learning environment and resources available through your selected program. Online learning tools and practical activities help support an engaging educational experience.",
    },
    {
      title: "Placement Assistance",
      text: "Get career guidance and placement assistance to help you explore relevant job opportunities, prepare for interviews, and understand professional expectations. Assistance depends on available opportunities and program terms.",
    },
  ];

  const courses = [
    {
      title: "Digital Marketing Fundamentals",
      text: "Start your digital marketing journey by understanding the core principles of online marketing. Explore SEO, social media marketing, email marketing, content creation, and the different channels businesses use to reach their audiences.",
    },
    {
      title: "Search Engine Optimization (SEO) Mastery",
      text: "Understand search engine optimization through keyword research, on-page SEO, off-page SEO, website optimization, and relevant SEO tools. Learn how optimization techniques can improve website visibility and organic traffic.",
    },
    {
      title: "Social Media Marketing (SMM) Strategies",
      text: "Explore social media marketing across platforms such as Facebook, Instagram, and LinkedIn. Learn content planning, audience engagement, campaign development, and social media advertising fundamentals.",
    },
    {
      title: "Pay-Per-Click (PPC) Advertising Excellence",
      text: "Understand paid advertising through platforms such as Google Ads. Explore keyword selection, campaign structure, ad copywriting, bidding concepts, and performance optimization.",
    },
    {
      title: "Email Marketing Strategies",
      text: "Learn email marketing fundamentals, including subscriber list building, audience segmentation, personalized messaging, campaign creation, and performance analytics.",
    },
    {
      title: "Content Marketing for Impact",
      text: "Develop an understanding of content strategy, blog writing, visual content, infographics, and video marketing. Explore how valuable content can attract audiences and strengthen brand communication.",
    },
    {
      title: "Analytics and Data-Driven Decision Making",
      text: "Understand web analytics, data interpretation, reporting, user behavior, and campaign measurement. Learn how marketing data can support informed decisions and continuous improvement.",
    },
  ];

  const approach = [
    {
      title: "Tailored Curriculum for Karnataka's Market",
      text: "Understand digital marketing concepts in the context of Karnataka's business environment. Explore learning topics relevant to local businesses, startups, and different industry requirements while developing a broader market perspective.",
    },
    {
      title: "Interactive Learning Experience",
      text: "Participate in available interactive sessions, group discussions, and practical activities. Collaborative learning helps you understand concepts and explore how they can be applied in real-world situations.",
    },
    {
      title: "Industry-Relevant Case Studies",
      text: "Study practical business scenarios and marketing examples to understand common digital marketing challenges. Learn to analyze situations and think about suitable marketing strategies.",
    },
    {
      title: "Local Expertise, Global Perspectives",
      text: "Develop an understanding of local market requirements along with broader digital marketing practices. Instructor guidance and practical examples help connect regional business needs with global marketing concepts.",
    },
    {
      title: "Practical Application of Knowledge",
      text: "Apply your learning through hands-on projects and practical exercises. Explore digital marketing plans, campaign activities, and other tasks that help develop useful skills.",
    },
    {
      title: "Continuous Learning and Updates",
      text: "Digital marketing continues to evolve. Strengthen your knowledge by exploring available learning resources, emerging technologies, changing platforms, and new marketing strategies.",
    },
    {
      title: "Community Support and Networking",
      text: "Connect with fellow learners and instructors through available community activities. Share ideas, collaborate on learning tasks, and develop professional connections.",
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
            Digital Marketing Training In Karnataka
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
              Unlock the power of digital marketing with Eduratnam, your
              learning destination for comprehensive digital marketing
              training in Karnataka. Our mission is to empower individuals
              with the knowledge and skills needed to understand and
              participate in the dynamic world of digital marketing.
            </p>

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in the transformative potential of
              digital marketing. As businesses and professionals increasingly
              depend on their online presence, understanding digital
              marketing has become an important skill. We aim to provide
              structured learning that combines essential concepts with
              practical knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d69a32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital Marketing Training at Eduratnam"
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

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing training program is an
            important step towards developing your skills. Eduratnam focuses
            on practical learning, expert guidance, relevant course topics,
            and learner support to help you build a strong foundation.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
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
              Join Eduratnam Today!
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to enhance
              your skills or a newcomer exploring digital marketing,
              Eduratnam can support your learning journey. Develop your
              knowledge, explore practical applications, and take steps
              towards your professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam: Mastering the Art of Online Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            The digital marketing industry is dynamic and constantly
            changing. Our learning programs cover important strategies,
            tools, and techniques to help learners understand the digital
            landscape. Whether you are a beginner or an experienced
            professional, explore topics suited to your learning goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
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
              Transform Your Digital Presence
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for learning that connects theory with
              practical activities. Explore different digital marketing
              disciplines, develop useful skills, and work towards your
              career or business goals in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Eduratnam's Approach to Digital Marketing Training in Karnataka"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take a holistic approach to digital marketing
            training. Our commitment goes beyond sharing theoretical
            knowledge. We aim to create a learning environment that
            encourages creativity, practical understanding, innovation,
            and continuous skill development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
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
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Experience a learning approach that combines practical
              activities, instructor guidance, and an understanding of
              local and global digital marketing practices. Whether you
              want to improve your existing skills or begin a new career
              journey, take your next step with Eduratnam.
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
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Your Success in the Digital World Begins Here!
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Build your digital marketing knowledge with Eduratnam. Explore
            important marketing concepts, strengthen your practical skills,
            and prepare yourself for the evolving digital landscape.
            Choose a learning journey that supports your ambitions and
            professional growth.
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

export default DigitalMarketingTrainingKarnataka;
