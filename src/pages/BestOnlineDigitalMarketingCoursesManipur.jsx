
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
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

const aboutItems = [
  {
    title: "Our Mission",
    description:
      "Our mission is to equip aspiring digital marketers in Manipur with the knowledge, tools, and practical skills needed to navigate the digital landscape. We aim to make quality digital marketing education accessible to learners with different experience levels."
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam is committed to fostering a learning environment that promotes excellence, innovation, and growth. Whether you are a marketing professional looking to upskill or a newcomer exploring the field, our learning approach is designed to support your development."
  }
];

const reasons = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring industry knowledge, practical insights, and real-world examples into the learning process."
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore relevant digital marketing topics, including search engine optimization, social media marketing, content marketing, paid advertising, and analytics."
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with online learning materials, video lessons, quizzes, practical exercises, and assignments that help make the learning experience informative and engaging."
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Online learning allows you to study from different locations and manage your learning schedule according to your personal and professional commitments."
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements may receive an Eduratnam course completion certificate to showcase their learning achievement."
  },
  {
    title: "Practical Learning Experience",
    description:
      "Develop your understanding through hands-on assignments, campaign exercises, and practical projects that connect digital marketing theory with real-world applications."
  }
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Study different areas of digital marketing, from SEO and social media marketing to content creation, email marketing, paid campaigns, and performance analytics."
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Learn concepts and strategies that reflect current digital marketing practices. Course content and examples are designed to help learners understand evolving industry trends."
  },
  {
    title: "Expert Instructors",
    description:
      "Get guidance from instructors with digital marketing knowledge and practical experience. Their insights can help you understand how marketing strategies are applied in different situations."
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply your learning through practical assignments and project activities. Build familiarity with campaign planning, content development, SEO tasks, and performance evaluation."
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Access online learning according to the available course structure and your schedule. This format can be useful for students, working professionals, and entrepreneurs."
  },
  {
    title: "Learning Achievement",
    description:
      "Develop a stronger understanding of digital marketing concepts and document your course completion through the applicable certificate, subject to course requirements."
  }
];

const placementItems = [
  {
    title: "Career Guidance",
    description:
      "Get guidance on exploring digital marketing career paths, identifying suitable roles, understanding skill requirements, and planning your next professional steps."
  },
  {
    title: "Industry Awareness",
    description:
      "Understand the types of opportunities available in digital marketing agencies, businesses, startups, and other organizations that use online marketing."
  },
  {
    title: "Resume Building",
    description:
      "Learn how to present your digital marketing knowledge, practical projects, relevant skills, and educational achievements effectively in your resume."
  },
  {
    title: "Interview Preparation",
    description:
      "Prepare for job interviews by improving your communication, understanding common digital marketing questions, and learning how to explain your project work."
  },
  {
    title: "Internship Guidance",
    description:
      "Explore relevant internship opportunities and understand how practical workplace experience can help you develop your digital marketing skills."
  },
  {
    title: "Portfolio Development",
    description:
      "Create a portfolio of assignments, campaign exercises, content samples, and practical projects to demonstrate your knowledge to potential employers."
  }
];

const approachItems = [
  {
    title: "Foundational Knowledge",
    description:
      "Our learning structure begins with the fundamental principles of digital marketing. Understand important concepts and gradually progress towards more advanced topics and strategies."
  },
  {
    title: "Specialized Learning Paths",
    description:
      "Explore different areas of digital marketing according to your interests and career goals. These may include SEO, social media marketing, paid advertising, content marketing, and analytics."
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with multimedia learning resources such as video lessons, quizzes, examples, and case studies to make online learning more engaging and understandable."
  },
  {
    title: "Practical Application",
    description:
      "Apply theoretical concepts through hands-on assignments and project activities. Practice campaign planning, content creation, search optimization, and digital performance analysis."
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop an understanding of current digital marketing tools, platforms, strategies, and industry practices through relevant learning materials and examples."
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn with guidance from experienced instructors who can explain important concepts, share practical insights, and help connect theory with real-world applications."
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Follow the available online learning schedule and progress through course materials according to your commitments and learning pace."
  },
  {
    title: "Personalized Support",
    description:
      "Get assistance with learning queries, course concepts, and practical activities through the available instructor and student support channels."
  },
  {
    title: "Placement Support",
    description:
      "Explore career preparation support such as resume guidance, interview preparation, portfolio development, and information about relevant opportunities, subject to availability."
  }
];

