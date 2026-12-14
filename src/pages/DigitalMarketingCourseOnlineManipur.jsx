
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Gain a solid understanding of digital marketing fundamentals, its evolution, key terminology, and the strategies that drive success in the online world.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page and off-page optimization, and SEO techniques to improve website visibility and attract organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Understand how to use social media platforms to build brand awareness, engage audiences, create content, and support business growth.",
  },
  {
    title: "Email Marketing",
    description:
      "Learn to create effective email campaigns, improve conversions, and build and nurture a loyal subscriber base.",
  },
  {
    title: "Content Marketing",
    description:
      "Explore content creation and distribution strategies. Develop the ability to create engaging content that attracts and retains your target audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising through platforms such as Google Ads and social media. Learn campaign creation, bidding, ad placement, and optimization.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to use analytics tools to track campaign performance, understand audience behavior, and make informed marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile marketing opportunities and learn to create mobile-friendly content and strategies for reaching mobile audiences.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your knowledge through practical assignments and projects based on real-world digital marketing scenarios.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in learning discussions, live sessions, and Q&A opportunities to exchange ideas and strengthen your understanding.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Understand the course completion and certification process. Certification is subject to the applicable course requirements and terms.",
  },
];

const reasons = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our curriculum combines theoretical concepts with practical learning. Course topics can be updated to reflect relevant digital marketing trends, technologies, and industry practices.",
  },
  {
    title: "Expert Faculty with Real-World Experience",
    description:
      "Learn from experienced instructors and gain practical insights into digital marketing concepts, strategies, and professional practices.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Build practical understanding through assignments and projects based on real-world scenarios. These activities can also help you develop work samples for your portfolio.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, Q&A sessions, and collaborative learning activities to exchange ideas and improve your understanding.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning guidance and support to understand course concepts, work through assignments, and improve your practical skills.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Explore career guidance and placement assistance opportunities that may help you connect with potential employers, subject to availability and eligibility.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online and organize your study schedule around your personal and professional commitments. Access to course materials is subject to course terms.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Continue developing your knowledge through available learning resources, networking opportunities, and alumni activities.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="mt-1 text-2xl font-extrabold text-[#d99a36]">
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

const DigitalMarketingCourseOnlineManipur = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-[#102e48] px-5 py-14 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e2a441]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course Online in Manipur
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At <strong>Eduratnam</strong>, we understand that the digital
              landscape is constantly evolving. To thrive in today's
              competitive market, individuals need to develop relevant skills
              and practical knowledge. As a destination for{" "}
              <strong>digital marketing course online in Manipur</strong>, we
              aim to provide comprehensive and industry-relevant learning for
              aspiring marketers and entrepreneurs.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach combines digital marketing concepts with
              practical applications, helping learners understand how online
              marketing strategies work and how they can be applied in
              different business situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Digital Marketing Education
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
            title="Building Digital Skills for a Changing World"
            center
          />

          <p className="mx-auto mb-12 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic field of digital marketing.
            Our learning approach brings together theoretical knowledge and
            practical applications to help students understand concepts and
            develop skills they can use in real-world scenarios.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Expert Faculty",
                description:
                  "Learn from instructors who bring practical knowledge and experience in digital marketing and its different areas.",
              },
              {
                title: "Comprehensive Curriculum",
                description:
                  "Explore SEO, social media marketing, content marketing, email marketing, paid advertising, and other important topics.",
              },
              {
                title: "Interactive Learning",
                description:
                  "Develop your understanding through learning discussions, sessions, questions, and collaborative activities.",
              },
              {
                title: "Industry-Relevant Projects",
                description:
                  "Work on practical assignments that help you apply digital marketing concepts to different business situations.",
              },
              {
                title: "Placement Assistance",
                description:
                  "Explore available career guidance and placement assistance opportunities to support your professional journey.",
              },
              {
                title: "Flexibility and Convenience",
                description:
                  "Study online and plan your learning around your schedule, with course access based on applicable terms.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-[4px] border-[#d99a36] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#173957] p-8 text-center text-white md:p-10">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Learn Digital Marketing with Confidence
            </h3>
            <p className="mx-auto max-w-3xl text-sm leading-[1.9] text-gray-200">
              Build your understanding of online marketing through structured
              learning, practical activities, and guidance from Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Manipur"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to explore the world of digital marketing and
            develop skills for your professional growth? At Eduratnam, our
            digital marketing course online in Manipur covers a range of
            modules designed to introduce learners to the major areas of
            online marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseModules.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Marketing Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore the essential areas of digital marketing, strengthen
              your practical understanding, and learn how different online
              marketing channels contribute to business growth.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online in Manipur?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our digital marketing learning experience focuses
            on more than just course topics. We aim to help learners build
            relevant knowledge, develop practical understanding, and prepare
            for the changing digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d99a36] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Marketing Journey Starts Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam to explore digital marketing through structured
              learning and practical activities. Build your knowledge, work
              on your skills, and take the next step towards your goals in
              the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a441]">
            Take the Next Step
          </p>
          <h2 className="mb-5 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
            Shape Your Future with Digital Marketing
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a36]" />
          <p className="mb-8 text-[15px] leading-[1.95] text-gray-200">
            Embark on your digital marketing journey with Eduratnam. Explore
            essential marketing concepts, develop practical skills, and
            prepare yourself for opportunities in the digital landscape.
            Your learning journey starts here!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a36] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineManipur;
