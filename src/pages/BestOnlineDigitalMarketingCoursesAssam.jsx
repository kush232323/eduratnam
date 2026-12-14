
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    desc: "Learn every important aspect of digital marketing, including SEO, social media marketing, content creation, paid advertising and analytics."
  },
  {
    title: "Industry-Relevant Content",
    desc: "Explore current digital marketing concepts, tools and strategies through learning material designed around the changing digital landscape."
  },
  {
    title: "Expert Instructors",
    desc: "Learn from experienced professionals and understand how digital marketing concepts are applied in practical business situations."
  },
  {
    title: "Hands-On Projects",
    desc: "Apply your knowledge through practical assignments, campaign exercises and project-based learning activities."
  },
  {
    title: "Flexibility and Accessibility",
    desc: "Study online at your own pace and manage your learning schedule alongside your education, work or personal commitments."
  },
  {
    title: "Course Completion Certificate",
    desc: "Receive an Eduratnam course-completion certificate after successfully meeting the applicable course requirements."
  }
];

const courseBenefits = [
  {
    title: "Expert Faculty",
    desc: "Learn from professionals who bring practical digital marketing knowledge and industry experience into the learning process."
  },
  {
    title: "Updated Learning Material",
    desc: "Understand SEO, social media, content marketing and analytics with learning material that reflects relevant digital marketing practices."
  },
  {
    title: "Interactive Learning",
    desc: "Improve your understanding through video lessons, quizzes, practical activities and project-based exercises."
  },
  {
    title: "Flexible Online Education",
    desc: "Access your learning experience from anywhere and progress according to your availability and learning speed."
  },
  {
    title: "Practical Skill Development",
    desc: "Build confidence by applying digital marketing concepts to practical tasks and marketing scenarios."
  },
  {
    title: "Career-Oriented Learning",
    desc: "Develop useful skills for exploring opportunities in SEO, social media management, content marketing and digital advertising."
  }
];

const placement = [
  {
    title: "Dedicated Career Guidance",
    desc: "Get guidance on identifying suitable digital marketing roles, understanding career paths and preparing for professional opportunities."
  },
  {
    title: "Resume Building",
    desc: "Learn how to present your digital marketing knowledge, practical projects and skills effectively in your resume."
  },
  {
    title: "Interview Preparation",
    desc: "Improve your confidence with interview preparation guidance and commonly discussed digital marketing concepts."
  },
  {
    title: "Job Opportunity Guidance",
    desc: "Get support in identifying relevant job openings and understanding the skills employers may expect from digital marketing candidates."
  },
  {
    title: "Internship Guidance",
    desc: "Explore suitable internship opportunities where available and understand how practical experience can strengthen your profile."
  },
  {
    title: "Continued Career Support",
    desc: "Receive career-oriented guidance to help you plan your next steps after completing the digital marketing course."
  }
];

const approach = [
  {
    title: "Foundational Knowledge",
    desc: "Begin with the fundamentals of digital marketing, including online business concepts, customer behaviour and digital marketing channels."
  },
  {
    title: "Specialized Learning Tracks",
    desc: "Explore important areas such as SEO, social media marketing, content marketing, paid campaigns and analytics."
  },
  {
    title: "Interactive Learning",
    desc: "Understand concepts through video lectures, quizzes, examples and other engaging learning resources."
  },
  {
    title: "Practical Application",
    desc: "Strengthen your understanding with hands-on exercises, assignments and practical marketing projects."
  },
  {
    title: "Industry-Relevant Skills",
    desc: "Develop knowledge of digital marketing tools, platforms and techniques used in modern online marketing."
  },
  {
    title: "Expert-Led Instruction",
    desc: "Learn through professional guidance, practical insights and explanations of real-world digital marketing scenarios."
  },
  {
    title: "Flexibility and Convenience",
    desc: "Study at your own pace with an online learning approach that supports different schedules and commitments."
  },
  {
    title: "Personalized Support",
    desc: "Get learning assistance and guidance to help resolve doubts and make steady progress throughout your course."
  },
  {
    title: "Placement Support",
    desc: "Prepare for professional opportunities through career guidance, resume support, interview preparation and internship guidance where available."
  }
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-9 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a28]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a28] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d99a28]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

export default function BestOnlineDigitalMarketingCoursesAssam() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad45]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Best Online Digital Marketing Courses in Assam
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99a28]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a28]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a28]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We are dedicated to empowering
              aspiring digital marketers in Assam with the knowledge and
              practical skills needed to navigate the ever-evolving digital
              landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online learning approach combines structured lessons,
              practical activities and flexible study options to help students,
              professionals and beginners build their digital marketing
              knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a28]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[370px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Digital Skills for the Future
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
            title="Empowering Digital Marketers in Assam"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the tools and expertise needed to navigate the digital world
            successfully. Our courses introduce learners to the latest
            concepts, strategies and technologies across digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99a28] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and practical
                by helping learners develop relevant knowledge, confidence
                and skills for the digital economy.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a28] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to creating a learning environment that
                encourages excellence, innovation and continuous growth for
                beginners as well as working professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Learn Digital Marketing with a Practical Approach"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our online digital marketing courses are designed to provide a
            balanced learning experience through expert guidance, updated
            concepts and practical activities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Unleash Your Digital Potential!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Build your understanding of SEO, social media marketing,
              content creation, paid advertising and analytics. Join
              Eduratnam and take the next step towards developing useful
              digital marketing skills.
            </p>
          </div>
        </div>
      </section>

      {/* Online Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Online Learning Benefits"
            title="A Flexible and Engaging Digital Learning Experience"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on making online education informative,
            accessible and practical. Learners can develop their knowledge
            through structured content and guided activities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn at Your Own Pace
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you are a student, job seeker, entrepreneur or working
              professional, online learning gives you the flexibility to
              build digital marketing knowledge alongside your existing
              commitments.
            </p>
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step towards building
            a professional career. Eduratnam also focuses on career-oriented
            guidance to help learners prepare for opportunities in the
            digital marketing industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placement.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99a28] bg-[#f6f8fb] p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Prepare for Your Professional Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Build your resume, improve your interview skills and explore
              relevant career opportunities with appropriate guidance.
              Internship and placement assistance depend on availability
              and applicable program terms; employment is not guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Structured Approach"
            title="A Step-by-Step Path to Digital Marketing Excellence"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our structured curriculum and learning methodology
            are designed to help students understand digital marketing
            fundamentals, develop specialized skills and apply their
            knowledge through practical learning.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              From foundational knowledge to practical projects and career
              preparation, Eduratnam aims to provide a learning experience
              that supports your long-term professional development.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad45]">
            Begin Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Choose Eduratnam for Online Digital Marketing Courses in Assam!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards mastering digital marketing. Develop
            practical knowledge, explore new opportunities and build the
            confidence to grow in the digital world with Eduratnam.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a28] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>

    </main>
  );
}