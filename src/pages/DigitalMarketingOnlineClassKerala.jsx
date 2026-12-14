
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

const ContentItem = ({ number, title, children }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
      {number}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {children}
      </p>
    </div>
  </div>
);

const features = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Learn digital marketing concepts with an understanding of local market requirements and a broader global perspective. Develop skills that can be applied across different industries and geographical markets.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Understand practical applications through hands-on projects, case studies, and learning activities that help connect digital marketing concepts with real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics, tools, and strategies through a curriculum designed to reflect current industry practices and evolving technologies.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your understanding according to your current knowledge and learning goals, whether you are starting as a beginner or improving existing digital marketing skills.",
  },
  {
    title: "Technology Integration",
    description:
      "Experience online learning through digital tools, interactive sessions, and practical activities that support a more engaging learning environment.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get guidance and feedback from instructors to help understand difficult concepts, improve practical skills, and progress through your learning journey.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through available online learning activities, discussions, workshops, and community interactions.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We emphasize practical learning through projects, case studies, and simulations that help you apply digital marketing concepts in an interactive online environment.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Our learning approach considers different experience levels and learning objectives, helping beginners and experienced learners develop relevant digital marketing knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics with learning content designed around current industry practices, tools, and emerging trends.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who share practical knowledge, professional insights, and guidance during online learning sessions.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Use digital learning tools, interactive online sessions, and practical activities to understand how technology supports modern digital marketing education.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your learning progress through available assignments, assessments, and constructive feedback that can help you identify areas for improvement.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in learning discussions, collaborative activities, and networking opportunities with fellow learners and professionals.",
  },
  {
    title: "Placement Assistance",
    description:
      "Receive career guidance, resume preparation support, interview preparation, and assistance in exploring relevant digital marketing opportunities.",
  },
];

const benefits = [
  {
    title: "Course Completion Certification",
    description:
      "Receive a certificate after successfully completing the course requirements. It can help document your learning experience and digital marketing skill development.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available learning materials and important concepts according to the access period and terms provided with your enrollment.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners and alumni through available community activities and networking opportunities.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore additional learning materials, webinars, workshops, and updated resources when available to continue improving your knowledge.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get support with resume preparation, interview readiness, and guidance in exploring relevant job opportunities in the digital marketing field.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance on career paths, digital marketing specializations, and professional development from instructors and available mentors.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs that can help you develop deeper knowledge in specific areas of digital marketing.",
  },
  {
    title: "Industry Events and Networking",
    description:
      "Participate in available online or offline events, seminars, and networking sessions to learn about industry developments and connect with professionals.",
  },
];

const DigitalMarketingOnlineClassKerala = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Kerala
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              and practical{" "}
              <strong className="text-[#173957]">
                digital marketing online class in Kerala
              </strong>
              , helping students, professionals, and entrepreneurs understand
              the full potential of the digital landscape.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our online learning experience focuses on expert-led instruction,
              interactive sessions, practical projects, and a curriculum
              designed to address different learning requirements.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to start a digital marketing career, improve
              your professional skills, or promote your business online,
              Eduratnam can help you build a foundation for your goals.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[350px] w-full object-cover shadow-xl md:h-[420px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px] text-white">
                Learn. Practice. Grow.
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
            title="Embark on a Journey of Digital Excellence with Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Whether you aspire to become a digital marketing professional,
            enhance your business knowledge, or begin an entrepreneurial
            venture, Eduratnam aims to support your learning journey through
            structured online education and practical digital marketing
            knowledge.
          </p>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Learning Focus
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We focus on making digital marketing concepts easier to
                understand through expert-led sessions, interactive learning,
                practical assignments, and relevant examples.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We aim to create a supportive learning environment where
                students, working professionals, and entrepreneurs can
                strengthen their digital marketing knowledge and skills.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Key Features"
            title="What Sets Apart Our Digital Marketing Online Class in Kerala?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover the features of Eduratnam's online digital marketing
            learning experience, designed to help learners develop practical
            knowledge and understand the changing digital industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Innovation and Practical Knowledge
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam brings together structured learning, practical
              activities, and guidance to help you understand the challenges
              and opportunities of the digital marketing industry.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in providing a holistic online learning
            experience that goes beyond conventional education. Our approach
            focuses on developing practical skills and helping learners
            understand the evolving digital marketing landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Knowledge into Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and explore a learning approach that combines
              digital education, instructor guidance, and practical activities
              to help you move forward in your digital marketing journey.
            </p>
          </div>

        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="Unlocking After-Course Benefits"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our digital marketing online class in Kerala is an
            important step in your learning journey. Eduratnam aims to provide
            continued learning support and career guidance to help you explore
            opportunities in digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.description}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Success is a Continuous Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue learning, improving your skills, and exploring new
              possibilities with Eduratnam. Make the most of available
              learning resources and career development support as you
              progress in the digital marketing field.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">

        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Join Eduratnam
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards digital excellence with our online
            digital marketing classes in Kerala. Learn, practice, and develop
            skills that can support your professional and entrepreneurial goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>

        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingOnlineClassKerala;
