
import React from "react";

const features = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world marketing examples.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, content marketing, email marketing, analytics, and other essential areas of the digital marketing landscape.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Develop practical experience through assignments, projects, case studies, and simulations that help you apply concepts in real-world situations.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully completing the required course modules and assessments.",
  },
  {
    title: "Career Support",
    description:
      "Get career guidance, resume preparation support, interview practice, and available placement assistance to help you prepare for professional opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available in-person classes, online sessions, and blended learning formats according to your schedule and course availability.",
  },
  {
    title: "Learning Infrastructure",
    description:
      "Learn in a supportive educational environment with relevant resources, digital tools, and practical learning facilities.",
  },
];

const whyChoose = [
  {
    title: "Educational Excellence",
    description:
      "We focus on delivering structured digital marketing education with guidance from experienced professionals and relevant learning resources.",
  },
  {
    title: "Innovative Learning",
    description:
      "Explore modern teaching methods, practical activities, and updated learning content that reflect the changing digital marketing environment.",
  },
  {
    title: "Holistic Approach",
    description:
      "Understand different aspects of digital marketing, including SEO, social media, content creation, email marketing, and analytics.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through practical projects, case studies, assignments, and marketing exercises.",
  },
  {
    title: "Career Development",
    description:
      "Prepare for professional opportunities with career guidance, resume-building support, interview preparation, and available placement assistance.",
  },
  {
    title: "Flexible Learning",
    description:
      "Choose from available classroom, online, and blended learning options designed to support different learning preferences and schedules.",
  },
  {
    title: "Eduratnam Learning Community",
    description:
      "Connect with fellow learners, mentors, and digital marketing enthusiasts to exchange knowledge and explore new ideas.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "We believe in learning by doing. Work through practical assignments, projects, case studies, and simulations to understand how digital marketing concepts are applied.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore relevant tools, marketing strategies, platforms, and best practices through course content designed around the digital marketing industry.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Explore learning topics and available course formats according to your experience, interests, and professional goals.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Benefit from guidance and practical insights that can help you understand industry trends, improve your skills, and plan your career development.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Develop a habit of continuous learning through updated course resources, learning activities, and available webinars or knowledge-sharing sessions.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Become familiar with relevant digital marketing tools, analytics platforms, and resources used in online marketing activities.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Build practical knowledge and confidence that can support your goals, whether you want to advance your career, work with businesses, or start a digital venture.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Learning Modules",
    description:
      "Build a strong foundation through learning modules covering SEO, content strategy, social media marketing, analytics, and other important digital marketing topics.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply your knowledge through practical exercises that help you understand campaign planning, content creation, digital strategies, and performance analysis.",
  },
  {
    title: "Industry Insights",
    description:
      "Learn about digital marketing practices, professional expectations, and changing industry trends through expert guidance and relevant examples.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Develop your knowledge according to your learning level and career interests with suitable topics and available learning formats.",
  },
  {
    title: "Mentorship for Guided Success",
    description:
      "Improve your understanding with learning guidance, feedback, and practical suggestions to help you progress throughout your journey.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Stay informed about changing platforms, technologies, and marketing practices through ongoing learning and available updated resources.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69b35] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d69b35]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c58a27]">
          {item.title}
        </h3>

        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingClassesAssam() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ad4c]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes in Assam
          </h1>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d69b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive Digital Marketing Classes in Assam. Our courses
              are designed to help you develop the knowledge and practical
              skills needed to understand today's digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner or an experienced marketing
              professional looking to improve your skills, Eduratnam provides
              a learning environment focused on practical knowledge,
              professional development, and continuous growth.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d69b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold tracking-wide text-white">
                LEARN. PRACTICE. GROW.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Course Features"
            title="Unlock the Power of Digital Marketing"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam brings together expert guidance, comprehensive learning
            content, practical activities, and flexible study formats to help
            you develop a strong foundation in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Enroll Today and Transform Your Future!
            </h3>

            <p className="text-[15px] leading-[1.9] text-white/80">
              Start developing your digital marketing skills with structured
              learning, practical exercises, and guidance from Eduratnam.
              Explore the available learning formats and take your next step
              toward professional growth.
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in empowering individuals to thrive in
            the digital age. With a focus on education, practical learning,
            and professional development, we aim to help learners understand
            the changing world of digital marketing and explore new
            possibilities.
          </p>

          <div className="mb-10 border-l-4 border-[#d69b35] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Our Vision
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our vision is to support personal and professional growth in
              the digital world by nurturing creative, knowledgeable, and
              forward-thinking learners who can use digital marketing
              strategies to support businesses and careers.
            </p>
          </div>

          <SectionHeading
            eyebrow="Why Eduratnam?"
            title="A Learning Experience Built Around Your Growth"
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Journey Begins Here
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner or an experienced professional,
              Eduratnam encourages you to keep learning, exploring, and
              improving. Become part of a learning community that values
              collaboration, practical knowledge, and digital excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires more than theoretical knowledge. Our approach combines
            practical experience, strategic thinking, expert guidance, and
            continuous learning to help learners understand the digital
            landscape confidently.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning That Supports Real-World Skills
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach encourages you to understand marketing
              concepts, practice relevant techniques, explore professional
              tools, and develop the confidence to apply your knowledge in
              different digital marketing situations.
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our learning experience focuses on building practical skills,
            understanding industry developments, and helping learners
            progress according to their individual goals.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <div
                key={index}
                className="flex gap-5 border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#d69b35] text-lg font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-[1.9] text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to explore the opportunities of digital marketing?
              Join Eduratnam and take part in a learning journey that
              emphasizes practical knowledge, professional guidance, and
              continuous development. Build your skills and move confidently
              toward your digital goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e4ad4c]">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
            Master Digital Marketing with Eduratnam
          </h2>

          <p className="mb-9 text-[15px] leading-[1.9] text-white/75">
            Take the next step toward your digital marketing goals. Learn
            essential skills, explore practical strategies, and develop your
            knowledge with Eduratnam's Digital Marketing Classes in Assam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}