
import React from "react";

const approachItems = [
  {
    title: "Practical Application Over Theory",
    description:
      "Learn digital marketing through practical exercises, real-world projects, case studies, and simulations. Apply your knowledge to develop skills that can be used in professional marketing activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore an updated curriculum covering the latest digital marketing trends, tools, and best practices. Understand the strategies used by digital marketing professionals.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Choose learning paths according to your current knowledge, interests, and career aspirations. Flexible learning formats help you create a learning journey that suits your goals.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Learn from experienced instructors and receive guidance on digital marketing concepts, industry trends, practical assignments, and career development.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Keep developing your knowledge with updated learning materials, webinars, and available educational resources. Stay informed about changes in the digital marketing industry.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with digital marketing tools and analytics platforms. Practical exposure helps you understand how professionals plan, execute, and evaluate campaigns.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Build knowledge and practical skills that support your professional goals, whether you want to advance your career, work with clients, or develop your own business.",
  },
];

const masteryItems = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Develop a broad understanding of digital marketing through modules covering SEO, content marketing, social media marketing, email marketing, paid advertising, and analytics.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Apply your learning through practical projects and campaign exercises. Understand how to develop marketing strategies, analyze campaign performance, and improve results.",
  },
  {
    title: "Industry Insights from Seasoned Experts",
    description:
      "Learn from instructors with practical industry experience. Understand current marketing practices, emerging trends, and the skills expected in digital marketing roles.",
  },
  {
    title: "Personalized Learning Paths for Your Unique Journey",
    description:
      "Follow a learning path that matches your experience and career goals. Whether you are a beginner or a working professional, focus on the subjects most relevant to your development.",
  },
  {
    title: "Mentorship for Guided Success",
    description:
      "Get learning guidance and practical suggestions from mentors. Build a better understanding of digital marketing workflows, professional practices, and career opportunities.",
  },
  {
    title: "Continuous Learning Culture for Future-Ready Professionals",
    description:
      "Stay connected with learning resources and industry developments. Continue improving your knowledge as digital platforms, tools, and marketing strategies evolve.",
  },
];

const whyChooseItems = [
  {
    title: "Expert Faculty",
    description:
      "Learn from instructors with practical knowledge and experience in digital marketing. Understand important concepts through expert guidance and industry-oriented examples.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, content marketing, email marketing, analytics, and other essential areas of the digital marketing ecosystem.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your understanding through practical exercises, live projects where available, case studies, and campaign-based learning activities.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help you present your learning achievements.",
  },
  {
    title: "Career Support",
    description:
      "Get guidance with resume preparation, interview readiness, and understanding digital marketing career opportunities. Placement assistance may be available subject to program terms.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available classroom, online, or blended learning formats according to your schedule and learning preferences.",
  },
  {
    title: "Learning Infrastructure",
    description:
      "Learn in a supportive educational environment with access to relevant learning resources and digital marketing tools, depending on the selected course format.",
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

const DigitalMarketingClassesMaharashtra = () => {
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
            Digital Marketing Classes in Maharashtra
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
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-5 h-[3px] w-16 bg-[#d99b36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with our comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing classes in Maharashtra
              </strong>
              . Eduratnam offers learning opportunities designed to help
              students, professionals, and aspiring marketers understand the
              digital landscape and develop practical marketing skills.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Whether you want to advance your career, improve your business
              marketing, or begin a new professional journey, our learning
              approach focuses on essential digital marketing concepts and
              practical knowledge.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore important marketing strategies, understand digital
              platforms, and build the confidence to work with the evolving
              world of online marketing.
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

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Digital Marketing Learning Designed for Your Growth"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on helping learners understand digital
            marketing through structured education, practical activities, and
            industry-oriented knowledge. Our learning approach is designed to
            support different experience levels and career aspirations.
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

          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to upskill or a
              beginner interested in entering the digital industry, explore
              the available Digital Marketing classes in Maharashtra at
              Eduratnam and take the next step in your learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-10 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. Established with a passion for
            education and a commitment to learning, Eduratnam provides
            opportunities for individuals who want to understand and develop
            skills in digital marketing.
          </p>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Our vision is to support personal and professional growth in
                the digital world. We aim to nurture forward-thinking
                individuals who can use digital marketing knowledge to create
                meaningful opportunities for their careers and businesses.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Educational Excellence
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We focus on structured learning supported by experienced
                instructors, relevant examples, and practical activities.
                Learners can develop a strong foundation in important areas of
                digital marketing.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Innovative Learning
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Our learning approach aims to keep pace with the changing
                digital environment. Explore current concepts, practical
                exercises, and marketing techniques that help you understand
                modern digital platforms.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Holistic Approach
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Understand the different elements of digital marketing,
                including SEO, social media, content marketing, email
                marketing, paid advertising, and analytics.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Practical Application
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Strengthen your understanding with practical projects, case
                studies, and learning activities that demonstrate how digital
                marketing concepts are applied in real situations.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Career Development
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                Build professional readiness through learning guidance,
                resume preparation, interview preparation, and information
                about digital marketing career opportunities.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#173957] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-white">
              Join the Eduratnam Community
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Become part of a learning environment where students, mentors,
              and aspiring professionals can exchange ideas, develop
              knowledge, and stay connected with digital marketing trends.
              Whether you are a beginner or an experienced professional, your
              digital learning journey can begin with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. It involves practical
            experience, strategic thinking, and the ability to understand
            changing digital platforms. Our approach focuses on developing
            these skills through a structured learning experience.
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
              Empowering Your Digital Success
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our objective is to help you build relevant digital marketing
              knowledge and practical skills. Start your learning journey
              with Eduratnam and prepare yourself to explore opportunities in
              the growing digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Mastery */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Digital Marketing Mastery"
            title="Navigating Success Through a Unique Learning Approach"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing involves multiple skills and platforms that work
            together to build an effective online presence. At Eduratnam, our
            learning approach focuses on developing a broad understanding of
            these areas while encouraging practical application and continuous
            improvement.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {masteryItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to develop your skills and explore the evolving
              world of digital marketing? Join Eduratnam and experience a
              learning journey focused on practical knowledge, expert
              guidance, and continuous development. Build your understanding
              of digital marketing with confidence and take the next step
              towards your professional goals.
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
            Build Your Future with Digital Marketing Classes in Maharashtra
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d99b36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards developing your digital marketing
            skills. Whether you are a student, working professional, or
            business owner, Eduratnam can help you explore digital marketing
            concepts and practical learning opportunities.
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

export default DigitalMarketingClassesMaharashtra;
