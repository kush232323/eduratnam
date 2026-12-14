
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced industry professionals who bring practical knowledge, real-world insights, and digital marketing expertise into the learning experience.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore essential digital marketing topics, including SEO, Social Media Marketing, PPC Advertising, Email Marketing, Content Marketing, and Analytics.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Our learning approach accommodates different experience levels, learning styles, and individual goals, helping learners progress at a comfortable pace.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Learn in an engaging environment supported by modern technology, learning resources, and online platforms designed to support your training journey.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance and placement assistance to help you explore relevant opportunities and take the next step in your digital marketing career.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation by understanding digital marketing principles, SEO basics, social media marketing, email marketing, and content creation.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical optimization, search engine algorithms, and tools used to improve organic visibility.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Understand how to plan social media campaigns, create engaging content, build an online presence, and connect with audiences across Facebook, Instagram, X, and LinkedIn.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore Google Ads, Bing Ads, keyword selection, ad copywriting, campaign optimization, and techniques for measuring advertising performance.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Learn email list building, audience segmentation, personalized communication, campaign planning, and performance analytics.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Discover how to create useful and engaging content through blogs, infographics, videos, and storytelling to build brand awareness and audience engagement.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, user behavior, reporting, campaign measurement, and how to use data to make informed marketing decisions.",
  },
];

const approach = [
  {
    title: "Tailored Curriculum for Andhra Pradesh",
    description:
      "Our training approach considers the needs of learners and businesses in Andhra Pradesh. Course concepts explore the opportunities and challenges faced by local businesses, startups, and growing brands.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions, and practical activities that help you understand marketing concepts and apply them to real-world situations.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Explore practical examples and marketing case studies to understand how businesses approach digital campaigns, audience engagement, and online growth.",
  },
  {
    title: "Local Experts, Global Perspectives",
    description:
      "Learn from experienced instructors who share industry knowledge, useful strategies, and perspectives relevant to both local and broader digital marketing environments.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Strengthen your understanding through practical projects, digital marketing planning, and campaign-related activities that connect theory with implementation.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing digital marketing trends, emerging technologies, platform updates, and new strategies that influence the industry.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and professionals through opportunities for collaboration, networking, and continued learning.",
  },
];

const discovery = [
  {
    title: "Build a Strong Digital Foundation",
    description:
      "Understand the major channels of digital marketing and how businesses use them to reach audiences, communicate value, and grow their online presence.",
  },
  {
    title: "Develop Industry-Relevant Skills",
    description:
      "Explore SEO, social media, paid advertising, email marketing, content creation, and analytics to develop a broad understanding of digital marketing.",
  },
  {
    title: "Understand the Local Market",
    description:
      "Learn to consider audience behavior, business requirements, and market opportunities when planning digital marketing activities in Andhra Pradesh.",
  },
  {
    title: "Improve Your Career Readiness",
    description:
      "Develop practical knowledge and confidence that can support your efforts to explore digital marketing roles, freelance projects, or business opportunities.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d69b35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-xl font-bold text-[#d69b35]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c58b28]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingTrainingAndhraPradesh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b] sm:text-sm">
            Eduratnam Education
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training
            <span className="mt-2 block text-[#e5ad4b]">
              In Andhra Pradesh
            </span>
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#e5ad4b]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69b35]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a learning
              destination for comprehensive and industry-relevant digital
              marketing training in Andhra Pradesh. Our mission is to empower
              individuals with the skills and knowledge needed to thrive in
              the dynamic world of digital marketing.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              We believe in the transformative potential of digital marketing.
              In an era where online presence is important for businesses and
              professionals, understanding digital platforms and marketing
              strategies can help learners prepare for new opportunities.
              Eduratnam aims to make this learning journey engaging, practical,
              and accessible.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d69b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px] text-white">
                Learn. Practice. Grow.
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
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam believes that effective digital marketing education
            should combine essential concepts with practical understanding.
            Our training approach focuses on helping learners explore the
            digital landscape, understand modern marketing channels, and
            develop skills that can be applied in professional and business
            environments.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To empower aspiring marketers, professionals, and
                entrepreneurs with relevant digital marketing knowledge,
                practical learning opportunities, and the confidence to explore
                the digital business environment.
              </p>
            </div>
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Philosophy
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We believe in combining structured learning, interactive
                sessions, industry examples, and practical activities to help
                learners build a meaningful understanding of digital marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />
          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program is an important step toward
            developing your digital marketing skills. Eduratnam focuses on
            expert guidance, a comprehensive curriculum, and a learning
            experience that connects concepts with practical applications.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join Eduratnam Today!
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to enhance your
              skills or a beginner exploring a new career path, Eduratnam can
              help you begin your digital marketing learning journey. Develop
              your knowledge, explore practical strategies, and prepare to
              participate in the evolving digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses at Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Master the art of online excellence with courses designed to
            introduce learners to essential digital marketing strategies,
            tools, and techniques. Whether you are a beginner or an experienced
            professional, explore learning areas that match your interests and
            goals.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white shadow-lg md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4b]">
              Start Learning Today
            </p>
            <h3 className="mb-4 text-2xl font-bold md:text-3xl">
              Transform Your Digital Presence
            </h3>
            <p className="max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Explore digital marketing courses that go beyond basic theory
              and introduce practical concepts, useful tools, and
              industry-relevant knowledge. Take the next step toward your
              learning and career goals with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Discover Your Digital Potential */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Your Digital Future"
            title="Discover Your Digital Potential"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing offers opportunities to work with businesses,
            brands, and online communities. Building a clear understanding of
            its major channels can help you explore different professional
            interests and develop a foundation for continued learning.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {discovery.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Skills That Move You Forward
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From understanding search engines to planning social media
              campaigns and measuring marketing performance, develop a broader
              perspective on how digital marketing supports modern businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Eduratnam Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="How We Teach"
            title="Eduratnam's Approach to Digital Marketing Training in Andhra Pradesh"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond simply sharing information.
            We aim to create a learning environment that encourages creativity,
            innovation, and practical skill development. Our training approach
            combines relevant knowledge with activities that help learners
            understand the changing digital marketing landscape.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {approach.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#d69b35] text-lg font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.9] text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69b35] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Enroll in Eduratnam's digital marketing training in Andhra
              Pradesh and explore a learning experience that brings together
              industry knowledge, practical activities, and an understanding
              of the local business environment. Whether you are a professional
              looking to upskill or an aspiring marketer, take your first step
              toward developing the skills needed in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b]">
            Your Future Starts Here
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Take the Next Step in Your Digital Marketing Journey
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-20 bg-[#e5ad4b]" />
          <p className="mb-9 text-[15px] leading-[1.9] text-white/80">
            Build your knowledge, explore new opportunities, and learn the
            fundamentals of digital marketing with Eduratnam. Your journey
            toward digital excellence begins with the right learning experience.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b35] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
