
import React from "react";

const features = [
  {
    title: "Expert-Led Courses",
    description:
      "Learn from experienced digital marketing instructors who share practical knowledge, industry insights, and guidance to help you understand the latest marketing strategies and tools.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in engaging online learning sessions featuring discussions, real-world case studies, practical exercises, and projects that connect theoretical concepts with practical applications.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering essential digital marketing areas. Whether you are a beginner or looking to upgrade your skills, the learning content supports different experience levels.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Learn with flexible online class schedules designed to help you balance your education with personal and professional commitments. Batch timings are subject to availability.",
  },
  {
    title: "Placement Assistance",
    description:
      "Prepare for career opportunities through resume guidance, interview preparation, career counselling, and placement assistance where opportunities are available.",
  },
  {
    title: "Community Support",
    description:
      "Connect with fellow learners and mentors, exchange ideas, participate in discussions, and develop a supportive learning network around digital marketing.",
  },
];

const differentiators = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Understand digital marketing opportunities with learning content that considers different market requirements while introducing strategies and practices used across the wider digital industry.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Move beyond theoretical learning through practical exercises, case studies, and project activities. Understand how digital marketing concepts can be applied to real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics, tools, and techniques through learning content designed to reflect changing industry practices and digital trends.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your learning journey around your existing knowledge, interests, and career goals. Whether you are a beginner or an experienced professional, focus on relevant learning areas.",
  },
  {
    title: "Technology Integration",
    description:
      "Experience technology-supported online learning through interactive sessions, demonstrations, digital resources, and practical tools that help explain modern marketing workflows.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance and feedback from experienced instructors. Get support in understanding challenging topics, improving practical skills, and planning your development.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners, instructors, and available learning communities. Exchange knowledge, discuss ideas, and build professional connections through learning interactions.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We prioritize practical learning to help you translate theoretical knowledge into useful skills. Explore real-world projects, case studies, and exercises through interactive online learning activities.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different goals and experience levels. Our learning approach encourages you to focus on relevant topics and develop skills according to your individual learning needs.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study important digital marketing concepts and practices through structured learning content covering SEO, social media, content marketing, analytics, and other essential areas.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who bring practical perspectives and industry knowledge into online sessions. Understand concepts through explanations, examples, and guided activities.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Make use of online learning tools, interactive sessions, digital resources, and practical demonstrations to experience a more engaging and accessible learning environment.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your progress through learning activities and assessments. Receive constructive feedback to identify improvement areas and strengthen your understanding of digital marketing concepts.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in collaborative learning activities and connect with other learners. Share ideas, discuss challenges, and develop your knowledge through community interaction.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career development support through resume-building guidance, interview preparation, career counselling, and placement assistance where suitable opportunities are available.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully fulfilling the applicable course requirements and assessments. It can help document the training you have completed.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available learning materials and important concepts according to the access period and terms applicable to your selected course.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and available community activities. Exchange experiences, discuss industry developments, and build meaningful learning connections.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore available learning materials, webinars, workshops, and additional resources to strengthen your knowledge and understand new developments in digital marketing.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get support in preparing for relevant professional opportunities through resume guidance, interview preparation, career resources, and placement assistance where available. Employment is not guaranteed.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance on digital marketing career paths, specialization options, skill development, and professional growth to help plan your next steps.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs that may help you deepen your knowledge in specific areas of digital marketing.",
  },
  {
    title: "Industry Events and Networking",
    description:
      "Participate in relevant networking activities, learning events, workshops, and industry interactions where available to expand your knowledge and professional connections.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a35]">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div className="mt-5 h-[3px] w-16 bg-[#d49a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-extrabold text-[#d49a35]">
        {String(number).padStart(2, "0")}
      </div>

      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c28b2d]">
          {title}
        </h3>

        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingOnlineClassArunachalPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0aa45]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class
          </h1>

          <p className="mt-3 text-base font-medium text-gray-200 sm:text-lg">
            In Arunachal Pradesh
          </p>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d49a35]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d49a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d49a35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive{" "}
              <strong className="text-[#173957]">
                digital marketing online class in Arunachal Pradesh
              </strong>
              , helping students, professionals, and entrepreneurs
              understand the full potential of the digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online learning approach combines expert guidance,
              interactive sessions, practical activities, and flexible
              learning options to help you develop digital marketing
              knowledge alongside your personal and professional
              commitments.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d49a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e0aa45]">
                Learn • Practice • Grow
              </p>

              <p className="mt-1 text-lg font-bold">Eduratnam</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Education"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam aims to make digital marketing education accessible
            through structured online learning. We focus on practical
            understanding, relevant curriculum, expert-led instruction,
            and an engaging learning environment that supports learners at
            different stages of their professional journey.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d49a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                Our mission is to provide meaningful digital marketing
                learning experiences that help individuals develop relevant
                knowledge, practical skills, and confidence to participate
                in the growing digital economy.
              </p>
            </div>

            <div className="border-l-4 border-[#d49a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Philosophy
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We believe in combining theory with practical application.
                Through interactive online sessions, guided exercises,
                mentorship, and continuous learning, we encourage learners
                to develop skills that can be applied in real situations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam?"
            title="What Sets Apart Our Digital Marketing Online Class in Arunachal Pradesh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover the features that make our online learning experience
            engaging and career-focused. From expert-led instruction to
            flexible schedules, we aim to help you develop the knowledge
            and confidence needed in the digital marketing field.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on a Journey of Digital Excellence with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you aspire to become a digital marketing professional,
              enhance your business knowledge, or explore a new
              entrepreneurial venture, Eduratnam can support your learning
              journey. Join our digital marketing online class in Arunachal
              Pradesh and take the first step towards developing valuable
              digital skills.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Difference"
            title="Discover the Distinctive Features of Our Online Learning"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing online class focuses on practical
            understanding, customized learning, modern learning tools, and
            mentorship. Explore the features that support your development
            as a digital marketing learner.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Knowledge Meets Innovation
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Experience a learning environment where practical knowledge,
              technology, and expert guidance come together. Join Eduratnam
              and take meaningful steps towards your digital marketing
              career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Online Learning"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in fostering a holistic learning
            experience that goes beyond conventional education. Our approach
            to delivering a digital marketing online class in Arunachal
            Pradesh focuses on practical skills, customized learning,
            technology, and continuous improvement.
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
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Unlocking New Opportunities Beyond Your Online Class"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing your online class is an important milestone in your
            learning journey. At Eduratnam, we encourage continued growth
            through available learning resources, career guidance,
            mentorship, and opportunities to strengthen your digital
            marketing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Learning Journey Continues with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue developing your skills, exploring new digital
              marketing strategies, and learning about changing industry
              trends. Your commitment to continuous improvement can help
              you build a stronger foundation for future opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0aa45]">
            Start Learning Online
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-[40px]">
            Take Your First Step Towards Digital Excellence
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d49a35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Join Eduratnam's digital marketing online class in Arunachal
            Pradesh. Learn from experienced instructors, explore practical
            digital marketing concepts, and work towards your professional
            goals with flexible online learning.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d49a35] px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}