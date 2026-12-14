
import React from "react";

const aboutItems = [
  {
    title: "Expert-Led Courses",
    description:
      "Learn from instructors with practical digital marketing knowledge and industry experience. Understand important concepts through expert guidance, relevant examples, and practical insights.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Experience an engaging online learning environment through available live sessions, case studies, discussions, and practical projects. Apply theoretical concepts to real-world marketing scenarios.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore a structured curriculum covering essential digital marketing topics. Whether you are a beginner or want to improve your existing knowledge, learning content can support different skill levels.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available online class schedules and learning formats to balance your professional, educational, and personal commitments.",
  },
  {
    title: "Career Support",
    description:
      "Get career guidance, resume preparation suggestions, and interview preparation support. Placement assistance may be available depending on program terms and suitable opportunities.",
  },
  {
    title: "Community Support",
    description:
      "Connect with fellow learners and instructors through available learning activities. Exchange ideas, discuss digital marketing concepts, and build valuable learning connections.",
  },
];

const distinguishingItems = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Understand digital marketing practices relevant to businesses and audiences in Maharashtra while exploring strategies and concepts used across the global digital landscape.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Go beyond theoretical learning through practical exercises, case studies, and project-based activities. Understand how marketing strategies can be applied to real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn important digital marketing topics and techniques aligned with current industry practices. Explore SEO, social media, content marketing, paid advertising, and analytics.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your learning journey according to your current knowledge, interests, and professional goals. Develop a foundation or strengthen specific digital marketing skills.",
  },
  {
    title: "Technology Integration",
    description:
      "Understand the use of digital platforms, marketing tools, and analytics technologies through available online learning activities and practical demonstrations.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance and constructive suggestions from instructors. Get support in understanding challenging concepts and improving your practical knowledge.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with fellow learners and instructors through available online learning activities. Share ideas, discuss industry developments, and build professional connections.",
  },
];

const approachItems = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We emphasize practical learning through projects, case studies, and simulations. Apply digital marketing concepts in interactive learning activities and develop a better understanding of campaign execution.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different goals and experience levels. Our learning approach supports beginners as well as professionals who want to improve their existing digital marketing knowledge.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore a curriculum covering essential digital marketing topics and practices. Learning content focuses on helping students understand changing platforms, tools, and marketing strategies.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with practical experience in digital marketing. Gain insights, explanations, and guidance that help you understand different aspects of the digital industry.",
  },
  {
    title: "Technology-Driven Learning",
    description:
      "Use available online learning platforms and digital tools to support your education. Interactive sessions and practical demonstrations help create an engaging learning experience.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your learning progress through available assignments, assessments, and feedback. Understand your strengths and identify areas where additional practice can help.",
  },
  {
    title: "Community Engagement",
    description:
      "Connect with other learners and instructors through available community activities. Participate in discussions, exchange ideas, and learn from different perspectives.",
  },
  {
    title: "Placement Assistance",
    description:
      "Prepare for professional opportunities through career guidance, resume support, and interview preparation. Placement assistance depends on program terms and available opportunities.",
  },
];

const afterCourseItems = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully fulfilling the applicable program requirements. Use it to document your learning experience and the knowledge you have developed.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available course materials according to the access duration and conditions of your selected program. Review important concepts and strengthen your understanding.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Stay connected with fellow learners through available community activities. Exchange knowledge, discuss industry developments, and build useful professional relationships.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore additional learning materials, webinars, and workshops where available. Continue improving your knowledge of digital marketing tools, platforms, and strategies.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get career support through resume guidance, interview preparation, and information about relevant job opportunities. Placement assistance is subject to program terms and availability.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance on career paths, digital marketing specializations, professional development, and skills that may help you prepare for different industry roles.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs to deepen your understanding of particular digital marketing areas and continue developing your skills.",
  },
  {
    title: "Industry Events and Networking",
    description:
      "Participate in relevant events, seminars, and networking activities where available. Connect with other learners and stay informed about developments in digital marketing.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d99b36]" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d99b36] text-sm font-bold text-[#d99b36] transition-colors duration-300 group-hover:bg-[#d99b36] group-hover:text-white">
      {String(number).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {description}
      </p>
    </div>
  </div>
);

const DigitalMarketingOnlineClassMaharashtra = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e2ad50] sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Maharashtra
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99b36]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-5 h-[3px] w-16 bg-[#d99b36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive{" "}
              <strong className="text-[#173957]">
                digital marketing online class in Maharashtra
              </strong>{" "}
              that helps students, professionals, and entrepreneurs understand
              the opportunities of the digital landscape.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our online learning approach combines structured lessons,
              practical activities, and expert guidance to help learners
              understand important digital marketing concepts.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are starting from the basics or improving your
              existing skills, Eduratnam provides learning opportunities
              designed to support your digital marketing journey.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-32 w-32 border-r-[5px] border-t-[5px] border-[#d99b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[350px] w-full object-cover shadow-xl md:h-[420px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              Learn Online. Grow Professionally.
            </div>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Your Trusted Partner in Digital Learning"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing an engaging learning environment
            for individuals who want to develop digital marketing knowledge.
            Our online learning approach combines relevant course content,
            practical understanding, and learning guidance to support
            different educational and professional goals.
          </p>

          <div className="grid gap-7 md:grid-cols-2">
            {aboutItems.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b36] bg-white p-7 shadow-sm md:p-8"
              >
                <h3 className="mb-3 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.95] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-white">
              Embark on a Journey of Digital Excellence
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              Whether you aspire to become a digital marketing professional,
              improve your business knowledge, or explore entrepreneurship,
              Eduratnam can support your learning journey. Discover our
              digital marketing online class in Maharashtra and take the
              first step towards developing your digital skills.
            </p>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title="A Distinctive Online Digital Marketing Learning Experience"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience designed to combine practical
            knowledge, flexible learning, and industry-oriented education.
            Our approach helps learners understand the changing requirements
            of the digital marketing industry.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {distinguishingItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b36] bg-[#f6f8fb] p-6 md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Knowledge Meets Innovation
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our goal is to create a learning environment where innovation
              meets practical knowledge. Develop your understanding of
              digital marketing and prepare to explore the opportunities of
              the digital era with Eduratnam.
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
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in fostering a holistic learning
            experience that goes beyond conventional education. Our approach
            to delivering a digital marketing online class in Maharashtra
            focuses on practical skills, industry knowledge, technology, and
            continuous improvement.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {approachItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-6 shadow-sm md:p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Transform Knowledge into Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join a learning journey where theoretical concepts are
              connected with practical activities. Develop your digital
              marketing knowledge with expert guidance and a structured
              approach designed to support your professional growth.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Unlock Opportunities Beyond the Online Classroom"
          />

          <p className="mb-8 max-w-5xl text-[15px] leading-[1.95] text-gray-600">
            Completing an online class in Maharashtra can be an important
            milestone in your digital marketing journey. Eduratnam aims to
            support continued development through learning resources,
            professional guidance, and available post-course opportunities.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {afterCourseItems.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Continues with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with new platforms,
              technologies, and strategies. Keep learning, explore new
              opportunities, and strengthen your professional skills.
              Eduratnam encourages continuous development beyond the
              classroom.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2ad50]">
            Start Learning Online
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Join Eduratnam's Digital Marketing Online Class in Maharashtra
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d99b36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Take the next step towards digital excellence. Explore online
            learning opportunities, develop practical knowledge, and build
            skills that can support your career and business goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingOnlineClassMaharashtra;
