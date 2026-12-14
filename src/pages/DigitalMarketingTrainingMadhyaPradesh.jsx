
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry insights, real-world examples, and valuable knowledge into the learning process.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential areas of digital marketing, including SEO, Social Media Marketing, PPC Advertising, Email Marketing, and Content Marketing.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Our learning approach accommodates different learning styles and experience levels, helping students progress at a comfortable pace.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Learn in an engaging environment supported by modern technology, useful learning resources, and structured online or classroom learning methods.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and placement assistance to help you explore suitable opportunities in the digital marketing industry.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation by understanding digital marketing principles, SEO, social media marketing, email marketing, and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, on-page SEO, off-page optimization, technical SEO basics, and search engine strategies to improve website visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Learn to create social media campaigns, develop engaging content, build an online presence, and connect with audiences across popular platforms.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore Google Ads and other paid advertising platforms. Understand keyword selection, campaign setup, ad copywriting, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized communication, campaign planning, and performance analysis.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Understand how to create meaningful content through blogs, articles, infographics, videos, and other formats that engage target audiences.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Develop the ability to understand website analytics, interpret campaign data, track performance, and make informed marketing decisions.",
  },
];

const ourApproach = [
  {
    title: "Curriculum Aligned with Madhya Pradesh's Market",
    description:
      "Our learning approach considers the needs of businesses, startups, and professionals in Madhya Pradesh, helping learners understand how digital marketing can support different business goals.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, discussions, collaborative activities, and practical exercises that make digital marketing concepts easier to understand.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Explore practical examples and marketing case studies to understand how businesses approach online visibility, audience engagement, and campaign performance.",
  },
  {
    title: "Expert Guidance and Global Perspectives",
    description:
      "Learn from experienced instructors and explore digital marketing practices, strategies, and trends that are relevant to both local and wider markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through exercises and projects involving digital marketing plans, content strategies, SEO activities, and campaign concepts.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing digital marketing trends, emerging technologies, platform updates, and evolving marketing strategies.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners, exchange ideas, collaborate on learning activities, and build professional relationships through available networking opportunities.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a27] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex-shrink-0">
      <span className="text-2xl font-extrabold text-[#d99a27]">
        {String(number).padStart(2, "0")}
      </span>
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c68a1e]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, description }) => (
  <div className="h-full border-l-[3px] border-[#d99a27] bg-white p-6 shadow-[0_5px_25px_rgba(23,57,87,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const DigitalMarketingTrainingMadhyaPradesh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2a52f] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training In Madhya Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a27]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a27]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a27]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a learning
              destination for comprehensive and practical digital marketing
              training in Madhya Pradesh. Our mission is to empower individuals
              with the skills and knowledge needed to thrive in the dynamic
              world of digital marketing.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, student, entrepreneur, or working
              professional, our learning programs help you understand essential
              digital marketing concepts and develop skills relevant to today's
              online business environment.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a27]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital Marketing Training at Eduratnam"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn • Practice • Grow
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
            title="Building Digital Marketing Skills for the Future"
            center
          />
          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in the transformative potential of digital
            marketing. In an era where online presence is important for
            businesses and professionals, understanding digital marketing has
            become a valuable skill. With this vision, we aim to provide
            structured training that helps learners understand the art and
            science of digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Vision"
              description="To make digital marketing education accessible and practical, helping learners develop the knowledge and confidence to participate in the growing digital economy."
            />
            <InfoCard
              title="Our Commitment"
              description="To support learners through structured course content, practical learning activities, industry-relevant topics, and guidance throughout their learning journey."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam for Digital Marketing Training?"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program is an important step toward
            building your digital marketing career. Eduratnam focuses on
            practical knowledge, structured learning, and career-oriented
            guidance to help students develop relevant skills.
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
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam"
            center
          />
          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[2] text-gray-600">
            The digital marketing industry is dynamic and continuously
            evolving. Our course topics are designed to introduce learners to
            important strategies, tools, and techniques used across the digital
            landscape. Whether you are starting from the basics or looking to
            improve your existing knowledge, these subjects provide a
            structured learning path.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a27] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Enroll Today and Transform Your Digital Presence!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Choose Eduratnam to develop practical skills and industry-relevant
              knowledge. Whether you want to enhance your existing career or
              explore a new professional direction, digital marketing training
              can help you take the next step toward your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Philosophy"
            title="Eduratnam's Approach to Digital Marketing Training in Madhya Pradesh"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond theoretical knowledge. We
            aim to create a learning environment that encourages creativity,
            practical understanding, and continuous skill development. Our
            training approach focuses on helping learners understand how
            digital marketing concepts can be applied in real-world situations.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {ourApproach.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border border-gray-200 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-extrabold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam's digital marketing training in Madhya Pradesh and
              experience a learning approach that combines structured
              education, practical activities, and an understanding of the
              digital business environment. Whether you are a professional
              looking to upskill or an aspiring marketer, develop the knowledge
              and confidence to navigate the evolving world of digital
              marketing.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a52f]">
            Start Your Learning Journey
          </p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Build Your Future with Digital Marketing Skills
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step toward your digital marketing goals with
            Eduratnam. Explore our training programs, develop practical
            knowledge, and prepare yourself for opportunities in the digital
            world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a27] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Join Eduratnam Today
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingMadhyaPradesh;
