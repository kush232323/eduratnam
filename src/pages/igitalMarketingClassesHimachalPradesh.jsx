
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    text: "Learn from experienced digital marketing professionals who share practical insights, industry knowledge, and real-world examples to help you understand modern marketing strategies."
  },
  {
    title: "Comprehensive Curriculum",
    text: "Explore important areas of digital marketing, including SEO, social media marketing, content marketing, email marketing, analytics, and other essential topics."
  },
  {
    title: "Hands-On Learning",
    text: "Strengthen your understanding through practical assignments, projects, case studies, and marketing exercises that help connect theory with real-world applications."
  },
  {
    title: "Course Completion Certificate",
    text: "Receive a course completion certificate after successfully fulfilling the applicable course requirements and showcase the knowledge gained during your learning journey."
  },
  {
    title: "Career Support",
    text: "Get guidance related to resume building, interview preparation, career planning, and relevant job opportunities subject to availability and eligibility."
  },
  {
    title: "Flexible Learning Options",
    text: "Explore available classroom, online, and blended learning formats according to course availability and your learning preferences."
  },
  {
    title: "Learning Resources",
    text: "Develop your understanding with relevant learning materials, digital marketing tools, and practical resources that support your educational journey."
  }
];

const aboutBenefits = [
  {
    title: "Educational Excellence",
    text: "We aim to deliver quality digital marketing education through structured learning content and guidance from experienced professionals."
  },
  {
    title: "Innovative Learning",
    text: "Our learning approach focuses on practical activities, updated concepts, and teaching methods that reflect the changing digital landscape."
  },
  {
    title: "Holistic Approach",
    text: "Understand the wider digital ecosystem through topics such as SEO, social media, content marketing, email marketing, and analytics."
  },
  {
    title: "Practical Application",
    text: "Apply your knowledge through projects, case studies, and exercises designed to improve your understanding of digital marketing activities."
  },
  {
    title: "Career Development",
    text: "Build professional confidence with guidance on career planning, resume preparation, interview skills, and available career opportunities."
  },
  {
    title: "Flexible Learning",
    text: "Explore suitable learning formats and schedules according to your course options, personal commitments, and learning preferences."
  }
];

const approach = [
  {
    title: "Practical Application Over Theory",
    text: "We believe in learning by doing. Practical projects, case studies, and exercises help learners understand how digital marketing concepts can be applied in real situations."
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore learning content covering current digital marketing concepts, tools, trends, and best practices to develop relevant knowledge."
  },
  {
    title: "Personalized Learning Paths",
    text: "Every learner has different goals. Explore topics and learning options that align with your interests, current knowledge, and professional aspirations."
  },
  {
    title: "Mentorship and Guidance",
    text: "Learn with guidance from experienced instructors who can help explain digital marketing concepts, industry practices, and career-related questions."
  },
  {
    title: "Continuous Learning Culture",
    text: "Digital marketing keeps evolving. Develop the habit of learning about new tools, platforms, strategies, and industry developments."
  },
  {
    title: "Practical Tools and Resources",
    text: "Build familiarity with relevant digital marketing platforms, analytical tools, and resources used for common marketing activities."
  },
  {
    title: "Outcome-Oriented Learning",
    text: "Our learning approach focuses on helping you develop useful knowledge and practical skills that support your professional and business goals."
  }
];

const uniqueApproach = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    text: "Explore important digital marketing modules, from search engine optimization and content planning to social media marketing and campaign analysis. Develop a broader understanding of the digital landscape."
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    text: "Apply your learning through practical projects and exercises. Understand how to plan digital campaigns, create content, review performance, and improve marketing strategies."
  },
  {
    title: "Industry Insights from Experienced Professionals",
    text: "Gain useful insights into digital marketing practices, industry developments, and professional expectations through instructor guidance and practical examples."
  },
  {
    title: "Personalized Learning for Your Journey",
    text: "Whether you are a beginner or an experienced professional, explore learning topics and available course formats that match your knowledge level and career interests."
  },
  {
    title: "Mentorship for Guided Learning",
    text: "Get support with learning-related questions, practical concepts, and professional development as you progress through your digital marketing education."
  },
  {
    title: "Continuous Learning for Future-Ready Skills",
    text: "Stay curious and keep developing your knowledge of digital platforms, marketing tools, and emerging trends to remain adaptable in the changing digital industry."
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

const DigitalMarketingClassesHimachalPradesh = () => {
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
            Digital Marketing Classes in Himachal Pradesh
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam.
              Our comprehensive digital marketing classes in Himachal
              Pradesh are designed to help learners develop the knowledge
              and practical skills needed to understand the modern digital
              landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, student, entrepreneur, or
              marketing professional, our learning approach helps you
              explore important digital marketing concepts and prepare
              for new opportunities in the online world.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99b32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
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

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering
            individuals to thrive in the digital age. Established with
            a passion for education and a commitment to excellence,
            Eduratnam aims to help learners understand the different
            aspects of digital marketing through structured education,
            practical learning, and professional guidance.
          </p>

          <div className="mb-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Our Vision
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our vision is to encourage personal and professional growth
              in the digital world. We aspire to nurture a community of
              forward-thinking learners who can use digital marketing
              knowledge to create meaningful opportunities for their
              careers and businesses.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {aboutBenefits.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border-l-[3px] border-[#d99b32] bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-bold text-[#173957]">
              Join the Eduratnam Community
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Eduratnam aims to bring learners, mentors, and digital
              marketing enthusiasts together in a learning environment
              that encourages collaboration, knowledge sharing, and
              continuous development.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Learn Digital Marketing with Practical Knowledge"
          />

          <p className="mb-5 text-[15px] leading-[2] text-gray-600">
            Eduratnam focuses on combining digital marketing knowledge
            with practical learning. Our courses aim to help learners
            understand industry concepts, develop useful skills, and
            explore professional opportunities.
          </p>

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

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Learning"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. Our approach
            combines practical learning, strategic thinking, relevant
            resources, and instructor guidance to help learners understand
            the changing digital landscape.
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

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-2xl font-bold">
              Your Digital Journey Begins Here
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you want to improve your professional skills,
              understand online marketing, or explore a new career path,
              Eduratnam provides a structured learning environment to
              support your digital marketing journey.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Unique Approach"
            title="Navigating Success Through Digital Marketing Mastery"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            Our learning methodology focuses on developing a well-rounded
            understanding of digital marketing through structured modules,
            hands-on exercises, expert insights, and continuous learning.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border border-gray-200 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and experience a learning journey that goes
              beyond theoretical education. Develop your understanding,
              practice digital marketing concepts, and take confident
              steps towards your professional goals. Your digital success
              journey begins here!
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
            Enroll Today
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Transform Your Future with Digital Marketing Classes in Himachal Pradesh
          </h2>

          <p className="mb-8 text-[15px] leading-[1.9] text-gray-200">
            Take the next step towards digital excellence with Eduratnam.
            Explore digital marketing concepts, develop practical skills,
            and prepare yourself for the evolving online industry.
            Start your learning journey today!
          </p>

          <a
            href="/contact"
            className="inline-block bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingClassesHimachalPradesh;