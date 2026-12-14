
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    text: "Learn from experienced digital marketing professionals who share practical insights, real-world examples, and proven strategies."
  },
  {
    title: "Cutting-Edge Curriculum",
    text: "Explore SEO, social media marketing, content marketing, analytics, and other important areas through an updated learning curriculum."
  },
  {
    title: "Interactive Learning",
    text: "Learn through video lessons, quizzes, practical exercises, and projects designed to make online learning engaging and useful."
  },
  {
    title: "Flexibility and Convenience",
    text: "Study at your own pace and according to your schedule. Online learning makes it easier for students and working professionals to manage their commitments."
  },
  {
    title: "Course Completion Certificate",
    text: "Receive a course completion certificate after successfully meeting the applicable course requirements and use it to showcase your learning."
  },
  {
    title: "Our Commitment",
    text: "Eduratnam aims to create a learning environment that encourages excellence, innovation, practical knowledge, and continuous growth."
  }
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    text: "Understand different aspects of digital marketing, including SEO, social media marketing, content creation, paid advertising, and analytics."
  },
  {
    title: "Industry-Relevant Content",
    text: "Explore current digital marketing practices, tools, and strategies to build knowledge relevant to the changing online business environment."
  },
  {
    title: "Expert Instructors",
    text: "Learn from experienced instructors and gain practical insights that help connect theoretical concepts with real marketing activities."
  },
  {
    title: "Hands-On Projects",
    text: "Apply your knowledge through practical assignments and projects based on common digital marketing scenarios."
  },
  {
    title: "Flexible Online Learning",
    text: "Access learning materials online and manage your study schedule according to your personal and professional commitments."
  },
  {
    title: "Career Development",
    text: "Build relevant digital marketing knowledge and practical skills that can support your future career development."
  }
];

const placementSupport = [
  {
    title: "Career Guidance",
    text: "Get guidance on career paths, relevant job roles, and the skills employers commonly seek in digital marketing professionals."
  },
  {
    title: "Industry Awareness",
    text: "Understand digital marketing job roles and explore available opportunities across agencies, businesses, and online companies."
  },
  {
    title: "Resume Building",
    text: "Improve your professional profile with guidance on presenting your digital marketing skills, projects, and learning experience."
  },
  {
    title: "Interview Preparation",
    text: "Prepare for interviews with guidance on common questions, practical concepts, and how to communicate your knowledge confidently."
  },
  {
    title: "Internship and Job Guidance",
    text: "Get guidance about relevant internship and job opportunities, subject to availability, eligibility, and selection by the respective organizations."
  },
  {
    title: "Continued Career Support",
    text: "Receive career-related guidance to help you plan your next steps after completing your digital marketing course."
  }
];

const approach = [
  {
    title: "Foundational Knowledge",
    text: "Build a strong understanding of digital marketing fundamentals, terminology, channels, and essential concepts before moving towards advanced topics."
  },
  {
    title: "Specialized Learning Tracks",
    text: "Explore areas such as SEO, social media marketing, content marketing, and analytics according to your interests and career goals."
  },
  {
    title: "Interactive Learning",
    text: "Use video lessons, quizzes, learning activities, and case studies to understand digital marketing concepts in an engaging way."
  },
  {
    title: "Practical Application",
    text: "Work on hands-on exercises and projects to understand how digital marketing strategies are applied in practical situations."
  },
  {
    title: "Industry-Relevant Skills",
    text: "Develop awareness of digital marketing tools, techniques, and trends through learning content that reflects the changing industry."
  },
  {
    title: "Expert-Led Instruction",
    text: "Learn through instructor guidance, practical explanations, and examples that help connect classroom concepts with real-world applications."
  },
  {
    title: "Flexibility and Convenience",
    text: "Follow a learning schedule that fits your routine and progress through online course materials at a comfortable pace."
  },
  {
    title: "Personalized Support",
    text: "Get assistance from instructors and support staff for learning-related questions and guidance throughout your course."
  },
  {
    title: "Placement Support",
    text: "Explore career guidance, resume preparation, interview preparation, and relevant internship or job opportunities where available."
  }
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d99b32]" />
  </div>
);

const ContentItem = ({ number, title, text }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b32]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {text}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, text }) => (
  <div className="border-l-[3px] border-[#d99b32] bg-white p-6 shadow-sm">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{text}</p>
  </div>
);

const BestOnlineDigitalMarketingCoursesHaryana = () => {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ad4e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses in Haryana
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We aim to empower aspiring digital
              marketers with the knowledge and skills needed to understand
              the ever-evolving digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online digital marketing courses in Haryana are designed
              to help students, professionals, entrepreneurs, and beginners
              explore modern marketing strategies and develop practical
              digital skills.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-wider">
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
            title="Empowering Digital Marketers in Haryana"
          />
          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the knowledge and practical skills needed to navigate the
            digital world successfully. We understand the importance of
            staying updated in a competitive market. Our learning content
            covers important digital marketing trends, strategies, and
            technologies to support a comprehensive learning experience.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Our Mission"
              text="To make digital marketing education accessible and practical by helping learners develop relevant knowledge, confidence, and skills for the digital industry."
            />
            <InfoCard
              title="Our Commitment"
              text="We are committed to fostering a learning environment that encourages excellence, innovation, continuous improvement, and professional growth."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Learn Digital Marketing with Confidence"
          />
          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Digital Marketing Courses"
            title="Build Skills with Comprehensive Online Learning"
          />
          <p className="mb-7 text-[15px] leading-[2] text-gray-600">
            Eduratnam presents online digital marketing learning designed
            to help learners understand important marketing channels and
            develop skills through structured lessons and practical
            activities. Explore the key features of our learning approach.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-2xl font-bold">
              Start Your Digital Marketing Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a student, working professional, business
              owner, or beginner, structured online learning can help you
              understand digital marketing and explore new professional
              possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Support */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career and Placement Assistance"
          />
          <p className="mb-7 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, learning goes beyond understanding digital
            marketing concepts. We aim to support learners as they prepare
            for professional opportunities through career guidance,
            profile-building assistance, and interview preparation.
            Placement and internship opportunities depend on availability,
            eligibility, and the selection process of respective organizations.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Structured Approach"
            title="A Practical Path to Digital Marketing Excellence"
          />
          <p className="mb-7 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we follow a structured approach to digital
            marketing education. Our learning methodology focuses on
            building foundational knowledge, understanding specialized
            topics, applying concepts through practical exercises, and
            developing professional skills.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Practice, and Prepare for the Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From foundational concepts to practical projects and career
              guidance, our approach is designed to help learners progress
              with confidence. Join Eduratnam and take a meaningful step
              towards developing your digital marketing knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e4ad4e]">
            Begin Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with Eduratnam's Online Digital Marketing Courses
          </h2>
          <p className="mb-8 text-[15px] leading-[1.9] text-gray-200">
            Take the next step towards learning digital marketing.
            Explore our online courses, develop practical skills, and
            prepare yourself for opportunities in the growing digital world.
            Your learning journey starts with Eduratnam!
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>

    </main>
  );
};

export default BestOnlineDigitalMarketingCoursesHaryana;
