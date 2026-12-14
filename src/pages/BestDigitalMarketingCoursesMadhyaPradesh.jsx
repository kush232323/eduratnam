
import React from "react";

const aboutFeatures = [
  {
    title: "Expert-Led Training",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and strategies based on real-world experience.",
  },
  {
    title: "Practical Learning Experience",
    description:
      "Develop your skills through hands-on projects, case studies, practical assignments, and marketing exercises that help connect theory with real applications.",
  },
  {
    title: "Industry-Focused Curriculum",
    description:
      "Explore digital marketing topics designed around industry requirements, whether you are a beginner or an experienced professional looking to improve your skills.",
  },
  {
    title: "In-Demand Digital Skills",
    description:
      "Build knowledge in SEO, SEM, social media marketing, content marketing, analytics, and other important digital marketing disciplines.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career guidance, resume-building assistance, mock interview preparation, and support in exploring professional opportunities.",
  },
  {
    title: "Learning for Different Goals",
    description:
      "Whether you are an entrepreneur, student, job seeker, or working professional, explore learning opportunities that support your digital marketing goals.",
  },
];

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore a broad range of digital marketing topics, from fundamental concepts to advanced strategies, to develop a well-rounded understanding of online marketing.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge of digital marketing tools, techniques, and strategies that are useful in modern business and marketing environments.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical knowledge, professional insights, and real-world examples into the learning environment.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning topics and programs that match your current knowledge, skill level, interests, and professional aspirations.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through projects, case studies, simulations, and hands-on activities based on common marketing situations.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get assistance with resume preparation, interview practice, career planning, and guidance for exploring digital marketing opportunities.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn through available classroom or online learning options and use the learning resources and practical activities provided as part of your course.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and flexible learning options that help you manage your education alongside your personal and professional responsibilities.",
  },
  {
    title: "Learner Community",
    description:
      "Connect with fellow learners and professionals, share ideas, participate in discussions, and develop useful professional relationships.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Develop your knowledge with learning content that aims to reflect changing digital marketing practices, tools, and industry developments.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand important online channels, marketing concepts, strategies, and industry practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, website optimization, on-page SEO, off-page SEO, and technical SEO fundamentals to improve organic search visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising, campaign planning, audience targeting, bidding strategies, ad optimization, and performance measurement.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and social media advertising techniques.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content creation and storytelling skills. Learn how to plan, create, and distribute engaging content for different digital platforms.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, subscriber management, audience segmentation, engaging email content, and campaign analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to track campaign performance, understand important marketing metrics, interpret analytics reports, and make informed decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer engagement, conversion improvement, and e-commerce marketing techniques.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-friendly marketing, mobile audience behavior, responsive content, and strategies for reaching customers on mobile devices.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, campaign optimization, emerging trends, and strategic approaches to strengthen your existing digital marketing knowledge.",
  },
];

const ourApproach = [
  {
    title: "Practical Learning First",
    description:
      "We emphasize hands-on learning through projects, case studies, and real-world marketing exercises that help you apply concepts in practical situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our learning content focuses on important digital marketing topics, current tools, evolving trends, and practices used across the industry.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical knowledge, professional insights, and guidance throughout your learning journey.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Our learning approach supports different skill levels and career goals, helping beginners and experienced professionals focus on relevant topics.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Regular learning activities, assessments, and constructive feedback help you understand your progress and identify areas for improvement.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, collaborative activities, practical assignments, and workshops that encourage active learning and knowledge sharing.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Get career guidance, resume-building support, interview preparation, and assistance in understanding digital marketing career opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and flexible learning formats that help you balance your digital marketing education with other commitments.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with other learners and professionals through available learning communities and networking opportunities.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Develop an understanding of changing digital marketing practices and emerging technologies to keep your knowledge relevant.",
  },
];

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69a32]" />
    {description && (
      <p className="mt-5 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    )}
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a32]">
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
  <div className="border-l-[3px] border-[#d69a32] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const BestDigitalMarketingCoursesMadhyaPradesh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[180px] items-center justify-center overflow-hidden bg-[#071b2b] px-5 py-12 sm:min-h-[210px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e3aa48]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Madhya Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your learning destination for the best digital
              marketing courses in Madhya Pradesh. We understand the
              constantly evolving nature of digital marketing and focus on
              helping individuals develop the skills and knowledge needed
              to grow in this competitive industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are an entrepreneur looking to improve your online
              presence, a student starting your career, or a professional
              planning to upgrade your skills, our courses cover important
              digital marketing concepts and practical applications.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d69a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best digital marketing courses at Eduratnam"
              className="relative z-10 h-[340px] w-full object-cover shadow-lg sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e3aa48]">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam Education</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Learn and Grow with Eduratnam"
            description="At Eduratnam, we aim to empower individuals and businesses with relevant digital marketing knowledge. Our courses combine practical learning, expert guidance, and a curriculum designed to support different learning needs and career aspirations."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFeatures.map((item, index) => (
              <InfoCard
                key={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Unlock New Opportunities in the Digital World
            </h3>
            <p className="text-[15px] leading-[1.95] text-white/85">
              Embark on a learning journey with Eduratnam and develop the
              knowledge needed to explore digital marketing opportunities.
              Whether you want to promote your business or pursue a new
              professional direction, our courses can help you build a
              foundation for your goals.
            </p>
            <p className="mt-4 font-bold text-[#e3aa48]">
              Join Eduratnam and Take the First Step Towards Digital Excellence!
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam?"
            description="Discover the features that make Eduratnam a learning destination for individuals who want to develop digital marketing knowledge, gain practical experience, and prepare for opportunities in the digital industry."
          />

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
              Choose a Learning Experience That Supports Your Goals
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From comprehensive course content to practical training and
              career guidance, Eduratnam focuses on helping learners develop
              useful skills and confidence. Build your knowledge and take
              meaningful steps towards your digital marketing aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* Our Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Madhya Pradesh"
            description="Explore different digital marketing learning areas at Eduratnam. Each course focuses on important skills and practical knowledge to help you understand the strategies used in today's online marketing environment."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((item, index) => (
              <div
                key={index}
                className="border-l-[3px] border-[#d69a32] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <p className="mb-4 text-2xl font-bold text-[#d69a32]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Develop Skills Across Digital Marketing Disciplines
            </h3>
            <p className="text-[15px] leading-[1.95] text-white/85">
              From SEO and paid advertising to social media, content
              marketing, and analytics, explore the different areas of
              digital marketing with Eduratnam. Choose learning opportunities
              that match your interests and work towards strengthening your
              professional knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Education"
            description="At Eduratnam, effective digital marketing education goes beyond traditional learning. Our approach focuses on practical knowledge, expert instruction, continuous improvement, and career-focused support."
          />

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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Confidence Through Practical Learning
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach is designed to help you develop digital marketing
              knowledge, practice important techniques, and understand
              changing industry requirements. Join Eduratnam for a learning
              experience focused on your growth and professional development.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e3aa48]">
            Start Your Digital Journey
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Become a Confident Digital Marketer with Eduratnam
          </h2>

          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d69a32]" />

          <p className="mb-8 text-[15px] leading-[1.95] text-white/80">
            Elevate your skills, strengthen your knowledge, and explore new
            career possibilities with Eduratnam. Discover our digital
            marketing courses in Madhya Pradesh and take the next step
            towards your professional goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestDigitalMarketingCoursesMadhyaPradesh;
