
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world examples to help you understand modern marketing strategies.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore important areas of digital marketing, including SEO, social media marketing, content marketing, email marketing, and analytics. Develop a broad understanding of the digital ecosystem.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Strengthen your knowledge through practical assignments, projects, case studies, and activities that help you apply digital marketing concepts to real-world situations.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after fulfilling the applicable course requirements and showcase the knowledge and skills developed during your learning journey.",
  },
  {
    title: "Career Support",
    description:
      "Prepare for professional opportunities with career guidance, resume-building assistance, interview preparation, and job opportunity guidance where available.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose suitable learning options based on course availability, including online sessions, classroom learning, or a combination of learning formats.",
  },
  {
    title: "Practical Learning Environment",
    description:
      "Develop your understanding through practical resources, digital marketing tools, and learning activities that introduce you to real-world industry practices.",
  },
];

const aboutBenefits = [
  {
    title: "Educational Excellence",
    description:
      "Eduratnam focuses on providing structured digital marketing education with guidance from experienced professionals and a learning approach designed around practical understanding.",
  },
  {
    title: "Innovative Learning",
    description:
      "Explore learning methods that combine theoretical concepts, practical activities, and updated educational content to help you understand the changing digital landscape.",
  },
  {
    title: "Holistic Approach",
    description:
      "Understand multiple areas of digital marketing, including SEO, social media, content marketing, email marketing, and analytics, through a comprehensive learning experience.",
  },
  {
    title: "Practical Application",
    description:
      "Apply your knowledge through projects, case studies, and practical exercises that help you develop problem-solving abilities and confidence.",
  },
  {
    title: "Career Development",
    description:
      "Get guidance on professional development, resume preparation, interview skills, and exploring relevant career opportunities in the digital marketing field.",
  },
  {
    title: "Flexible Learning",
    description:
      "Choose learning formats according to your availability and course options, helping you balance education with your personal and professional commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners, instructors, and professionals to exchange ideas, learn from different perspectives, and stay informed about digital marketing developments.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "We believe in learning by doing. Our learning approach emphasizes practical exercises, projects, case studies, and simulations to help you apply digital marketing concepts.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore learning content covering current digital marketing trends, tools, strategies, and best practices to build knowledge relevant to the evolving industry.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Every learner has different interests and goals. Our learning options help students explore suitable topics and learning formats based on their individual requirements.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Learn with guidance from instructors and experienced professionals who can help explain concepts, discuss industry practices, and support your learning progress.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Digital marketing continues to evolve. Develop the habit of continuous learning by exploring updated educational content, resources, and relevant industry developments.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with digital marketing tools and resources used for SEO, social media, content planning, campaign management, and analytics.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Build knowledge and practical abilities that support your professional goals, whether you want to advance your career, work with businesses, or explore digital entrepreneurship.",
  },
];

const mastery = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    description:
      "Explore essential digital marketing modules, from search engine optimization and content strategies to social media marketing and analytics. Develop a broader understanding of the digital landscape.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    description:
      "Apply your knowledge through practical projects and activities. Understand how digital campaigns are planned, how marketing data is evaluated, and how strategies can be improved.",
  },
  {
    title: "Industry Insights from Experienced Professionals",
    description:
      "Learn about digital marketing practices, industry developments, and professional expectations through structured instruction and practical examples.",
  },
  {
    title: "Personalized Learning for Your Goals",
    description:
      "Choose relevant learning areas according to your interests, current knowledge, and career aspirations. Build your learning journey around the skills you want to develop.",
  },
  {
    title: "Mentorship for Guided Learning",
    description:
      "Get guidance to understand challenging topics, improve your practical knowledge, and explore ways to apply digital marketing skills in professional situations.",
  },
  {
    title: "Continuous Learning for Future-Ready Professionals",
    description:
      "Keep developing your knowledge by following new trends, exploring relevant resources, and understanding the technologies shaping the future of digital marketing.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div className="mt-5 h-[3px] w-16 bg-[#d99b32]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="shrink-0">
        <span className="text-2xl font-bold text-[#d99b32]">
          {String(number).padStart(2, "0")}
        </span>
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

function DigitalMarketingClassesMadhyaPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Classes in Madhya Pradesh
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam.
              We bring you comprehensive digital marketing classes in
              Madhya Pradesh, designed to help learners develop the
              knowledge and practical skills needed to succeed in the
              digital landscape.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Are you ready to move your career forward and stay ahead
              in the dynamic world of digital marketing? Our learning
              approach covers essential marketing concepts, modern
              strategies, and practical applications for beginners,
              students, and working professionals.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to improve your existing marketing
              knowledge or begin a new professional journey, Eduratnam
              provides a structured learning experience to help you
              work towards your goals.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                EDURATNAM
              </p>

              <p className="mt-1 text-xs text-gray-200">
                Learn. Grow. Succeed.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Classes?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a balanced digital marketing
            learning experience that combines expert guidance,
            comprehensive course content, and practical learning
            opportunities. Our approach helps learners understand
            the concepts and skills required in today's digital industry.
          </p>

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

          <div className="mt-9 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Enroll Today and Transform Your Future!
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a marketing professional looking to
              improve your skills or a beginner interested in digital
              marketing, Eduratnam can help you take the next step.
              Explore suitable course options and begin developing
              your digital marketing knowledge.
            </p>
          </div>

        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering
            individuals to thrive in the digital age. Established with
            a passion for education and a commitment to learning
            excellence, Eduratnam aims to help learners understand
            the changing world of digital marketing.
          </p>

          <div className="mb-9 grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99b32] bg-[#f6f8fb] p-7">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                Our vision is to encourage personal and professional
                growth in the digital world by nurturing learners who
                can use digital marketing knowledge to create meaningful
                opportunities for their careers and businesses.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b32] bg-[#f6f8fb] p-7">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Educational Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to make digital marketing education accessible
                and practical through structured learning, relevant
                course content, and guidance that supports learners
                at different stages of their journey.
              </p>
            </div>
          </div>

          <SectionHeading
            eyebrow="Our Strengths"
            title="What Makes Eduratnam Different?"
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {aboutBenefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-9 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Your Digital Journey Begins Here
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are an experienced professional aiming to
              upskill or a newcomer eager to explore digital marketing,
              Eduratnam offers a learning environment focused on
              knowledge, practical skills, and continuous development.
              Discover the power of digital marketing and begin your
              learning journey with us.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital
            marketing requires more than theoretical knowledge.
            It involves practical experience, strategic thinking,
            and an understanding of changing industry trends.
            Our approach focuses on helping learners build
            confidence and develop useful digital marketing skills.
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

          <div className="mt-9 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Practice, and Grow with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our goal is to help you move beyond basic concepts
              and develop a practical understanding of digital
              marketing. Build your knowledge through structured
              learning, practical activities, and continuous
              improvement.
            </p>
          </div>

        </div>
      </section>

      {/* Digital Marketing Mastery */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Learning Experience"
            title="Navigating Success: Our Unique Approach to Digital Marketing Mastery"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our learning experience is designed to connect essential
            digital marketing knowledge with practical understanding.
            Explore important marketing concepts, learn from
            professional insights, and develop the skills needed
            to understand the digital business environment.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {mastery.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-9 border-l-4 border-[#d99b32] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Are you ready to explore the opportunities available
              in the ever-evolving world of digital marketing?
              Join Eduratnam and experience a learning journey
              focused on practical knowledge, skill development,
              and professional growth. Your digital success story
              begins with the right learning foundation.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4b]">
            Start Your Learning Journey
          </p>

          <h2 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Master Digital Marketing Skills with Eduratnam
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards a brighter digital future.
            Explore our digital marketing classes in Madhya Pradesh,
            strengthen your knowledge, and work towards your
            personal and professional goals with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>

        </div>
      </section>

    </main>
  );
}

export default DigitalMarketingClassesMadhyaPradesh;
