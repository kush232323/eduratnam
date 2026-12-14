
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Learn the complete digital marketing ecosystem, from fundamental concepts to advanced strategies, with a structured curriculum covering essential marketing channels."
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through hands-on training and real-world exercises that help you understand current digital marketing practices."
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who share practical knowledge, industry insights, and guidance throughout your learning journey."
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning paths according to your existing knowledge, interests, and career goals, whether you are a beginner or an experienced professional."
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply concepts through projects, case studies, campaign exercises, and practical assignments to build confidence in using digital marketing tools."
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career guidance, resume preparation support, mock interview practice, and professional development assistance."
  },
  {
    title: "Learning Environment",
    description:
      "Learn in a collaborative environment designed to encourage creativity, teamwork, discussion, and practical skill development."
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online learning options and flexible schedules to make digital marketing education easier to manage alongside other commitments."
  },
  {
    title: "Practical Learning Experience",
    description:
      "Build your understanding through structured learning activities, practical exercises, and opportunities to work on digital marketing assignments."
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Explore updated learning materials and current digital marketing practices to stay informed about changes in the online marketing landscape."
  }
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding its major channels, strategies, terminology, and industry best practices."
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn website optimization, keyword research, on-page SEO, technical SEO fundamentals, link-building concepts, and SEO-friendly content creation."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising campaigns, audience targeting, keyword selection, ad creation, budget management, and campaign performance optimization."
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, campaign creation, and performance measurement."
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content planning, storytelling, content creation, distribution, and optimization skills to connect with target audiences."
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn email campaign planning, audience segmentation, engaging email creation, automation concepts, and campaign analytics."
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, important performance indicators, data interpretation, and data-driven marketing decisions."
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore product promotion, e-commerce SEO, online advertising, product listings, customer journeys, and conversion optimization."
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Learn mobile-friendly marketing, app promotion concepts, responsive design principles, and strategies for reaching mobile audiences."
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced campaign planning, marketing strategy, emerging trends, performance optimization, and integrated digital marketing techniques."
  }
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Learn by doing through practical projects, real-world examples, campaign exercises, and case studies that connect theory with actual marketing activities."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study topics that reflect current digital marketing practices, technologies, platforms, and commonly used marketing tools."
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors and benefit from their practical insights, explanations, and guidance on digital marketing concepts."
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning path that suits your knowledge level and professional goals, from beginner-level concepts to more advanced topics."
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Track your progress through assessments, quizzes, assignments, and feedback that help identify areas for improvement."
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, collaborative activities, workshops, and group exercises that encourage active learning."
  },
  {
    title: "Career-Focused Support",
    description:
      "Develop career readiness through resume guidance, interview preparation, professional development, and available networking opportunities."
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options to balance your education with personal and professional responsibilities."
  },
  {
    title: "Community and Networking",
    description:
      "Connect with fellow learners and professionals through available learning communities and networking activities."
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Build an adaptable mindset by exploring changing digital platforms, marketing trends, tools, and innovative strategies."
  }
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 rounded-full bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-extrabold text-amber-500">
      {String(number).padStart(2, "0")}
    </span>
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

const BestDigitalMarketingCoursesAssam = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Assam
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your destination for the best digital marketing
              courses in Assam. We are committed to helping learners develop
              the skills and knowledge needed to understand and work in the
              evolving digital marketing industry.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, entrepreneur, student, or working
              professional, our learning programs introduce you to important
              digital marketing concepts and practical techniques.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-[3px] border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing courses"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-amber-300">
                Build Your Digital Skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Learn Digital Marketing with Eduratnam"
          />

          <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in supporting individuals and
            businesses as they explore the digital marketing world. Our
            learning programs are designed to introduce essential strategies,
            practical skills, and knowledge relevant to different learning
            goals.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            Our approach combines expert guidance, practical exercises,
            industry-focused topics, and career development support to help
            learners build a strong understanding of digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Expert Guidance
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Learn from experienced instructors and explore practical
                insights, marketing techniques, and current digital trends.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Practical Learning
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Strengthen your understanding through projects, case studies,
                simulations, and practical assignments.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Industry-Relevant Skills
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Explore SEO, SEM, social media marketing, content marketing,
                email marketing, analytics, and other important disciplines.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Career Development
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Improve your professional readiness with available career
                guidance, resume support, interview practice, and networking
                opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Courses?"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program can make a difference in
            building your digital marketing knowledge. Eduratnam focuses on
            practical education, expert guidance, flexible learning, and
            professional development.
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

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Start Your Digital Marketing Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Develop useful skills, explore different marketing channels,
              and build the confidence to work on digital marketing projects.
              Choose a learning path that matches your interests and goals.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Assam"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing subjects designed to help
            beginners and experienced learners understand important online
            marketing channels and techniques.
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

          <div className="mt-10 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Find the Right Course for Your Goals
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From digital marketing fundamentals to advanced campaign
              strategies, explore the topics that match your interests.
              Practice your knowledge and gradually develop a broader
              understanding of the digital marketing industry.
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
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that effective digital marketing
            education goes beyond traditional classroom learning. Our
            approach combines practical activities, updated learning
            materials, instructor guidance, and career-focused development
            to help learners build useful skills.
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

          <div className="mt-10 rounded-sm bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Skills for the Digital Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with changing platforms,
              technologies, and audience expectations. Our learning approach
              encourages curiosity, adaptability, continuous improvement,
              and practical application so you can keep developing your
              knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Your Digital Journey Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Take the First Step Towards Digital Marketing Excellence
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Whether you are a student, entrepreneur, beginner, or working
            professional, Eduratnam can help you explore digital marketing
            concepts and develop practical knowledge. Start learning,
            strengthen your skills, and prepare for new opportunities in the
            digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestDigitalMarketingCoursesAssam;
