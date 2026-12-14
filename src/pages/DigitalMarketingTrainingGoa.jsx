
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced industry professionals who bring practical knowledge, real-world insights, and valuable perspectives into digital marketing training.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing disciplines, including SEO, Social Media Marketing, PPC Advertising, Email Marketing, Content Marketing, and more.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Follow a learning experience that considers your existing knowledge, learning pace, interests, and professional goals.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Explore a supportive learning environment with technology-enabled classrooms and online learning options, subject to availability.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get career guidance, resume preparation support, interview assistance, and placement-related guidance to help prepare for professional opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand the core principles and get introduced to SEO, social media marketing, email marketing, and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, website optimization, SEO tools, and search engine ranking concepts to improve online visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Understand how to plan and manage social media campaigns across platforms like Facebook, Instagram, X, and LinkedIn. Learn content planning and audience engagement.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Explore paid advertising platforms such as Google Ads. Learn keyword selection, audience targeting, ad copywriting, campaign management, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized messaging, campaign planning, and email performance analytics.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Explore blog posts, infographics, video content, storytelling, content planning, and distribution strategies to connect with your target audience.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, user behavior, campaign reporting, data interpretation, and performance measurement to make informed marketing decisions.",
  },
];

const approach = [
  {
    title: "Curriculum for Goa's Business Environment",
    description:
      "Explore digital marketing concepts through examples relevant to Goa's business environment, including local businesses, startups, and different industries.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions, collaborative activities, and practical exercises to strengthen your understanding.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical marketing examples and case studies to understand business challenges, campaign strategies, and digital marketing solutions.",
  },
  {
    title: "Local Insights, Global Perspectives",
    description:
      "Understand local business requirements while exploring broader digital marketing trends, platforms, and strategies used across industries.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply concepts through projects such as marketing plans, SEO activities, content creation, and campaign exercises.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep developing your knowledge through exposure to changing digital marketing trends, emerging technologies, and updated practices.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and professionals through learning communities, networking activities, and available alumni initiatives.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69a35] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a35]">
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

const DigitalMarketingTrainingGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a43e]">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training In Goa
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a35]" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a learning
              destination for comprehensive and industry-relevant digital
              marketing training in Goa.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our mission is to empower individuals with the knowledge and
              practical skills needed to grow in the dynamic world of digital
              marketing. Whether you are a beginner or a working professional,
              develop your understanding of the digital landscape with us.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-4 border-l-4 border-[#d69a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[330px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 right-0 z-20 bg-[#173957] px-7 py-4 text-sm font-semibold tracking-wide text-white">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Building Digital Marketing Skills for the Future"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In an era where online presence is important
            for businesses and professionals, understanding digital marketing
            has become a valuable skill.
          </p>

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            With this vision, we aim to provide structured digital marketing
            training that helps learners understand online promotion,
            audience engagement, search visibility, content strategies, and
            campaign performance.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and practical
                by helping learners develop relevant knowledge, confidence,
                and skills for the digital industry.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Philosophy
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We combine theoretical understanding with practical
                activities, case studies, and interactive learning to make
                digital marketing concepts easier to apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Discover the Eduratnam Learning Advantage"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing training can help you build
            a strong foundation and develop skills that support your
            professional growth. Explore what makes the Eduratnam learning
            experience valuable.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Marketing Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to enhance
              your skills or a newcomer exploring this field, Eduratnam
              provides learning opportunities to help you take your next
              step. Develop your knowledge and prepare for new possibilities
              in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* DIGITAL MARKETING COURSES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Digital Marketing Courses at Eduratnam"
          />

          <h3 className="mb-5 text-xl font-bold text-[#173957]">
            Mastering the Art of Online Excellence
          </h3>

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            The digital marketing industry is dynamic and continuously
            evolving. Our learning areas are designed to introduce you to
            important strategies, tools, and techniques. Whether you are a
            beginner or an experienced professional, explore topics that
            match your learning goals.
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

          <div className="mt-10 bg-[#173957] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-white">
              Transform Your Digital Presence
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              Choose learning opportunities that go beyond theory and
              introduce you to practical digital marketing concepts. Build
              your knowledge, improve your skills, and prepare yourself for
              the changing digital landscape with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Eduratnam's Approach to Digital Marketing Training in Goa"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            learning. We aim to create an environment that encourages
            creativity, innovation, practical skill development, and
            continuous learning. Our training approach helps learners
            understand digital marketing concepts and explore their
            real-world applications.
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

          <div className="mt-10 border border-gray-200 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From practical activities and industry-relevant examples to
              continuous learning and community support, our approach is
              designed to help you develop the confidence and knowledge
              needed to navigate the digital marketing world. Take the next
              step towards your learning and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a43e]">
            Start Learning Today
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with Digital Marketing Training in Goa
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Choose Eduratnam to explore digital marketing, develop practical
            skills, and prepare for new opportunities. Your journey towards
            digital marketing excellence begins here.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-colors hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingGoa;
