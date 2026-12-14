
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical knowledge and industry insights into the learning environment. Understand digital marketing concepts through professional guidance and real-world examples.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing subjects, including Search Engine Optimization (SEO), Social Media Marketing (SMM), Pay-Per-Click (PPC) advertising, Email Marketing, and Content Marketing.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Every learner has different goals and learning requirements. Our approach supports different learning styles and helps students develop their knowledge at a suitable pace.",
  },
  {
    title: "Modern Learning Resources",
    description:
      "Learn through available classroom and online learning resources designed to support an engaging and practical digital marketing education.",
  },
  {
    title: "Placement Assistance",
    description:
      "Explore available career guidance and placement assistance opportunities, including support for preparing for job applications and understanding career options in digital marketing.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start your digital marketing journey by understanding its core principles. Explore SEO, social media marketing, email marketing, content creation, and the major channels used in online promotion.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how search engines work and explore keyword research, on-page optimization, off-page optimization, SEO tools, and techniques for improving website visibility and organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn how to develop social media campaigns across platforms such as Facebook, Instagram, and LinkedIn. Explore content planning, audience engagement, brand awareness, and campaign performance.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Understand paid advertising through platforms such as Google Ads. Learn about keyword selection, campaign creation, ad copywriting, budget management, and campaign optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Explore email list building, audience segmentation, personalized messaging, email campaign creation, and analytics to understand how effective email marketing works.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Learn how to create useful and engaging content through blog posts, infographics, videos, and other formats. Understand content planning, storytelling, and content distribution strategies.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Develop an understanding of web analytics, data interpretation, reporting, and user behavior. Learn how performance insights can help improve digital marketing campaigns.",
  },
];

const approach = [
  {
    title: "Tailored Curriculum for Manipur's Market",
    description:
      "Understand digital marketing concepts through examples and learning activities relevant to different business needs. Explore how local businesses and emerging startups can use online marketing strategies.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in discussions, collaborative activities, and practical learning sessions. Interactive learning helps you understand concepts and explore how they can be applied in real situations.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Explore case studies and practical examples that help you understand digital marketing challenges, campaign strategies, and the different ways businesses approach online promotion.",
  },
  {
    title: "Local Knowledge, Global Perspectives",
    description:
      "Develop an understanding of digital marketing from both local and wider industry perspectives. Explore marketing strategies that can be adapted to different audiences and business requirements.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through assignments and projects. Practice developing marketing plans, exploring campaign ideas, and understanding the process of executing digital marketing activities.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Digital marketing continues to evolve. Develop the habit of following industry trends, emerging technologies, platform updates, and changing marketing practices.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and explore available networking, collaboration, and knowledge-sharing opportunities to support your continued professional development.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="mt-1 text-2xl font-extrabold text-[#d99a36]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="border-l-[4px] border-[#d99a36] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[14px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const DigitalMarketingTrainingManipur = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-[#102e48] px-5 py-14 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e2a441]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training in Manipur
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with{" "}
              <strong>Eduratnam</strong>, a learning destination for
              comprehensive and relevant{" "}
              <strong>digital marketing training in Manipur</strong>. Our
              mission is to help individuals develop the skills and knowledge
              needed to understand and participate in the dynamic world of
              digital marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner or a marketing professional looking
              to improve your skills, our training approach focuses on
              essential digital marketing concepts, practical activities,
              and industry-relevant learning.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing training"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Digital Marketing Training
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Building Skills for the Digital World"
            center
          />

          <p className="mx-auto mb-12 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In an era where online presence is important
            for businesses and professionals, understanding digital marketing
            has become a valuable skill. Our aim is to provide structured
            learning that helps individuals explore the art and science of
            online marketing.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Digital Marketing Knowledge"
              description="Understand the fundamentals and major disciplines of digital marketing, including SEO, social media, paid advertising, and content marketing."
            />
            <InfoCard
              title="Practical Learning"
              description="Explore assignments, projects, and activities that help connect theoretical knowledge with practical digital marketing applications."
            />
            <InfoCard
              title="Relevant Course Content"
              description="Learn about important marketing channels, tools, strategies, and concepts used in the changing digital landscape."
            />
            <InfoCard
              title="Learner-Focused Approach"
              description="Develop your skills through learning activities that consider different experience levels, interests, and professional goals."
            />
            <InfoCard
              title="Career Development"
              description="Explore available career guidance and placement assistance resources to understand potential professional opportunities."
            />
            <InfoCard
              title="Continuous Improvement"
              description="Build a habit of learning and adapting as digital platforms, technologies, and online marketing practices evolve."
            />
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Eduratnam for Digital Marketing Training in Manipur?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Selecting the right training program can help you develop a
            stronger understanding of digital marketing. Eduratnam focuses
            on relevant course content, practical knowledge, learner support,
            and professional development.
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

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Join Eduratnam and Start Learning Today
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Whether you are a marketing professional seeking to enhance
              your skills or a newcomer exploring digital marketing,
              Eduratnam provides a learning path to help you understand
              this growing field. Take the next step towards your learning
              and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our digital marketing courses focus on the
            strategies, tools, and techniques used in the online landscape.
            Whether you are building your foundation or improving existing
            knowledge, explore different learning areas that can support
            your digital marketing journey.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {courses.map((course, index) => (
              <div
                key={index}
                className="flex gap-5 border-b border-gray-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <span className="text-2xl font-extrabold text-[#d99a36]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-[#173957]">
                    {course.title}
                  </h3>
                  <p className="text-[14px] leading-[1.9] text-gray-600">
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a36] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Your Digital Marketing Knowledge
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for learning that goes beyond basic
              theoretical concepts. Explore practical skills and
              industry-relevant knowledge that can help you understand
              different aspects of online marketing and business promotion.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Eduratnam's Approach to Digital Marketing Training in Manipur"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take a learning-focused approach to digital
            marketing training. Our aim goes beyond explaining concepts:
            we encourage practical understanding, creativity, collaboration,
            and the development of skills that learners can apply to
            different digital marketing situations.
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

          <div className="mt-10 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Experience a learning approach that brings together digital
              marketing knowledge, practical activities, and an understanding
              of the changing online landscape. Whether you are an aspiring
              marketer or a professional looking to improve your skills,
              continue building your knowledge with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a441]">
            Start Your Journey
          </p>
          <h2 className="mb-5 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
            Build Your Future with Digital Marketing
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a36]" />
          <p className="mb-8 text-[15px] leading-[1.95] text-gray-200">
            Develop your digital marketing knowledge, explore practical
            learning opportunities, and prepare yourself for the changing
            digital world. Choose Eduratnam and take the next step towards
            your professional goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a36] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingManipur;