export default function BestOnlineDigitalMarketingCoursesManipur() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Best Online Digital Marketing Courses in Manipur
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of
              digital marketing with Eduratnam, where innovation meets
              education. We aim to provide online learning experiences
              that help individuals develop the knowledge and skills
              needed to understand the ever-evolving digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              As a learning destination for the best online digital
              marketing courses in Manipur, Eduratnam focuses on
              practical knowledge, relevant course content, and
              flexible learning opportunities for students,
              professionals, and entrepreneurs.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Online Digital Marketing Courses"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-amber-400">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">
                Online Learning Excellence
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Who We Are"
            title="About Eduratnam"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital
            marketers in Manipur with the tools and expertise necessary
            to navigate the digital realm successfully. We understand
            the importance of staying informed in a competitive market.
            Our courses are designed to cover relevant trends, strategies,
            and technologies in digital marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {aboutItems.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-amber-500 bg-white p-7 shadow-sm"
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

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning for Every Stage
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you are starting your digital marketing journey
              or looking to improve your existing skills, Eduratnam
              provides a learning-focused environment to help you
              understand digital marketing concepts and explore
              opportunities for professional growth.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right online digital marketing course can
            make a difference in your learning journey. Eduratnam
            focuses on experienced instruction, interactive learning,
            relevant course content, and flexible study options.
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

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Our Learning Mission
            </p>

            <h3 className="mb-4 text-2xl font-bold">
              Empowering Learners Through Digital Education
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              Eduratnam aims to make digital marketing education
              informative, practical, and accessible. Our focus is
              on helping learners build knowledge, develop useful
              skills, and understand the opportunities available
              in the digital industry.
            </p>
          </div>

        </div>
      </section>

      {/* Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Explore Our Courses"
            title="Unleash Your Potential with the Best Online Digital Marketing Courses in Manipur"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Are you ready to elevate your digital marketing skills
            and understand the online business landscape? Eduratnam's
            online learning approach focuses on essential marketing
            knowledge, practical activities, and relevant industry
            concepts to support your professional development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Learn Digital Marketing with Confidence
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From understanding search engines to planning social
              media campaigns and measuring performance, build a
              foundation that helps you explore different areas of
              digital marketing and apply your knowledge in practical
              situations.
            </p>
          </div>

        </div>
      </section>

      {/* Placement Assistance */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Career Development"
            title="Career Guidance and Placement Assistance in Digital Marketing"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Learning digital marketing is an important step towards
            exploring professional opportunities. Along with course
            knowledge, career preparation can help you understand
            employer expectations and present your skills effectively.
            Available career guidance and placement assistance depend
            on the course and applicable support arrangements.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placementItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Prepare for Your Professional Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your skills, organize your practical work,
              prepare a professional resume, and build confidence
              for interviews. Eduratnam aims to support learners
              in understanding career opportunities and taking
              informed steps towards their professional goals.
            </p>
          </div>

        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Structured Approach"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our structured approach
            to digital marketing education. Our learning methodology
            is designed to help students understand the fundamentals,
            develop practical abilities, and become familiar with
            current digital marketing practices.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approachItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              A Structured Path to Digital Marketing Success
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and experience a learning approach
              that combines foundational knowledge, interactive
              lessons, practical activities, expert guidance, and
              career preparation. Build your understanding step
              by step and work towards your digital marketing goals.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Begin Your Digital Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Start Learning with Eduratnam Today!
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards developing your digital
            marketing knowledge and practical skills. Explore
            Eduratnam's online digital marketing courses in Manipur
            and begin your journey towards a brighter digital future.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>

        </div>
      </section>

    </main>
  );
}
