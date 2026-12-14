
import React from "react";

const differentiators = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Learn digital marketing strategies designed with an understanding of the Chhattisgarh market and a broader global perspective. Develop skills that can be applied across different industries and locations.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Go beyond theoretical concepts through practical projects, case studies, and learning activities that help you understand how digital marketing works in real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing concepts, tools, and techniques through a curriculum designed to reflect current industry practices and evolving digital trends.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your knowledge according to your experience and goals. Whether you are a beginner or an experienced professional, the learning journey can support your individual requirements.",
  },
  {
    title: "Technology Integration",
    description:
      "Experience technology-supported learning through interactive online sessions, practical demonstrations, and digital tools that help make complex concepts easier to understand.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get guidance and constructive feedback from instructors to understand challenging topics, improve your practical skills, and make progress throughout your learning journey.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through learning activities and community interactions. Share ideas, discuss projects, and develop valuable professional connections.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We emphasize practical learning through projects, case studies, and demonstrations. This approach helps you apply theoretical concepts and understand how digital marketing strategies work in real-world situations.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different goals and experience levels. Our learning approach supports beginners as well as professionals who want to improve their existing digital marketing knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our course content focuses on essential digital marketing concepts and evolving industry practices. Learning materials are designed to help you understand current tools, platforms, and strategies.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through instructor-led sessions and practical explanations. Gain useful insights, understand important concepts, and receive guidance while exploring different areas of digital marketing.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "We use digital tools and interactive online learning methods to make education engaging. Practical demonstrations help you become familiar with the technology used in digital marketing.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Regular learning activities and constructive feedback help you identify your strengths, understand areas for improvement, and monitor your progress during the course.",
  },
  {
    title: "Community Engagement",
    description:
      "Become part of a collaborative learning environment where you can exchange ideas, discuss digital marketing topics, and learn alongside other students and professionals.",
  },
  {
    title: "Placement and Career Assistance",
    description:
      "Receive career guidance and placement assistance, where available, to help you understand job opportunities, prepare for professional roles, and plan your next career steps.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "After successfully completing the course requirements, you can receive an Eduratnam course-completion certificate that acknowledges your participation and learning.",
  },
  {
    title: "Continued Learning Resources",
    description:
      "Continue developing your knowledge through available learning materials and resources. Access to course content and updates is subject to the applicable course terms.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and build professional relationships through available community activities and learning interactions.",
  },
  {
    title: "Updated Learning Materials",
    description:
      "Explore additional learning resources and relevant updates when available to improve your understanding of changing digital marketing practices.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get career support and placement guidance, subject to availability. Learn about relevant job opportunities and prepare for roles in the digital marketing industry.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance on career planning, skill development, and professional growth to help you identify suitable opportunities in the digital marketing field.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized digital marketing topics to strengthen your knowledge and develop expertise in areas that match your career goals.",
  },
  {
    title: "Industry Exposure",
    description:
      "Participate in relevant learning events, webinars, workshops, or industry interactions where available to understand emerging trends and professional practices.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ item, index }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff3df] text-sm font-bold text-[#c48722] transition-all duration-300 group-hover:bg-[#d99b35] group-hover:text-white">
      {String(index + 1).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {item.title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {item.description}
      </p>
    </div>
  </div>
);

const DigitalMarketingOnlineClassChhattisgarh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4d] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class In Chhattisgarh
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d99b35]" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              LEARN • PRACTICE • GROW
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[40px]">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Welcome to Eduratnam, where learning meets innovation. Our
              digital marketing online class in Chhattisgarh is designed
              to help students, professionals, and entrepreneurs develop
              practical knowledge and understand the opportunities in the
              digital marketing industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From essential digital marketing concepts to practical
              applications, our learning approach helps you build skills
              and confidence to explore the evolving digital landscape.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-[#d99b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[320px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                EDURATNAM
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Learn Today, Grow Tomorrow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="ABOUT EDURATNAM"
            title="A Learning Experience Designed Around Your Growth"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in empowering individuals with the
            knowledge and skills needed to thrive in the dynamic world of
            digital marketing. Our mission is to provide a comprehensive
            online learning experience that makes digital marketing
            education accessible and engaging for learners in Chhattisgarh.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Expert-Led Courses",
                description:
                  "Learn important digital marketing concepts through expert-led instruction, practical explanations, and industry-oriented insights.",
              },
              {
                title: "Interactive Learning",
                description:
                  "Explore concepts through interactive online sessions, real-world examples, case studies, and practical learning activities.",
              },
              {
                title: "Tailored Curriculum",
                description:
                  "Study essential digital marketing topics through a structured curriculum suitable for beginners and experienced learners.",
              },
              {
                title: "Flexible Learning",
                description:
                  "Learn through online classes and available schedules that help you balance education with your personal and professional commitments.",
              },
              {
                title: "Placement Assistance",
                description:
                  "Get career guidance and placement support, subject to availability, to help you prepare for digital marketing opportunities.",
              },
              {
                title: "Community Support",
                description:
                  "Connect with fellow learners, exchange ideas, and participate in a collaborative environment that encourages continuous growth.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#d99b35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Embark on a Journey of Digital Excellence with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you aspire to become a digital marketing professional,
              improve your business knowledge, or explore an entrepreneurial
              journey, Eduratnam can help you take the first step. Join our
              online learning experience and discover new possibilities in
              the digital world.
            </p>
            <p className="mt-4 font-bold text-[#e5ad4d]">
              Join Eduratnam – Where Knowledge Meets Innovation!
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="WHY EDURATNAM"
            title="What Sets Apart Our Digital Marketing Online Class in Chhattisgarh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience where practical knowledge,
            industry-oriented education, and innovation come together.
            Our online classes are designed to help you understand digital
            marketing and develop skills for the evolving digital industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Innovate and Move Forward
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our digital marketing online class is designed to help learners
              understand industry practices, improve their knowledge, and
              prepare for the challenges and opportunities of the digital
              era. Experience a learning environment where expertise and
              innovation support your professional development.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="OUR LEARNING APPROACH"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in fostering a holistic learning
            experience that goes beyond conventional education. Our approach
            combines practical activities, expert instruction, technology,
            and continuous guidance to help learners develop digital
            marketing knowledge and skills.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b35] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Turning Knowledge into Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam's approach to digital marketing education is built
              on innovation, practical learning, and a commitment to learner
              development. Join us to strengthen your understanding and
              prepare yourself for the dynamic and competitive digital
              marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="YOUR NEXT STEP"
            title="Unlocking After-Course Benefits"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing your digital marketing online class in Chhattisgarh
            is an important milestone in your learning journey. At Eduratnam,
            we aim to support your continued development through learning
            resources, career guidance, and opportunities to strengthen
            your digital marketing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Goes Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue exploring new concepts, improving your skills, and
              building your professional knowledge. Course resources,
              additional benefits, and support services are provided
              according to applicable course terms and availability.
              Your learning journey can continue as you work toward your
              personal and professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4d]">
            START YOUR DIGITAL JOURNEY
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Build Your Future with Digital Marketing
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step toward developing valuable digital marketing
            skills with Eduratnam. Explore our online classes in Chhattisgarh
            and begin your journey toward learning, innovation, and
            professional growth.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingOnlineClassChhattisgarh;
