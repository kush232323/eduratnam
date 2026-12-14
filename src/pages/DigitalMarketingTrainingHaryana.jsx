
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical insights, industry knowledge, and real-world examples.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, PPC advertising, email marketing, content marketing, analytics, and other essential digital marketing topics.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Follow a learning approach that considers different experience levels, learning styles, interests, and individual goals.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Experience a learning environment supported by technology and online learning resources designed to make training engaging and accessible.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get career guidance, resume preparation support, interview practice, and placement assistance subject to available opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start with the core principles of digital marketing. Understand SEO, social media marketing, email marketing, content creation, and important digital channels.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, website optimization, and commonly used SEO tools.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Understand how to create social media campaigns, plan engaging content, build an online presence, and connect with audiences across platforms such as Facebook, Instagram, and LinkedIn.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Explore paid advertising through platforms such as Google Ads. Learn campaign setup, keyword selection, ad copywriting, budget management, and performance optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Develop skills in email list building, audience segmentation, personalized messaging, campaign creation, and email performance analysis.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Learn how to plan and create useful content, including blog posts, articles, infographics, and video content that connects with target audiences.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, campaign reporting, user behaviour, performance measurement, and how to use data to improve marketing strategies.",
  },
];

const approach = [
  {
    title: "Curriculum for Haryana's Business Landscape",
    description:
      "Explore digital marketing concepts through examples and learning activities relevant to different business needs, from small businesses to emerging startups.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions, practical exercises, and collaborative activities that make learning more engaging.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Study practical business examples and marketing campaigns to understand how digital strategies can be planned, implemented, and evaluated.",
  },
  {
    title: "Expert Guidance and Industry Perspectives",
    description:
      "Learn from experienced instructors and gain insights into digital marketing practices, challenges, and opportunities in local and global markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply your learning through website exercises, campaign planning, content creation, and other practical digital marketing projects.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing platforms, marketing tools, technologies, and emerging strategies through ongoing learning resources.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and digital marketing enthusiasts to exchange ideas, collaborate, and develop professional relationships.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99b32]/50 text-sm font-bold text-[#c58a25] transition group-hover:bg-[#d99b32] group-hover:text-white">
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
}

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b32] bg-white p-6 shadow-[0_5px_25px_rgba(15,40,65,0.05)]">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingTrainingHaryana() {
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
        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a33a]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Training In Haryana
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a learning
              destination for comprehensive and practical digital marketing
              training in Haryana. Our mission is to empower individuals with
              the knowledge and skills needed to grow in the dynamic world of
              digital marketing.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              In today's digital environment, an effective online presence is
              important for businesses and professionals. Understanding
              digital marketing strategies can help you reach audiences,
              communicate value, and explore new opportunities.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve your
              skills or a beginner exploring a new career path, Eduratnam
              provides learning opportunities to support your digital
              marketing journey.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital marketing training at Eduratnam"
              className="relative z-10 h-[390px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e2a53d]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">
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
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. As businesses increasingly use online
            platforms to connect with customers, digital marketing knowledge
            has become valuable for professionals, entrepreneurs, and
            aspiring marketers. Our training focuses on developing a clear
            understanding of digital channels and practical marketing
            techniques.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Practical Knowledge"
              description="Understand digital marketing concepts through practical exercises, campaign examples, projects, and case studies."
            />
            <InfoCard
              title="Industry-Relevant Training"
              description="Explore essential topics such as SEO, social media marketing, paid advertising, email marketing, content marketing, and analytics."
            />
            <InfoCard
              title="Learning for Every Stage"
              description="Build foundational knowledge as a beginner or strengthen your existing skills as a working professional."
            />
            <InfoCard
              title="Career Development"
              description="Prepare for professional opportunities with career guidance, resume support, interview practice, and placement assistance based on available opportunities."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-[#173957] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-white">
              Join Eduratnam and Grow Your Digital Skills
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Choose a learning journey that matches your interests and
              professional goals. Develop your understanding of online
              marketing, gain practical exposure, and take steps towards
              building your future in the digital industry.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Our Digital Marketing Training in Haryana?"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right training program can help you build a strong
            foundation and develop useful digital marketing capabilities.
            Explore the key features of learning with Eduratnam.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Learning with a Clear Goal
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you want to improve your marketing knowledge, promote a
              business, or explore a career in digital marketing, structured
              learning and consistent practice can help you move forward.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Digital Marketing Courses at Eduratnam"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            The digital marketing industry is dynamic and constantly
            developing. Our learning areas are designed to introduce you to
            important strategies, tools, and techniques. Whether you are a
            beginner or an experienced professional, explore topics that
            support your learning goals.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Digital Knowledge
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              From SEO and social media to paid advertising, content creation,
              email campaigns, and analytics, these learning areas introduce
              you to the skills used across different digital marketing
              activities. Build your knowledge through structured lessons
              and practical application.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Training Approach"
            title="Eduratnam's Approach to Digital Marketing Training in Haryana"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            learning. We aim to create a learning environment that encourages
            creativity, innovation, collaboration, and practical skill
            development. Our training approach connects digital marketing
            concepts with activities that help learners understand their
            real-world applications.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on Your Digital Marketing Journey with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Experience a learning approach that combines practical
              activities, industry knowledge, and continuous development.
              Whether you are a professional looking to upskill or an
              aspiring marketer, build the confidence and understanding
              needed to navigate the changing digital marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a33a]">
            Your Digital Future Starts Here
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Take the Next Step with Digital Marketing Training in Haryana
          </h2>
          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d99b32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Don't just follow trends — learn how to understand and apply
            digital marketing strategies. Choose Eduratnam to develop your
            skills, explore new opportunities, and move towards your digital
            marketing goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
