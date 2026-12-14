
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    text: "Learn every major area of digital marketing, including SEO, social media marketing, content creation and analytics through a structured learning experience.",
  },
  {
    title: "Industry-Relevant Content",
    text: "Study updated concepts, tools and strategies designed to help you understand the changing digital marketing landscape.",
  },
  {
    title: "Expert Instructors",
    text: "Learn from experienced professionals and gain practical insights, real-world examples and guidance beyond theoretical concepts.",
  },
  {
    title: "Hands-On Projects",
    text: "Apply your knowledge through practical assignments and projects based on digital marketing scenarios.",
  },
  {
    title: "Flexibility and Accessibility",
    text: "Learn online at your own pace and manage your studies alongside work, education and other commitments.",
  },
  {
    title: "Career-Focused Learning",
    text: "Build relevant digital marketing knowledge and practical skills that can support your professional development.",
  },
];

const placementSupport = [
  {
    title: "Dedicated Career Guidance",
    text: "Get career guidance and support to understand opportunities in the digital marketing industry and plan your next steps.",
  },
  {
    title: "Industry Exposure",
    text: "Explore industry practices, professional expectations and networking opportunities that can help you understand the digital marketing workplace.",
  },
  {
    title: "Resume Building",
    text: "Improve your professional profile with guidance on resume preparation and presenting your digital marketing skills effectively.",
  },
  {
    title: "Interview Preparation",
    text: "Prepare for career opportunities with interview guidance, communication tips and practice based on relevant job roles.",
  },
  {
    title: "Internship Guidance",
    text: "Explore relevant internship opportunities where available and understand how practical experience can strengthen your profile.",
  },
  {
    title: "Continued Career Support",
    text: "Receive career-related guidance after course completion, subject to the available support and applicable course terms.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    text: "Build a strong foundation by understanding the fundamental principles of digital marketing, from basic concepts to advanced topics.",
  },
  {
    title: "Specialized Learning Tracks",
    text: "Explore learning areas such as SEO, social media marketing and analytics according to your interests and career goals.",
  },
  {
    title: "Interactive Learning",
    text: "Learn through video lessons, interactive quizzes and real-world case studies that make online education engaging and practical.",
  },
  {
    title: "Practical Application",
    text: "Strengthen your understanding through hands-on assignments and projects that help you apply concepts to practical situations.",
  },
  {
    title: "Industry-Relevant Skills",
    text: "Understand current digital marketing trends, tools and strategies through learning content designed around industry developments.",
  },
  {
    title: "Expert-Led Instruction",
    text: "Gain insights from experienced instructors who connect theoretical concepts with practical examples and professional knowledge.",
  },
  {
    title: "Flexibility and Convenience",
    text: "Study at your own pace and schedule with an online learning approach designed to accommodate different lifestyles.",
  },
  {
    title: "Personalized Support",
    text: "Get learning guidance from instructors and support staff to help resolve questions and stay on track throughout your course.",
  },
  {
    title: "Placement Support",
    text: "Access career guidance, resume preparation and interview support to help you prepare for opportunities in the professional world.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, text }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b36]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
    </div>
  </div>
);

const BestOnlineDigitalMarketingCoursesGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center px-5 py-14">
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ae4b]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses in Goa
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d99b36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99b36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam. We provide online learning experiences
              designed to help aspiring marketers develop the knowledge and
              skills needed to navigate the evolving digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online digital marketing courses in Goa cover important
              concepts, current strategies and practical learning areas to
              support students, working professionals and individuals looking
              to develop their digital marketing skills.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online courses"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Your Digital Learning Journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Digital Marketers in Goa"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the tools and knowledge necessary to navigate the digital
            world. We understand the importance of staying updated in a
            competitive market. Our courses are designed around the latest
            digital marketing concepts, strategies and technologies.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To make digital marketing education accessible and practical
                by helping learners build relevant knowledge, confidence and
                skills for a changing digital environment.
              </p>
            </div>
            <div className="border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to fostering a learning environment that
                promotes excellence, innovation and growth for beginners as
                well as professionals looking to upskill.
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
            title="Why Choose Eduratnam's Digital Marketing Courses?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our online courses combine structured learning, practical
            activities and flexible study options to help learners develop
            digital marketing knowledge and prepare for professional growth.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Placement Assistance */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step towards
            professional growth. Eduratnam also focuses on career preparation
            by helping learners understand job expectations and develop the
            skills required to explore opportunities in the industry.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {placementSupport.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-lg font-bold text-[#173957]">
              Build Your Career with Confidence
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Explore digital marketing career paths and strengthen your
              professional profile with learning support, practical knowledge
              and career guidance. Internship and placement-related
              opportunities depend on availability and applicable terms.
            </p>
          </div>
        </div>
      </section>

      {/* Structured Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Structured Approach to Digital Marketing Education"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our structured curriculum and learning methodology
            are designed to provide a comprehensive educational experience.
            We focus on helping learners understand digital marketing
            concepts and apply their knowledge through practical activities.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience Designed for Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From foundational knowledge to specialized learning, practical
              projects and career guidance, our approach aims to make your
              digital marketing learning journey structured, engaging and
              relevant to your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ae4b]">
            Start Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Begin Your Digital Marketing Journey with Eduratnam!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards developing your digital marketing
            skills. Join Eduratnam and explore a structured online learning
            experience designed to help you learn, practice and grow.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestOnlineDigitalMarketingCoursesGoa;
