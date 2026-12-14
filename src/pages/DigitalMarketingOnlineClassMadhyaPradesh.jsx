
import React from "react";

const aboutFeatures = [
  {
    title: "Expert-Led Courses",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world strategies beyond textbook concepts.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Our online learning approach includes interactive sessions, real-world case studies, and practical projects to help you apply digital marketing concepts.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Our curriculum covers essential areas of digital marketing and supports both beginners and learners who want to improve their existing skills.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Flexible learning options help students, working professionals, and entrepreneurs balance their learning with personal and professional commitments.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and placement assistance to help you explore suitable opportunities in the digital marketing industry.",
  },
  {
    title: "Community Support",
    description:
      "Connect with fellow learners, exchange ideas, participate in discussions, and develop professional relationships through a collaborative learning environment.",
  },
];

const whatSetsApart = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Learn digital marketing concepts with an understanding of local market requirements and strategies that can be applied across different industries and geographical markets.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Work with practical projects, case studies, and marketing exercises that help you understand how digital marketing strategies are used in real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics and tools with learning content designed to reflect changing industry practices and current marketing requirements.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, the learning approach helps you focus on the topics and skills that match your goals.",
  },
  {
    title: "Technology Integration",
    description:
      "Understand digital marketing tools and technologies through practical demonstrations, interactive online sessions, and guided learning activities.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive guidance and constructive feedback from instructors to help you understand concepts, improve your skills, and work through learning challenges.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with learners and professionals, exchange knowledge, and build useful connections that can support your professional development.",
  },
];

const ourApproach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We focus on practical learning through projects, case studies, and marketing exercises so that you can translate theoretical knowledge into useful skills.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Our learning approach supports beginners as well as experienced professionals who want to develop advanced digital marketing knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing concepts and strategies through course content designed around evolving industry practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors who bring practical knowledge and professional insights into the online classroom.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Use digital tools, online learning resources, and interactive sessions to understand the technologies used in modern marketing.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your progress through learning activities and constructive feedback that help you identify areas for improvement.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in collaborative learning, discussions, and knowledge-sharing activities with other learners and professionals.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, interview preparation, and assistance in exploring relevant digital marketing job opportunities.",
  },
];

const afterCourseBenefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate from Eduratnam after successfully completing the applicable course requirements.",
  },
  {
    title: "Continued Learning Support",
    description:
      "Continue improving your knowledge with available learning resources and course-related materials, subject to the applicable course access terms.",
  },
  {
    title: "Learner Community",
    description:
      "Stay connected with fellow learners and professionals to exchange ideas, discuss industry developments, and share experiences.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore relevant learning materials, webinars, and other available resources to stay informed about digital marketing tools and strategies.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Receive placement guidance and support in identifying relevant job opportunities based on your skills, interests, and career goals.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Get guidance on career planning, professional development, interview preparation, and opportunities in the digital marketing field.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs to strengthen your knowledge in specific areas of digital marketing.",
  },
  {
    title: "Industry Exposure",
    description:
      "Stay connected with digital marketing developments through available industry events, webinars, seminars, and professional learning opportunities.",
  },
];

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69a32]" />
    {description && (
      <p className="mt-5 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    )}
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a32]">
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

const InfoCard = ({ title, description }) => (
  <div className="border-l-[3px] border-[#d69a32] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const DigitalMarketingOnlineClassMadhyaPradesh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[180px] items-center justify-center overflow-hidden bg-[#071b2b] px-5 py-12 sm:min-h-[210px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e3aa48]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class In Madhya Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d69a32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              digital marketing online class in Madhya Pradesh, helping
              students, professionals, and entrepreneurs understand the
              opportunities of the digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to start a career, improve your professional
              skills, or promote your own business, our learning approach
              focuses on practical knowledge, industry insights, and
              skill development.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d69a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
              className="relative z-10 h-[340px] w-full object-cover shadow-lg sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e3aa48]">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam Education</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Learn Digital Marketing with Eduratnam"
            description="Our online digital marketing classes are designed to create an engaging learning experience through expert guidance, practical activities, flexible learning options, and a supportive learning community."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutFeatures.map((item, index) => (
              <InfoCard
                key={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Embark on a Journey of Digital Excellence with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-white/85">
              Whether you aspire to become a digital marketing professional,
              improve your business knowledge, or start an entrepreneurial
              journey, Eduratnam can help you build relevant digital marketing
              skills. Explore our online classes in Madhya Pradesh and take
              the next step towards your learning and career goals.
            </p>
            <p className="mt-4 font-bold text-[#e3aa48]">
              Join Eduratnam – Where Knowledge Meets Innovation!
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="What Sets Apart Our Digital Marketing Online Class in Madhya Pradesh?"
            description="Discover a learning experience that combines practical knowledge, expert instruction, flexible learning, and professional development to help you understand the digital marketing industry."
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {whatSetsApart.map((item, index) => (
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
              A Learning Experience Designed for Your Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam combines innovation, practical learning, and industry
              knowledge to help learners prepare for the challenges and
              opportunities of the digital era. Join our online learning
              environment and work towards building a successful digital
              marketing career.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery at Eduratnam"
            description="Our approach to delivering a digital marketing online class in Madhya Pradesh focuses on developing practical skills, strengthening digital knowledge, and helping learners grow in the evolving digital marketing landscape."
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {ourApproach.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Knowledge into Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From hands-on projects to expert-led instruction and continuous
              feedback, every part of our learning approach is designed to
              support your development. Learn, practice, and build the
              confidence to explore opportunities in digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Unlocking After-Course Benefits"
            description="Completing an online digital marketing class is an important step in your learning journey. Eduratnam focuses on continued development through learning support, career guidance, and opportunities to strengthen your professional skills."
          />

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourseBenefits.map((item, index) => (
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
              Your Growth Goes Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our after-course support is intended to help you continue
              learning, explore professional opportunities, and develop your
              digital marketing knowledge. Your progress depends on your
              practice, dedication, and the opportunities you pursue.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e3aa48]">
            Start Your Learning Journey
          </p>

          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Build Your Future with Digital Marketing Skills
          </h2>

          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d69a32]" />

          <p className="mb-8 text-[15px] leading-[1.95] text-white/80">
            Take the next step towards your digital marketing goals with
            Eduratnam. Learn from experienced instructors, develop practical
            skills, and explore new opportunities in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingOnlineClassMadhyaPradesh;