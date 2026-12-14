
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry knowledge, real-world insights, and useful strategies to the learning environment.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important digital marketing areas, including Search Engine Optimization (SEO), Social Media Marketing (SMM), PPC advertising, email marketing, content marketing, and analytics.",
  },
  {
    title: "Personalized Learning Experience",
    description:
      "Our learning programs are designed to accommodate different experience levels, learning preferences, and individual career goals.",
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Learn in an environment designed to support interaction, practical activities, and collaboration through available classroom and online learning facilities.",
  },
  {
    title: "Career and Placement Guidance",
    description:
      "Get career-oriented assistance through resume preparation, interview guidance, professional development, and information about relevant career opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Start your digital marketing journey by understanding the core principles of online marketing. Explore SEO, social media marketing, email marketing, content creation, and important digital channels.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how search engines work and learn keyword research, on-page SEO, off-page optimization, technical SEO concepts, and commonly used SEO tools.",
  },
  {
    title: "Social Media Marketing (SMM) Strategies",
    description:
      "Explore social media platforms such as Facebook, Instagram, X, and LinkedIn. Learn content planning, audience engagement, campaign management, and social media performance analysis.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising Excellence",
    description:
      "Learn paid advertising concepts through platforms such as Google Ads and Microsoft Advertising. Understand keyword selection, campaign creation, ad copywriting, budget planning, and optimization.",
  },
  {
    title: "Email Marketing Strategies",
    description:
      "Develop email marketing skills through list building, audience segmentation, personalized messaging, campaign planning, and performance analytics.",
  },
  {
    title: "Content Marketing for Impact",
    description:
      "Explore blog writing, infographics, video content, storytelling, and content distribution strategies to create meaningful connections with target audiences.",
  },
  {
    title: "Analytics and Data-Driven Decision Making",
    description:
      "Understand web analytics, data interpretation, reporting, user behavior, and campaign performance measurement to make informed marketing decisions.",
  },
];

const approach = [
  {
    title: "Tailored Curriculum for Kerala's Market",
    description:
      "Our training approach considers the needs of businesses and professionals in Kerala. Explore digital marketing concepts that can be applied to local businesses, startups, and different industry sectors.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, group discussions, workshops, and hands-on activities that encourage collaboration and help strengthen your understanding of digital marketing.",
  },
  {
    title: "Industry-Relevant Case Studies",
    description:
      "Understand marketing challenges through practical case studies and examples. Explore local business campaigns and broader digital marketing strategies to develop problem-solving skills.",
  },
  {
    title: "Local Knowledge, Global Perspectives",
    description:
      "Learn digital marketing concepts with an understanding of local market requirements and wider industry practices. Explore strategies that can be adapted to different audiences and markets.",
  },
  {
    title: "Practical Application of Knowledge",
    description:
      "Apply what you learn through digital marketing exercises, campaign planning, content development, website optimization activities, and practical projects.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Digital marketing changes regularly. Develop an understanding of emerging technologies, new platforms, updated tools, and evolving marketing strategies.",
  },
  {
    title: "Community Support and Networking",
    description:
      "Connect with fellow learners and professionals through available learning and networking opportunities. Share ideas, exchange knowledge, and build professional relationships.",
  },
];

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

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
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

const DigitalMarketingTrainingKerala = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Training in Kerala
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam, a learning
              destination for comprehensive digital marketing training in
              Kerala. Our mission is to empower individuals with the skills
              and knowledge needed to understand and work confidently in the
              dynamic world of digital marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, a marketing professional, or an
              entrepreneur, our training programs help you explore important
              digital marketing channels, strategies, tools, and practical
              techniques.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Training"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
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
            title="Developing Digital Marketing Skills for the Future"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            digital marketing. In today's connected world, an effective online
            presence plays an important role in business growth and
            professional development. Understanding digital marketing has
            therefore become a valuable skill for students, entrepreneurs,
            and working professionals.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            With this vision, Eduratnam focuses on providing structured
            digital marketing training that combines essential concepts with
            practical learning. Our programs cover important areas of online
            marketing and encourage learners to understand how different
            digital channels work together.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To help learners build relevant digital marketing knowledge
                through structured lessons, practical activities, and
                guidance that supports their individual learning goals.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Philosophy
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We believe that digital marketing skills develop through a
                balance of theory, practical application, continuous learning,
                and an understanding of real-world business requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="What Makes Our Digital Marketing Training Different?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing training program can help
            you develop the knowledge and confidence required to explore
            opportunities in the digital industry. Eduratnam focuses on
            relevant course content, practical learning, and learner support.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Marketing Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to enhance your existing marketing skills or
              explore a new career direction, Eduratnam provides learning
              opportunities to help you understand the digital marketing
              landscape and develop relevant professional skills.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Marketing Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Training Programs"
            title="Digital Marketing Courses at Eduratnam"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing is a broad field with several interconnected
            disciplines. Our course topics are designed to help beginners and
            experienced professionals understand important online marketing
            techniques, tools, and strategies.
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

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Master the Art of Online Excellence
            </h3>

            <p className="text-[15px] leading-[1.95] text-white/80">
              Our digital marketing learning programs focus on practical
              knowledge and industry-relevant concepts. Explore different
              areas of digital marketing, strengthen your understanding, and
              develop skills that can support your professional growth.
              Course structure and availability may vary by program.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Training Methodology"
            title="Eduratnam's Approach to Digital Marketing Training in Kerala"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our holistic approach to digital
            marketing training. Our commitment goes beyond explaining
            concepts. We aim to create a learning environment that encourages
            creativity, practical skills, collaboration, and continuous
            professional development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Nurturing Excellence, Inspiring Success
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach combines practical learning, industry perspectives,
              local market understanding, and ongoing skill development.
              Whether you are a professional looking to upskill or an
              aspiring marketer, develop the knowledge needed to navigate
              the changing world of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Start Your Learning Journey
          </p>

          <h2 className="mb-5 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step Towards Digital Marketing Excellence
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-white/75">
            Join Eduratnam and explore the world of digital marketing through
            structured training, practical learning, and career-oriented
            guidance. Build your skills and move forward with confidence in
            the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingTrainingKerala;
