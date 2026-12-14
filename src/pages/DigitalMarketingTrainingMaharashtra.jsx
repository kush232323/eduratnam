
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical industry knowledge, real-world insights, and guidance to help you understand the constantly evolving digital marketing landscape.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing topics, including Search Engine Optimization (SEO), Social Media Marketing (SMM), PPC advertising, email marketing, content marketing, and analytics.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Every learner has different goals and learning requirements. Our learning approach aims to support different experience levels and help students progress according to their learning needs.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Explore the learning resources and facilities available through Eduratnam. Our learning environment is designed to support an engaging and convenient educational experience.",
  },
  {
    title: "Placement Assistance",
    description:
      "Access available career guidance, resume preparation support, interview preparation, and placement assistance to help you explore opportunities in the digital marketing industry.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Kickstart your digital marketing journey by understanding the core principles of online marketing. Explore SEO, social media marketing, email marketing, content creation, and essential digital channels.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how search engines work and learn keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and the use of SEO tools to improve website visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Explore platforms such as Facebook, Instagram, X, and LinkedIn. Learn content planning, social media campaigns, audience engagement, and strategies for building an effective online presence.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Learn the fundamentals of paid advertising through platforms such as Google Ads and Microsoft Advertising. Understand keyword selection, ad copywriting, campaign management, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Discover effective email marketing techniques, including subscriber list building, audience segmentation, personalized messaging, campaign creation, and performance analytics.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Develop content creation and storytelling skills. Explore blog posts, infographics, video content, and content distribution strategies to attract and engage your target audience.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, data interpretation, campaign reporting, and user behavior. Learn how to evaluate marketing performance and make informed decisions using data.",
  },
];

const approach = [
  {
    title: "Tailored Curriculum for Maharashtra's Market",
    description:
      "Explore digital marketing concepts through examples and learning activities relevant to different business requirements. Understand how strategies can be adapted for local businesses, startups, and wider markets.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, discussions, and practical activities that encourage collaboration and help learners understand digital marketing concepts more effectively.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical business scenarios and digital marketing examples. Understand common marketing challenges and explore strategies that can be applied to different business situations.",
  },
  {
    title: "Local Insights and Global Perspectives",
    description:
      "Develop an understanding of local business requirements along with broader digital marketing practices. Explore how online marketing strategies can support businesses across different markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through assignments, projects, and campaign-planning activities. Build practical understanding of how digital marketing strategies work in real-world situations.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing digital marketing trends, emerging technologies, platforms, and strategies through available learning resources and course updates.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and participate in available networking and collaborative learning opportunities to exchange ideas and develop professional connections.",
  },
  {
    title: "Career-Oriented Learning",
    description:
      "Build relevant digital marketing knowledge and explore career guidance opportunities that can help you prepare for professional roles or business-related goals.",
  },
];

const aboutFeatures = [
  {
    title: "Digital Marketing Expertise",
    description:
      "Explore important digital marketing concepts and strategies through structured learning designed to build your understanding of the online marketing industry.",
  },
  {
    title: "Practical Knowledge",
    description:
      "Develop your skills through assignments, projects, case studies, and practical learning activities based on common industry scenarios.",
  },
  {
    title: "Industry-Relevant Topics",
    description:
      "Learn about SEO, social media marketing, paid advertising, email marketing, content marketing, analytics, and other important digital marketing areas.",
  },
  {
    title: "Learning for Everyone",
    description:
      "Whether you are a beginner, student, entrepreneur, or working professional, explore learning opportunities that support different experience levels and goals.",
  },
  {
    title: "Career Development",
    description:
      "Strengthen your professional knowledge through career-oriented learning, available guidance, resume support, and interview preparation resources.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Develop an adaptable learning mindset and stay curious about new digital platforms, marketing technologies, and changing industry practices.",
  },
];

const SectionHeading = ({ label, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a36]">
      {label}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d49a36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d49a36]">
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#d49a36]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d49a36] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">
      {description}
    </p>
  </div>
);

const DigitalMarketingTrainingMaharashtra = () => {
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

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2aa48] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Training in Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d49a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d49a36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>, a
              destination for comprehensive and practical digital marketing
              training in Maharashtra. Our mission is to empower individuals
              with the skills and knowledge needed to understand and thrive
              in the dynamic world of digital marketing.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              In an era where online presence plays an important role for
              businesses and professionals, understanding digital marketing
              has become increasingly valuable. Eduratnam aims to provide
              structured learning that combines essential concepts with
              practical applications.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve
              your skills or a beginner exploring a new career direction,
              start your digital marketing learning journey with Eduratnam.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a36]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-lg sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold uppercase tracking-[2px] text-white shadow-lg">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="About Eduratnam"
            title="Building Digital Marketing Knowledge and Skills"
          />

          <p className="mb-5 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. As businesses increasingly depend on online
            platforms to connect with customers, understanding digital
            marketing strategies has become an important skill for
            professionals and entrepreneurs.
          </p>

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            With this vision, we aim to provide digital marketing training
            that combines theoretical understanding, practical activities,
            and industry-relevant learning. Our goal is to help learners
            develop the knowledge required to explore opportunities in the
            digital marketing field.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFeatures.map((feature, index) => (
              <InfoCard
                key={index}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Training?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program is an important step in
            developing your digital marketing skills. At Eduratnam, our
            learning approach focuses on practical knowledge, relevant
            course content, learner support, and career-oriented development.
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

          <div className="mt-10 border-l-4 border-[#d49a36] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join Eduratnam and Develop Your Skills
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore digital marketing training that supports your learning
              goals. Develop your understanding of online marketing and
              prepare yourself to explore opportunities in the changing
              digital industry.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Our Courses"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            The world of digital marketing is dynamic and constantly
            evolving. Our courses cover essential strategies, tools, and
            techniques to help learners build a strong foundation. Whether
            you are a beginner or an experienced professional, explore
            different learning areas according to your goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((course, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={course.title}
                description={course.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d49a36] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Your Digital Marketing Knowledge
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From SEO and social media marketing to paid advertising,
              email campaigns, content creation, and analytics, explore
              important digital marketing disciplines. Choose Eduratnam
              to strengthen your understanding through structured and
              practical learning.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Our Approach"
            title="Eduratnam's Approach to Digital Marketing Training in Maharashtra"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our approach to digital marketing
            education. Our focus goes beyond theoretical knowledge. We aim
            to create a learning experience that encourages practical
            understanding, creativity, innovation, and continuous skill
            development.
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

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
              The Eduratnam Advantage
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              Nurturing Excellence, Inspiring Success
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              Digital marketing offers opportunities for individuals and
              businesses to connect with audiences in new ways. Through
              practical learning, industry-oriented concepts, and available
              guidance, Eduratnam aims to help learners develop the confidence
              and knowledge needed to navigate this dynamic field.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2aa48]">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Begin Your Digital Marketing Journey with Eduratnam!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d49a36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore digital marketing training in Maharashtra and develop
            the knowledge needed to understand the online business world.
            Whether you want to improve your professional skills or begin
            a new learning journey, take your next step with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d49a36] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingMaharashtra;
