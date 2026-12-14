
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Learn the complete spectrum of digital marketing, from fundamental concepts to advanced strategies and industry best practices.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through hands-on training and real-world projects that prepare you for digital marketing challenges.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals who share practical knowledge, industry insights, and guidance.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning paths according to your existing knowledge, interests, skill level, and career goals.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply your knowledge through projects, case studies, campaign exercises, and practical assignments.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career guidance, resume-building assistance, interview preparation, and opportunities to build professional connections.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn in a supportive environment that encourages creativity, collaboration, discussion, and innovation.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore flexible learning options, including online learning and part-time schedules, subject to availability.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners, alumni, and digital marketing professionals to exchange knowledge and experiences.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay informed about changing digital marketing trends, tools, technologies, and industry practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand key channels, marketing strategies, online business promotion, and industry best practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn website optimization, keyword research, technical SEO, on-page SEO, off-page SEO, and content optimization techniques.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising, campaign creation, audience targeting, budget management, and performance optimization using advertising platforms.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, campaign management, and performance analysis.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Learn content planning, storytelling, content creation, distribution, and strategies for reaching the right audience.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, engaging email creation, audience segmentation, automation concepts, and campaign analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn to measure campaign performance, understand website traffic, analyze marketing data, and make informed decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer acquisition, and conversion improvement strategies.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-first marketing, mobile-friendly experiences, app promotion, and location-based marketing concepts.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced strategies, emerging trends, campaign optimization, and practical approaches for experienced marketers.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Apply concepts through hands-on projects, real-world simulations, and case studies that help develop practical marketing skills.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study topics that reflect changing digital marketing trends, technologies, tools, and current industry practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain insights from experienced instructors who bring practical knowledge and real-world perspectives into learning.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning path suited to your knowledge level and goals, whether you are a beginner or an experienced professional.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Improve your understanding through assessments, quizzes, practical activities, and constructive feedback.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, group activities, workshops, and collaborative projects to strengthen your understanding.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Prepare for professional opportunities with resume guidance, interview preparation, and career-focused assistance.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Balance your education with other responsibilities through available online and part-time learning options.",
  },
  {
    title: "Community and Networking",
    description:
      "Build connections with fellow students, alumni, and professionals through learning communities and networking activities.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Develop the ability to adapt to new platforms, technologies, and changing digital marketing practices.",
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

const BestDigitalMarketingCoursesGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO */}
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
            Best Digital Marketing Courses In Goa
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a35]" />
        </div>
      </section>

      {/* INTRO */}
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
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your destination for the best digital marketing
              courses in Goa.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              We understand the dynamic nature of the digital world and aim to
              equip learners with the knowledge and practical skills needed to
              grow in this evolving industry.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-4 border-l-4 border-[#d69a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing courses"
              className="relative z-10 h-[330px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 right-0 z-20 bg-[#173957] px-7 py-4 text-sm font-semibold tracking-wide text-white">
              Learn. Practice. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Building Your Future in Digital Marketing"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in helping individuals and businesses
            develop their digital marketing capabilities. Our courses are
            designed to address different learning needs, from beginners
            exploring the field to professionals looking to improve their
            existing skills.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Learn from Industry Experience",
                description:
                  "Our courses are designed around practical digital marketing knowledge, industry insights, and techniques that learners can explore and apply.",
              },
              {
                title: "Learning by Doing",
                description:
                  "Hands-on activities, real-world projects, case studies, and simulations help connect theoretical knowledge with practical applications.",
              },
              {
                title: "Skills for a Changing Industry",
                description:
                  "Explore SEO, SEM, social media marketing, content marketing, analytics, and other important areas of digital marketing.",
              },
              {
                title: "Career Development",
                description:
                  "Get access to career guidance, resume-building assistance, interview preparation, and professional networking opportunities.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d69a35] bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="mb-3 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-[15px] leading-[1.95] text-gray-600">
            Whether you are an entrepreneur aiming to improve your online
            presence or a professional exploring a career change, Eduratnam
            provides learning opportunities to help you move towards your
            digital marketing goals.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="What Makes Our Digital Marketing Courses Different?"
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
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for a learning experience focused on practical
              knowledge, skill development, and career growth. Elevate your
              skills and become a confident digital marketing professional.
            </p>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Goa"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing learning areas designed to
            develop your understanding of online marketing channels,
            advertising, content, analytics, and business growth strategies.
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
              Develop Skills That Move You Forward
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Each learning area focuses on practical skills, digital
              marketing concepts, and industry knowledge. Whether you are
              starting from the basics or looking to expand your expertise,
              explore the learning path that matches your goals.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, effective digital marketing education goes beyond
            traditional classroom learning. Our approach focuses on practical
            activities, relevant knowledge, continuous improvement, and
            career-focused development.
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
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with new technologies,
              platforms, and customer expectations. Our learning approach
              encourages adaptability, creativity, and continuous development
              so you can build skills for the changing digital landscape.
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
            Your Digital Journey Starts Here
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Become a Confident Digital Marketer with Eduratnam
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d69a35]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Choose Eduratnam for an engaging digital marketing learning
            experience. Develop practical skills, explore new opportunities,
            and take your next step towards a rewarding digital future.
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

export default BestDigitalMarketingCoursesGoa;
