
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore a broad range of digital marketing topics, from foundational concepts to advanced strategies, including SEO, SEM, social media marketing, content marketing, and analytics.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through assignments and real-world marketing exercises that help you understand current digital marketing practices.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing instructors who bring practical knowledge, industry insights, and professional guidance into the learning environment.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning paths according to your current knowledge, interests, skill level, and career aspirations.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through hands-on projects, case studies, simulations, and practical marketing activities.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career guidance, resume-building support, interview preparation, and placement assistance to explore professional opportunities.",
  },
  {
    title: "Learning Facilities",
    description:
      "Learn through available educational resources and learning facilities designed to support collaboration, creativity, and skill development.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online learning and flexible study options that can help you balance education with your personal and professional commitments.",
  },
  {
    title: "Alumni and Learner Community",
    description:
      "Connect with fellow learners and alumni, exchange knowledge, and explore networking opportunities within the digital marketing community.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay familiar with evolving digital marketing trends, tools, technologies, and strategies through ongoing learning opportunities.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding key channels, marketing strategies, important terminology, and online business promotion.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, and content optimization techniques to improve website visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising campaigns, keyword targeting, ad creation, campaign optimization, and budget management across advertising platforms.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and social media advertising.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content strategies, learn storytelling techniques, and understand how to create and distribute useful content for target audiences.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn email campaign planning, subscriber management, audience segmentation, email content creation, and performance measurement.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, performance indicators, traffic analysis, and data-driven marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer engagement, and conversion-focused e-commerce marketing techniques.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-friendly marketing, mobile audience behavior, app promotion fundamentals, and strategies for reaching mobile users.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, emerging trends, campaign strategies, and practical approaches to improve your digital marketing knowledge.",
  },
];

const learningApproach = [
  {
    title: "Practical Learning First",
    description:
      "Apply your knowledge through hands-on assignments, real-world projects, simulations, and case studies that connect theory with practical marketing activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through course content designed around relevant digital marketing trends, tools, technologies, and industry practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain practical insights and guidance from instructors with knowledge and experience in the digital marketing field.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning journey suited to your skill level, interests, and career goals, whether you are a beginner or an experienced professional.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Track your learning progress through assessments, quizzes, assignments, and constructive feedback.",
  },
  {
    title: "Interactive Classroom Environment",
    description:
      "Participate in discussions, workshops, group activities, and collaborative learning exercises.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Prepare for professional opportunities with resume guidance, mock interview practice, career advice, and placement assistance.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options to make digital marketing education easier to manage alongside your routine.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with students, alumni, and digital marketing professionals to exchange ideas and develop professional relationships.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Build an adaptable mindset by learning about emerging digital marketing technologies, changing trends, and new marketing approaches.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d99a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d99a35]">
        {String(number).padStart(2, "0")}
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function InfoCard({ title, description }) {
  return (
    <div className="border-l-[3px] border-[#d99a35] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function BestDigitalMarketingCoursesGujarat() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5aa49]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Gujarat
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your learning destination for digital marketing
              courses in Gujarat. We understand the dynamic nature of the
              digital world and aim to equip learners with relevant skills
              and knowledge.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a beginner, entrepreneur, student, or
              experienced professional, our courses help you explore
              digital marketing disciplines and understand their practical
              applications in today's competitive environment.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best digital marketing courses at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Your Digital Marketing Journey"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we aim to empower individuals and businesses
            through practical digital marketing education. Our courses
            combine essential concepts with hands-on learning activities
            to help learners build their knowledge and develop useful
            professional skills.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoCard
              title="Expert-Led Learning"
              description="Learn from instructors with digital marketing knowledge and practical experience. Understand industry concepts through examples, guidance, and interactive learning."
            />
            <InfoCard
              title="Practical Experience"
              description="Strengthen your understanding through projects, case studies, marketing exercises, and simulations based on real-world scenarios."
            />
            <InfoCard
              title="Industry-Focused Skills"
              description="Explore SEO, SEM, social media marketing, content marketing, analytics, and other important digital marketing disciplines."
            />
            <InfoCard
              title="Career Development Support"
              description="Access career guidance, resume preparation support, mock interviews, and placement assistance to help you explore professional opportunities."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d99a35] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Skills for a Changing Digital World
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Begin your learning journey with Eduratnam and develop an
              understanding of digital marketing strategies, tools, and
              techniques. Prepare to explore new opportunities in the
              growing digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Eduratnam for Digital Marketing Courses in Gujarat?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            We focus on a balanced learning experience that combines
            comprehensive course content, practical activities, expert
            guidance, and career development support.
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

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Elevate Your Digital Marketing Skills
            </h3>
            <p className="text-[15px] leading-[2] text-gray-200">
              Choose a learning experience that encourages practical
              knowledge, creativity, and continuous improvement. Develop
              your confidence and prepare to navigate the changing world
              of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Our Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Our Best Digital Marketing Courses in Gujarat"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Explore different digital marketing learning areas designed
            to help you understand online marketing channels, improve
            practical skills, and develop knowledge for professional
            growth.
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

          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Find the Right Learning Path
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you want to understand the fundamentals or explore
              specialized marketing areas, Eduratnam offers learning
              opportunities to help you build your digital marketing
              knowledge step by step.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, effective digital marketing education goes beyond
            traditional classroom learning. Our approach focuses on
            practical activities, industry-relevant knowledge, expert
            instruction, and continuous learning.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Learn, Adapt, and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[2] text-gray-200">
              Develop the knowledge, practical skills, and confidence
              needed to explore the competitive world of digital
              marketing. Keep learning and adapting as the digital
              industry continues to evolve.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5aa49]">
            Your Success Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Join Eduratnam and Shape Your Digital Future!
          </h2>

          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step towards your digital marketing goals.
            Explore our courses, develop practical knowledge, and prepare
            yourself for opportunities in the evolving digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
