
import React from "react";

const aboutFeatures = [
  {
    title: "Expert-Led Courses",
    description:
      "Learn from experienced digital marketing professionals and gain practical insights that go beyond textbook knowledge.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in interactive online sessions, real-world case studies, and hands-on projects that help you apply digital marketing concepts.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Follow a carefully curated curriculum covering essential digital marketing skills, suitable for beginners and experienced learners.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Learn with flexible online class schedules that help you balance your professional, educational, and personal commitments.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and placement assistance to help you explore opportunities in digital marketing.",
  },
  {
    title: "Community Support",
    description:
      "Connect with fellow learners, exchange ideas, collaborate on projects, and grow through a supportive learning environment.",
  },
];

const uniqueFeatures = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Understand Gujarat's local business environment while developing digital marketing skills that can be applied across different markets.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Work with practical projects, case studies, and marketing scenarios to understand how digital strategies are implemented.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore relevant digital marketing concepts, tools, and techniques aligned with changing industry practices.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your learning journey according to your current knowledge, interests, career goals, and skill requirements.",
  },
  {
    title: "Cutting-Edge Technology Integration",
    description:
      "Understand modern digital marketing tools and technologies through interactive sessions and practical demonstrations.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive guidance, feedback, and learning support to help you understand challenging concepts and improve your skills.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with learners and professionals, exchange knowledge, and develop valuable professional connections.",
  },
];

const learningApproach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "Apply theoretical concepts through practical assignments, real-world projects, case studies, and marketing exercises.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, learn through content designed around your individual learning needs.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore updated digital marketing concepts and techniques to stay familiar with the changing digital landscape.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who bring practical knowledge and industry perspectives into online classes.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Use modern digital tools, online learning resources, and interactive sessions to strengthen your understanding.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Evaluate your progress through assignments and learning activities while receiving constructive feedback.",
  },
  {
    title: "Community Engagement",
    description:
      "Collaborate with fellow learners, exchange ideas, and develop connections that support your learning journey.",
  },
  {
    title: "Placement Assistance",
    description:
      "Access career guidance and placement assistance to help prepare for potential digital marketing opportunities.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a certificate of course completion from Eduratnam, subject to the applicable course requirements.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available learning materials and course resources according to the access terms of your enrolled program.",
  },
  {
    title: "Alumni and Learner Community",
    description:
      "Stay connected with fellow learners and build professional relationships through available community opportunities.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore additional learning materials, webinars, and workshops when available to strengthen your digital marketing knowledge.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get guidance on job opportunities, applications, and career preparation to support your entry into the digital marketing field.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Seek career-related guidance and mentorship to identify suitable roles and plan your professional development.",
  },
  {
    title: "Advanced Course Opportunities",
    description:
      "Explore advanced courses and specialized learning opportunities to expand your digital marketing expertise.",
  },
  {
    title: "Industry Event Opportunities",
    description:
      "Discover relevant seminars, workshops, and industry events that can help you learn about emerging trends and connect with professionals.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-[#d99a35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex-shrink-0 pt-1 text-2xl font-bold text-[#d99a35]">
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

function InfoCard({ title, description }) {
  return (
    <div className="border-l-[3px] border-[#d99a35] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function DigitalMarketingOnlineClassGujarat() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5aa49]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class In Gujarat
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a35]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a35]" />
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              and practical digital marketing online class in Gujarat.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Whether you are a student, working professional, entrepreneur,
              or business owner, our online learning approach helps you
              understand the digital landscape and develop skills for
              professional growth.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="A Complete Online Learning Experience"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our digital marketing online classes combine expert guidance,
            interactive learning, practical assignments, and flexible study
            options to help learners build a strong foundation in digital
            marketing.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {aboutFeatures.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Journey CTA Strip */}
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-[1150px] border-l-4 border-[#d99a35] bg-[#f6f8fb] px-7 py-8 md:px-10">
          <h2 className="mb-4 text-2xl font-bold text-[#173957]">
            Embark on a Journey of Digital Excellence with Eduratnam
          </h2>
          <p className="text-[15px] leading-[2] text-gray-600">
            Whether you aspire to become a digital marketing professional,
            improve your business knowledge, or explore an entrepreneurial
            venture, Eduratnam can support your learning journey. Join our
            online classes and take a step towards developing practical
            digital marketing skills.
          </p>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="What Sets Apart Our Digital Marketing Online Class in Gujarat?"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Discover a learning experience where local market understanding,
            practical knowledge, modern technology, and expert guidance come
            together to support your digital marketing development.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueFeatures.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-8 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="text-[15px] leading-[2] text-gray-200">
              Build your understanding of digital marketing through
              interactive learning, practical activities, and guidance.
              Develop skills that can help you explore opportunities in
              the evolving digital era.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in creating a holistic learning
            experience that goes beyond conventional education. Our approach
            focuses on transforming theoretical knowledge into practical
            digital marketing skills.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem
                key={item.title}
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
            eyebrow="Beyond The Classroom"
            title="Unlocking After-Course Benefits"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Completing an online class is an important milestone in your
            learning journey. Eduratnam aims to support continued learning
            and career development through relevant resources, guidance,
            and opportunities, subject to applicable course terms.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Keep developing your skills, exploring new marketing
              techniques, and building your professional confidence.
              Eduratnam encourages continuous learning as you move forward
              in the digital marketing industry.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5aa49]">
            Start Your Digital Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>
          <p className="mb-9 text-[15px] leading-[2] text-gray-200">
            Take the next step towards your digital marketing goals.
            Explore our online classes, learn practical skills, and prepare
            yourself for opportunities in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
