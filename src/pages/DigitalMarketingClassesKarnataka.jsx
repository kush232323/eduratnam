
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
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
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{children}</p>
    </div>
  </div>
);

const InfoCard = ({ title, children }) => (
  <div className="border-l-[3px] border-amber-500 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{children}</p>
  </div>
);

const DigitalMarketingClassesKarnataka = () => {
  const features = [
    {
      title: "Expert Faculty",
      text: "Learn from experienced digital marketing professionals who share practical insights, industry knowledge, and examples to help you understand how digital marketing works.",
    },
    {
      title: "Comprehensive Curriculum",
      text: "Explore important areas of digital marketing, including SEO, social media marketing, content marketing, email marketing, online advertising, and analytics.",
    },
    {
      title: "Hands-On Learning",
      text: "Develop practical understanding through projects, case studies, exercises, and simulated marketing activities that connect classroom concepts with real-world applications.",
    },
    {
      title: "Course Completion Certification",
      text: "Learners may receive a course-completion certificate after successfully meeting the applicable course requirements, subject to course terms.",
    },
    {
      title: "Career Support",
      text: "Prepare for professional opportunities with career guidance, resume-building assistance, interview preparation, and placement support subject to availability.",
    },
    {
      title: "Flexible Learning Options",
      text: "Explore available in-person, online, or blended learning formats, depending on course availability and your learning requirements.",
    },
    {
      title: "Practical Learning Environment",
      text: "Build familiarity with digital marketing tools, platforms, and resources through guided learning activities and practical exercises.",
    },
  ];

  const reasons = [
    {
      title: "Educational Excellence",
      text: "Eduratnam focuses on structured digital marketing education supported by experienced instructors and learning resources designed to explain important industry concepts.",
    },
    {
      title: "Innovative Learning",
      text: "Explore updated learning methods, practical exercises, and course content that address changing digital marketing trends and technologies.",
    },
    {
      title: "Holistic Approach",
      text: "Understand the wider digital ecosystem through topics such as SEO, social media, content marketing, email marketing, advertising, and analytics.",
    },
    {
      title: "Practical Application",
      text: "Strengthen your understanding by applying concepts through projects, case studies, and exercises based on digital marketing scenarios.",
    },
    {
      title: "Career Development",
      text: "Get guidance on professional development, resume preparation, interview skills, and exploring relevant digital marketing career opportunities.",
    },
    {
      title: "Flexible Learning",
      text: "Choose from available learning formats and schedules to make your digital marketing education more convenient.",
    },
    {
      title: "Learning Community",
      text: "Connect with fellow learners and instructors through available learning and mentoring opportunities, and exchange ideas about digital marketing.",
    },
  ];

  const approach = [
    {
      title: "Practical Application Over Theory",
      text: "Learn by doing through practical projects, case studies, and exercises. Apply digital marketing concepts and understand how different strategies work in real situations.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Explore course topics that reflect important digital marketing trends, tools, platforms, and practices. Build knowledge that can support your professional development.",
    },
    {
      title: "Personalized Learning Paths",
      text: "Explore learning topics and available course formats according to your interests, experience level, and career goals.",
    },
    {
      title: "Mentorship and Guidance",
      text: "Learn from instructors and mentors who can provide practical explanations, answer questions, and guide you through digital marketing concepts and career preparation.",
    },
    {
      title: "Continuous Learning Culture",
      text: "Develop the habit of staying updated with changing digital platforms, marketing practices, and industry developments through ongoing learning.",
    },
    {
      title: "Practical Tools and Resources",
      text: "Build familiarity with digital marketing platforms, research tools, content resources, and analytics technologies through guided learning activities.",
    },
    {
      title: "Outcome-Oriented Learning",
      text: "Focus on developing useful knowledge, practical skills, and professional confidence to support your career growth or business objectives.",
    },
  ];

  const mastery = [
    {
      title: "In-Depth Modules for Holistic Skill Development",
      text: "Explore the core pillars of digital marketing, from search engine optimization and content strategy to social media marketing, advertising, and analytics.",
    },
    {
      title: "Hands-On Projects: Bridging Theory and Practice",
      text: "Apply your learning through practical projects and exercises. Understand campaign planning, content development, audience targeting, and basic performance analysis.",
    },
    {
      title: "Industry Insights from Experienced Professionals",
      text: "Gain practical perspectives through instructor guidance, examples, and explanations that help you understand the changing digital marketing environment.",
    },
    {
      title: "Personalized Learning for Your Goals",
      text: "Build a learning journey around your experience level and interests, whether you are a beginner, student, entrepreneur, or working professional.",
    },
    {
      title: "Mentorship for Guided Success",
      text: "Get guidance to understand important concepts, improve your learning approach, and prepare for professional opportunities in digital marketing.",
    },
    {
      title: "Continuous Learning for Future-Ready Skills",
      text: "Keep developing your knowledge by exploring new tools, platforms, marketing strategies, and changes in the digital industry.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[#071b2b] px-5 py-14 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes in Karnataka
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-5 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with our comprehensive{" "}
              <strong>Digital Marketing classes in Karnataka</strong>. Are you
              ready to propel your career forward and stay ahead in the
              dynamic world of digital marketing? Eduratnam offers learning
              opportunities designed to help you develop the knowledge and
              practical skills needed to understand the digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner eager to enter the digital marketing
              field or a working professional looking to upgrade your skills,
              our learning approach supports your journey towards digital
              marketing excellence.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
              className="relative z-10 h-[310px] w-full object-cover shadow-lg sm:h-[360px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                LEARN. PRACTICE. GROW.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Features"
            title="Explore Digital Marketing Classes in Karnataka"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam brings together structured course content, practical
            learning activities, instructor guidance, and flexible learning
            options to help learners understand the essential areas of
            digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold md:text-2xl">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Start developing your digital marketing knowledge with
              Eduratnam. Explore important marketing concepts, work on
              practical activities, and take steps towards your learning and
              career goals.
            </p>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. With a focus on education and
            practical learning, we aim to help students and professionals
            understand the different aspects of digital marketing and develop
            skills relevant to today's online environment.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard title="Our Vision">
              Our vision is to encourage personal and professional growth in
              the digital world. We aspire to support a community of
              forward-thinking learners who use digital marketing knowledge
              to create meaningful opportunities in their careers and
              businesses.
            </InfoCard>

            <InfoCard title="Our Educational Mission">
              Our mission is to provide accessible and practical digital
              marketing education through structured learning, useful
              resources, instructor guidance, and opportunities to apply
              knowledge in practical situations.
            </InfoCard>
          </div>
        </div>
      </section>

      {/* Why Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="Why Choose Eduratnam for Digital Marketing Education?"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            We focus on a holistic learning experience that combines
            fundamental knowledge, practical application, flexible learning,
            and career development guidance.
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

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              Your Digital Journey Begins Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, beginner, entrepreneur, or
              professional, take the opportunity to explore digital marketing
              and develop your understanding of the online business
              environment with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Mastering digital marketing goes beyond theoretical knowledge.
            It requires practical understanding, strategic thinking, and the
            ability to adapt to changing digital platforms. Our approach
            combines these elements to create a structured learning
            experience.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              A Learning Experience Focused on Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From foundational concepts to practical tools and career
              guidance, our approach is designed to help learners make
              steady progress and develop confidence in their digital
              marketing knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Mastery */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Digital Marketing Mastery"
            title="Navigating Success: Our Unique Approach to Digital Marketing"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a learning experience that connects digital marketing
            concepts with practical knowledge. Our focus is to help learners
            understand important marketing activities and develop skills
            that can support their future goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {mastery.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to explore the ever-changing world of digital
              marketing? Join Eduratnam and take a step towards developing
              your knowledge, practical abilities, and confidence. Your
              digital learning journey starts here.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Start Your Digital Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Learn Digital Marketing with Eduratnam!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards digital excellence. Explore
            Digital Marketing classes in Karnataka and develop the
            knowledge and practical skills to move forward in the
            digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#173957] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClassesKarnataka;
