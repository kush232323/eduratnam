
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Gain a solid understanding of digital marketing fundamentals, including its evolution, key terminology, major channels, and the strategies that drive success in the online world.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Understand how search engines work and learn keyword research, on-page SEO, off-page SEO, and optimization techniques to improve website visibility and attract organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Learn how to use social media platforms to build brand awareness, engage audiences, create content, manage communities, and understand social media advertising.",
  },
  {
    title: "Email Marketing",
    description:
      "Discover how to create effective email campaigns, communicate with targeted audiences, improve conversions, and build long-term relationships with subscribers.",
  },
  {
    title: "Content Marketing",
    description:
      "Explore content creation and distribution strategies. Develop the ability to create useful, engaging, and shareable content that attracts and retains your target audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising and learn the fundamentals of creating and optimizing campaigns across platforms such as Google Ads and social media channels.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how analytics tools help track campaign performance, understand audience behavior, measure important metrics, and make informed marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile marketing opportunities and learn how to create mobile-friendly content and strategies to reach and engage audiences across mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your learning through practical assignments and projects based on real-world marketing scenarios. Develop experience in planning and executing digital marketing activities.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in live learning sessions, discussions, and Q&A activities with instructors and fellow learners to build a collaborative learning experience.",
  },
  {
    title: "Certification",
    description:
      "Complete the course requirements and receive an Eduratnam course-completion certificate that reflects your learning and acquired digital marketing skills.",
  },
];

const differentiators = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our curriculum combines theoretical knowledge with practical learning. Course content is reviewed and updated to reflect current digital marketing trends, technologies, and industry practices.",
  },
  {
    title: "Expert Faculty with Real-World Experience",
    description:
      "Learn from instructors with digital marketing experience who bring practical insights, guidance, and industry perspectives into the virtual classroom.",
  },
  {
    title: "Practical Application through Real Projects",
    description:
      "Our learning approach includes hands-on projects based on real-world scenarios. These activities help you apply concepts, strengthen your understanding, and build practical work samples.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Take part in live sessions, group discussions, and Q&A activities with instructors and fellow learners. Share knowledge, exchange ideas, and learn collaboratively.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Every learner has different goals and learning needs. Get guidance and support to understand concepts, work through questions, and improve your project work.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Eduratnam provides career guidance and placement assistance to help learners explore relevant opportunities and prepare for a career in digital marketing.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn through online course resources and available class schedules. Flexible learning options help you balance your studies with personal and professional commitments.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Continue your learning journey by connecting with fellow learners and alumni, exploring available resources, and discovering networking and learning opportunities.",
  },
];

const aboutFeatures = [
  {
    title: "Expert Faculty",
    description:
      "Our courses are crafted and delivered by industry experts who bring experience and knowledge to the virtual classroom. Learn from professionals who share practical insights from the digital marketing landscape.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Our online digital marketing courses cover a wide range of topics, including SEO, social media marketing, content marketing, email marketing, and other essential areas of online promotion.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Engage through online learning sessions, discussions, collaboration with fellow students, and practical assignments designed to reinforce your understanding.",
  },
  {
    title: "Industry-Relevant Projects",
    description:
      "Apply your knowledge through hands-on projects that simulate industry challenges and help you develop practical digital marketing experience.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance and placement assistance to help you explore potential employers and opportunities in the digital marketing field.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Our online learning options are designed to support your schedule, allowing you to study from home and balance learning with other commitments.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div className="mt-5 h-[3px] w-16 bg-amber-500" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="shrink-0 pt-1 text-2xl font-extrabold text-amber-500">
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

export default function DigitalMarketingCourseOnlineAndhraPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400 sm:text-sm">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Course Online
            <span className="block text-amber-400">
              In Andhra Pradesh
            </span>
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we understand that the digital landscape
              is ever-evolving, and to thrive in today's competitive
              market, individuals need to equip themselves with the
              latest skills and knowledge.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              As a destination for digital marketing course online
              in Andhra Pradesh, we aim to provide comprehensive and
              industry-relevant training to empower aspiring marketers
              and entrepreneurs.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our mission is to blend theoretical knowledge with
              practical applications, helping learners understand
              digital marketing concepts and apply them in real-world
              scenarios.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course Online"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-4 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-amber-300">
                Your Digital Journey Starts Here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Nurturing Talent and Driving Digital Marketing Success"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            driving success in the dynamic realm of digital marketing.
            With a commitment to excellence, we have curated a
            curriculum that blends theory with practical applications,
            helping students understand concepts and apply them in
            real-world situations.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {aboutFeatures.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Your Future in Digital Marketing
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Embark on your digital marketing journey with Eduratnam
              and equip yourself with skills that can help you stand
              out in the competitive online landscape. Join a learning
              community focused on knowledge, practical experience,
              and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* COURSE OVERVIEW */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Andhra Pradesh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to explore digital marketing and develop
            skills for your career? Eduratnam's online digital
            marketing course covers a wide range of modules designed
            to help learners understand the different areas of online
            marketing and build practical knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#102e48] p-8 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold text-amber-400">
              Unlock Your Full Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              From digital marketing fundamentals to SEO, social
              media, paid advertising, content strategy, and analytics,
              our course introduces you to essential areas of online
              marketing. Learn, practice, and develop skills that can
              support your digital marketing journey.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Andhra Pradesh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in offering digital marketing
            education that goes beyond a traditional curriculum. Our
            approach reflects a commitment to practical learning,
            innovation, expert guidance, and helping learners prepare
            for the evolving digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience the Eduratnam Difference
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for a digital marketing learning
              experience that combines knowledge with practical
              application. Explore the course, strengthen your skills,
              and take the next step towards your digital marketing
              goals.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Join Eduratnam – Where Excellence Meets Innovation!
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Enroll in our digital marketing course online in Andhra
            Pradesh and take a step towards building your digital
            marketing knowledge. Learn essential concepts, explore
            practical projects, and prepare for opportunities in the
            digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
