
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore the complete spectrum of digital marketing, from fundamental concepts to advanced strategies. Develop a broad understanding of important marketing channels, tools, and industry practices.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge of in-demand digital marketing skills through assignments, projects, and real-world examples that help you understand industry requirements.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who share their practical knowledge, industry insights, and guidance to help you understand the changing digital marketing landscape.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Explore learning options suited to different experience levels and career goals, whether you are a beginner or a professional looking to strengthen your digital marketing knowledge.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply your knowledge through hands-on projects, case studies, and practical activities that help build confidence in real-world digital marketing tasks.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Access career-oriented guidance, resume preparation support, interview practice, and available networking opportunities to help you prepare for professional opportunities.",
  },
  {
    title: "Learning Facilities",
    description:
      "Explore the learning environment and resources provided by Eduratnam to support your digital marketing education, collaboration, and practical learning activities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available learning formats and schedules, including online learning options, to fit your education around your personal and professional commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Become part of a learning environment where students can exchange ideas, share experiences, and develop their understanding of digital marketing.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep developing your skills with learning content that addresses changing digital marketing trends, technologies, tools, and industry practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand key channels, basic strategies, marketing terminology, and industry best practices. This course is suitable for beginners exploring the digital marketing field.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, website optimization, SEO-friendly content creation, technical SEO fundamentals, and strategies to improve organic search visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising campaign creation, audience targeting, ad optimization, budgeting, and performance measurement across platforms such as Google Ads and Bing Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, community management, and campaign strategies for building brand awareness.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content planning, storytelling, writing, and distribution skills. Learn how to create useful and engaging content that connects with your target audience.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn email campaign planning, subscriber management, engaging email content, campaign optimization, and performance analysis.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand digital marketing metrics, campaign tracking, analytics reports, and data-driven decision-making to evaluate and improve marketing performance.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer acquisition, conversion improvement, and marketing strategies for e-commerce businesses.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-friendly marketing, responsive experiences, app promotion concepts, and strategies for reaching audiences through mobile devices.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, campaign planning, emerging trends, performance optimization, and strategies to strengthen your existing digital marketing knowledge.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "We emphasize learning by doing. Practical projects, case studies, and real-world examples help learners understand how digital marketing concepts can be applied to business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our learning content covers important digital marketing topics and aims to address changing trends, technologies, and commonly used industry practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with practical knowledge who can explain digital marketing concepts, share insights, and guide learners through important topics.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Learning options are designed to support different experience levels and learning goals, from foundational digital marketing knowledge to more specialized topics.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Assessments, assignments, and feedback activities can help learners review their progress, identify areas for improvement, and strengthen their understanding.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, collaborative activities, and practical learning sessions that encourage interaction and a better understanding of marketing concepts.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Explore career guidance, resume preparation, interview practice, and available professional development support as part of your learning journey.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Available learning formats and schedules help students manage their education alongside personal responsibilities, work, and other commitments.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with fellow learners and participate in available community activities to exchange ideas and build professional connections.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Develop an adaptable learning mindset by exploring new marketing approaches, emerging technologies, and changing digital industry practices.",
  },
];

const aboutFeatures = [
  {
    title: "Expert Guidance",
    description:
      "Learn from experienced instructors who bring practical knowledge and industry insights into the digital marketing learning experience.",
  },
  {
    title: "Practical Learning",
    description:
      "Understand digital marketing through hands-on projects, case studies, assignments, and practical examples.",
  },
  {
    title: "Industry-Relevant Courses",
    description:
      "Explore essential areas such as SEO, SEM, social media marketing, content marketing, analytics, and online advertising.",
  },
  {
    title: "Skills Development",
    description:
      "Build a better understanding of digital marketing strategies, platforms, tools, and techniques used in online business promotion.",
  },
  {
    title: "Career Guidance",
    description:
      "Get access to available career-oriented guidance, resume support, interview preparation, and professional development resources.",
  },
  {
    title: "Learning for Different Goals",
    description:
      "Explore digital marketing learning opportunities whether you are a beginner, entrepreneur, student, or working professional.",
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

const BestDigitalMarketingCoursesMaharashtra = () => {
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
            Best Digital Marketing Courses in Maharashtra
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
              Unlock the limitless potential of the digital landscape with
              <strong className="text-[#173957]"> Eduratnam</strong>, your
              destination for the best digital marketing courses in
              Maharashtra. We understand the dynamic nature of the digital
              world and aim to equip learners with the knowledge and skills
              needed to understand and succeed in this evolving industry.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, entrepreneur, student, or working
              professional, our digital marketing learning programs cover
              essential concepts and practical areas to support your
              learning goals.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore digital marketing with Eduratnam and take a step
              towards developing skills that can help you navigate the
              opportunities of the online world.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best digital marketing courses at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-lg sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold uppercase tracking-[2px] text-white shadow-lg">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="About Us"
            title="Discover Digital Marketing Learning with Eduratnam"
          />

          <p className="mb-5 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in supporting learners who want to
            develop their knowledge in the digital marketing field. Our
            mission is to help individuals and businesses understand
            essential digital marketing strategies through structured
            learning and practical activities.
          </p>

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our courses cover a wide range of topics and are designed for
            different learning needs. By combining theoretical concepts
            with practical examples, we aim to help students understand how
            digital marketing works in real business environments.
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

          <div className="mt-10 border-l-4 border-[#d49a36] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to strengthen your professional skills,
              understand online business promotion, or explore a new career
              direction, Eduratnam provides learning opportunities to help
              you take the next step.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Courses?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on providing a learning experience that
            combines relevant course content, practical understanding,
            instructor guidance, and career-oriented support. Explore the
            features that make our digital marketing learning approach
            valuable.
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
            label="Our Courses"
            title="Explore Our Best Digital Marketing Courses in Maharashtra"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam offers learning opportunities across important areas
            of digital marketing. Explore the following courses and develop
            your understanding of the strategies, tools, and techniques
            used in the digital industry.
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
              Find the Right Digital Marketing Learning Path
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From digital marketing fundamentals to SEO, PPC advertising,
              social media, content marketing, and analytics, explore
              subjects that match your interests and learning objectives.
              Build your knowledge step by step with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            label="Our Approach"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that effective digital marketing
            education goes beyond traditional classroom learning. Our
            approach focuses on practical understanding, relevant course
            content, expert guidance, and continuous skill development.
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
              Learn, Adapt, and Grow in the Digital World
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Digital marketing continues to evolve with new platforms,
              technologies, and customer expectations. Our learning
              approach encourages students to develop practical knowledge,
              stay curious, and build the confidence to explore new
              opportunities in the digital landscape.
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
            Start Your Journey
          </p>
          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the First Step Towards Digital Marketing Excellence!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d49a36]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore the best digital marketing courses in Maharashtra
            with Eduratnam. Develop practical knowledge, strengthen your
            skills, and prepare to navigate the opportunities of the
            ever-changing digital marketing industry.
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

export default BestDigitalMarketingCoursesMaharashtra;
