
import React from "react";

const courseFeatures = [
  {
    title: "Local Expertise, Global Perspective",
    text: "Learn digital marketing concepts with an understanding of local market requirements and global industry practices. Develop skills that can be applied across different markets and business environments.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    text: "Build practical understanding through case studies, hands-on projects, exercises, and marketing simulations that connect theoretical concepts with real-world applications.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore relevant digital marketing topics, tools, and strategies. The curriculum covers essential areas and can evolve with changes in the digital marketing industry.",
  },
  {
    title: "Customized Learning Paths",
    text: "Whether you are a beginner or an experienced professional, develop your knowledge through learning activities suited to your current skills and learning goals.",
  },
  {
    title: "Technology Integration",
    text: "Experience online learning through interactive sessions and relevant digital tools that support practical understanding of digital marketing concepts.",
  },
  {
    title: "Personalized Mentorship",
    text: "Receive guidance, feedback, and learning support from instructors to help you understand challenging topics and improve your digital marketing skills.",
  },
  {
    title: "Networking Opportunities",
    text: "Connect with fellow learners and participate in available learning activities to exchange ideas, collaborate, and build professional connections.",
  },
];

const learningApproach = [
  {
    title: "Hands-On Learning Experience",
    text: "Apply theoretical knowledge through practical projects, case studies, exercises, and simulations in an interactive online learning environment.",
  },
  {
    title: "Customized Learning Paths",
    text: "Follow a learning approach that supports beginners as well as professionals looking to strengthen or expand their existing digital marketing knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore digital marketing concepts and strategies that reflect current industry practices, including SEO, social media, content marketing, and paid advertising.",
  },
  {
    title: "Expert-Led Instruction",
    text: "Learn from experienced instructors who bring practical knowledge and industry perspectives into the online classroom.",
  },
  {
    title: "Technology-Driven Innovation",
    text: "Use relevant digital tools and interactive online learning methods to understand how technology supports modern marketing activities.",
  },
  {
    title: "Continuous Assessment and Feedback",
    text: "Track your progress through learning activities and assessments. Receive constructive feedback to identify areas for improvement.",
  },
  {
    title: "Community Engagement",
    text: "Interact with other learners, exchange ideas, and explore collaborative learning opportunities that support professional development.",
  },
  {
    title: "Placement Assistance",
    text: "Get career guidance, resume preparation support, interview tips, and assistance in exploring relevant digital marketing opportunities.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    text: "Receive a certificate after successfully completing the applicable course requirements. It can help document your learning and acquired digital marketing skills.",
  },
  {
    title: "Course Content Access",
    text: "Revisit available course content and learning materials according to the access period and terms applicable to your enrolled program.",
  },
  {
    title: "Alumni Community",
    text: "Stay connected with fellow learners and alumni to exchange knowledge, share experiences, and explore professional networking opportunities.",
  },
  {
    title: "Continuous Learning Resources",
    text: "Explore available learning materials, webinars, workshops, and educational resources to continue developing your digital marketing knowledge.",
  },
  {
    title: "Job Placement Assistance",
    text: "Get support in exploring career opportunities through resume guidance, interview preparation, and information about relevant job openings. Placement is not guaranteed.",
  },
  {
    title: "Career Guidance and Mentorship",
    text: "Receive guidance on digital marketing career paths, professional development, and specialization options to help plan your next steps.",
  },
  {
    title: "Advanced Learning Opportunities",
    text: "Explore available advanced courses and specialized learning programs to strengthen your knowledge in specific areas of digital marketing.",
  },
  {
    title: "Industry Events and Networking",
    text: "Participate in relevant events, seminars, workshops, and networking opportunities where available to learn about industry developments.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, text }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-[#d99b32]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b32] bg-white p-6 shadow-[0_5px_25px_rgba(20,45,70,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[14px] leading-[1.9] text-gray-600">{text}</p>
    </div>
  );
}

export default function DigitalMarketingOnlineClassHaryana() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4c]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Haryana
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* INTRO */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>
            <p className="mb-5 text-[15px] leading-[2] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              digital marketing online class in Haryana, helping students,
              professionals, and entrepreneurs understand the full potential
              of the digital landscape.
            </p>
            <p className="text-[15px] leading-[2] text-gray-600">
              Through expert guidance, interactive online sessions, practical
              learning activities, and flexible learning options, we aim to
              create an engaging learning experience for every learner.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN • CONNECT • GROW
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT FEATURES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Learn With Us"
            title="A Better Online Learning Experience with Eduratnam"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Our online classes are designed to support learners with
            professional guidance, interactive learning, and a curriculum
            covering the essential areas of digital marketing. Whether you
            want to begin your career, improve your professional skills, or
            grow your business, Eduratnam can support your learning journey.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Expert-Led Courses"
              text="Learn from experienced professionals and gain practical insights into digital marketing tools, strategies, and industry practices."
            />
            <InfoCard
              title="Interactive Learning Environment"
              text="Explore live online sessions, case studies, and practical projects where available to connect theoretical knowledge with practical applications."
            />
            <InfoCard
              title="Tailored Curriculum"
              text="Study essential digital marketing topics through a curriculum designed to support beginners as well as learners looking to improve existing skills."
            />
            <InfoCard
              title="Flexible Learning Options"
              text="Explore flexible class schedules that can help you balance your learning with professional and personal commitments."
            />
            <InfoCard
              title="Placement Assistance"
              text="Get career guidance and assistance in exploring internships and job opportunities relevant to your skills."
            />
            <InfoCard
              title="Community Support"
              text="Connect with fellow learners, exchange ideas, participate in discussions, and develop professional connections."
            />
          </div>

          <div className="mt-10 border-l-[3px] border-[#d99b32] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on a Journey of Digital Excellence
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you aspire to become a digital marketing professional,
              enhance your business knowledge, or explore entrepreneurship,
              Eduratnam can be your learning partner. Join our online classes
              and take the first step towards developing your digital skills.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Distinctive Features"
            title="What Sets Apart Our Digital Marketing Online Class in Haryana?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Discover a learning experience that combines local market
            understanding, practical knowledge, updated learning content, and
            interactive online education to help you prepare for the digital
            marketing industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseFeatures.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Knowledge Meets Innovation
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our online learning experience aims to prepare you to understand
              the challenges and opportunities of the digital era. Develop
              practical knowledge and build confidence through guided
              learning with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe in providing a holistic learning
            experience that goes beyond conventional education. Our approach
            focuses on practical skills, personalized guidance, technology,
            and continuous improvement to help learners navigate the evolving
            digital marketing landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {learningApproach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border border-gray-200 bg-white p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Practice, and Progress
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              From hands-on learning and expert instruction to assessments
              and career support, our approach is designed to help you
              transform theoretical knowledge into useful digital marketing
              skills.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Online Class"
            title="Unlocking After-Course Benefits"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Completing your online class is an important milestone and can
            become the starting point for continued professional growth.
            Eduratnam aims to support learners through available resources,
            career guidance, and opportunities for further development.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Goes Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Continue exploring digital marketing trends, strengthen your
              professional skills, connect with other learners, and discover
              new opportunities through continuous learning.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4c]">
            Start Your Online Learning Journey
          </p>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Join the Digital Marketing Online Class in Haryana
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99b32]" />

          <p className="mb-9 text-[15px] leading-[2] text-white/75">
            Take the next step towards digital excellence with Eduratnam.
            Learn essential concepts, develop practical skills, and prepare
            yourself to explore opportunities in the dynamic world of digital
            marketing.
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
