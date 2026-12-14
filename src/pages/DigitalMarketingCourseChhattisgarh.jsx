
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    desc: "Learn how search engines work, understand keyword research, on-page and off-page SEO, and explore techniques to improve website visibility and organic traffic."
  },
  {
    title: "Social Media Marketing",
    desc: "Understand how to create engaging social media campaigns, build brand awareness and connect with audiences across popular social media platforms."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    desc: "Explore paid advertising concepts, campaign planning, audience targeting, budget management and performance optimization."
  },
  {
    title: "Content Marketing",
    desc: "Learn to develop useful content strategies, create engaging digital content and communicate effectively with your target audience."
  },
  {
    title: "Analytics and Reporting",
    desc: "Understand website and campaign performance through analytics, key performance indicators and data-driven marketing decisions."
  }
];

const whyChoose = [
  {
    title: "Industry Expertise",
    desc: "Learn digital marketing concepts through expert guidance, practical insights and examples based on real-world marketing scenarios."
  },
  {
    title: "Practical Learning Environment",
    desc: "Strengthen your understanding through hands-on exercises, assignments, case studies and project-based activities."
  },
  {
    title: "Tailored Curriculum",
    desc: "Explore a comprehensive range of digital marketing subjects, including SEO, SEM, social media marketing, content marketing and analytics."
  },
  {
    title: "Practical Tools and Resources",
    desc: "Become familiar with relevant digital marketing platforms, tools and technologies used for online marketing activities."
  },
  {
    title: "Career Guidance",
    desc: "Get career-oriented support through resume-building guidance, interview preparation and information about relevant professional opportunities."
  },
  {
    title: "Flexible Learning Options",
    desc: "Explore available online classes and suitable batch timings to manage your learning alongside other commitments."
  },
  {
    title: "Comprehensive Skill Development",
    desc: "Develop a balanced understanding of different digital marketing channels and the skills required to plan and evaluate marketing activities."
  },
  {
    title: "Networking Opportunities",
    desc: "Connect with fellow learners and participate in collaborative learning activities and networking opportunities wherever available."
  },
  {
    title: "Continuous Improvement",
    desc: "Build a habit of learning and adapting to new marketing platforms, technologies and industry practices."
  }
];

const approach = [
  {
    title: "Holistic Learning Experience",
    desc: "Combine theoretical understanding with practical activities to develop a broader knowledge of digital marketing and its different channels."
  },
  {
    title: "Practical Application",
    desc: "Apply concepts through exercises, case studies and projects that help you understand how digital marketing strategies work in practice."
  },
  {
    title: "Industry-Relevant Curriculum",
    desc: "Explore important marketing techniques, tools and concepts designed around the changing digital marketing environment."
  },
  {
    title: "Expert-Led Instruction",
    desc: "Learn through professional guidance, practical explanations and examples that connect digital marketing theory with real-world applications."
  },
  {
    title: "Personalized Guidance",
    desc: "Get learning assistance and support to address your doubts, understand difficult topics and progress through the course."
  },
  {
    title: "Project-Based Learning",
    desc: "Work on practical assignments and marketing projects to strengthen your understanding and develop examples of your work."
  },
  {
    title: "Interactive Classrooms",
    desc: "Participate in discussions, collaborative activities and interactive learning sessions wherever available."
  },
  {
    title: "Career Development Support",
    desc: "Prepare for professional opportunities through career guidance, resume support and interview preparation assistance."
  }
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    desc: "Receive an Eduratnam course-completion certificate after successfully completing the course and meeting the applicable requirements."
  },
  {
    title: "Learning Resources",
    desc: "Explore available learning resources and reference materials to revise important digital marketing concepts and improve your knowledge."
  },
  {
    title: "Alumni and Learning Community",
    desc: "Stay connected with fellow learners and participate in community activities or networking opportunities where available."
  },
  {
    title: "Continued Learning",
    desc: "Continue developing your skills by exploring advanced digital marketing topics, updated tools and emerging industry practices."
  },
  {
    title: "Career Counseling",
    desc: "Get guidance on suitable career paths, digital marketing specializations and the skills needed for professional development."
  },
  {
    title: "Placement Assistance",
    desc: "Access career support such as resume-building guidance, interview preparation and information about relevant job opportunities, subject to availability."
  },
  {
    title: "Entrepreneurial Guidance",
    desc: "Understand how digital marketing can support your business ideas, online presence, brand development and customer acquisition goals."
  },
  {
    title: "Networking Opportunities",
    desc: "Explore opportunities to connect with learners and professionals through available workshops, learning sessions and networking activities."
  },
  {
    title: "Course Material Access",
    desc: "Revisit available course resources according to the applicable course access terms and conditions."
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

export default function DigitalMarketingCourseChhattisgarh() {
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
            Digital Marketing Course in Chhattisgarh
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
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a28]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with Eduratnam's
              comprehensive Digital Marketing Course in Chhattisgarh.
              We understand the dynamic landscape of the digital world
              and focus on helping learners develop the knowledge and
              practical skills needed to explore this growing field.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From SEO and social media marketing to paid advertising,
              content creation and analytics, our structured learning
              approach introduces you to the essential areas of digital
              marketing.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a28]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[370px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Your Digital Success Journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore the Core Areas of Digital Marketing"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing Course introduces learners to
            important marketing channels, tools and techniques.
            Explore the following subjects to build a strong
            foundation in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Take the First Step Towards Digital Success!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Develop your understanding of modern digital marketing
              techniques and explore how businesses use online
              platforms to reach customers, build brands and grow.
              Start your learning journey with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Your Partner in the Digital Marketing Journey"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a meaningful learning
            experience through practical knowledge, structured
            lessons and guidance that supports your digital
            marketing development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99a28] bg-[#f6f8fb] p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Turn Your Aspirations into Achievements
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you are starting your career, improving your
              existing skills or planning to grow your business,
              digital marketing knowledge can help you explore
              opportunities in the modern digital economy.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Digital Marketing Excellence Through Practical Learning"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our learning methodology goes beyond
            traditional education. We combine theoretical
            understanding, practical exercises and expert
            guidance to help learners develop confidence in
            the digital marketing field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Beyond Traditional Classrooms
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Explore digital marketing through practical activities,
              interactive lessons and guided projects. Build skills
              that can support your professional development and
              help you understand the real-world digital environment.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Continue Growing Your Digital Marketing Career"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing the Digital Marketing Course is an important
            step in your learning journey. Eduratnam encourages
            continuous development through available learning
            resources, career guidance and opportunities to
            strengthen your professional skills.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Continues with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Continue exploring new marketing techniques, improving
              your skills and preparing for professional opportunities.
              Our goal is to support your journey towards continuous
              learning and development.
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
            Start Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with Eduratnam's Digital Marketing Course!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the first step towards developing your digital
            marketing skills. Learn essential concepts, gain
            practical understanding and explore new possibilities
            in the digital world with Eduratnam.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a28] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>

    </main>
  );
}
