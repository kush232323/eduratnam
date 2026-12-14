
import React from "react";

const aboutFeatures = [
  {
    title: "Expert-Led Courses",
    description:
      "Learn from experienced instructors who share practical knowledge, industry insights, and an understanding of the changing digital marketing landscape.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Explore live learning sessions, real-world case studies, practical assignments, and projects that help connect theoretical concepts with practical applications.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Study essential digital marketing topics through a structured curriculum suitable for beginners as well as learners looking to improve their existing skills.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online class schedules and learning options that can help you balance education with your professional and personal commitments.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume-building support, interview preparation, and assistance in exploring relevant internship and employment opportunities.",
  },
  {
    title: "Community Support",
    description:
      "Connect with fellow learners, exchange ideas, participate in collaborative activities, and develop your understanding through shared learning experiences.",
  },
];

const uniqueFeatures = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Understand digital marketing concepts through examples relevant to different markets while developing skills that can be applied across geographical boundaries.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Learn through practical projects, case studies, exercises, and simulations that help you understand how digital marketing strategies work in real situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics and tools, with learning content designed to reflect relevant industry practices and developments.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your knowledge according to your current skill level and learning goals, whether you are starting as a beginner or improving existing expertise.",
  },
  {
    title: "Technology Integration",
    description:
      "Use relevant digital tools, online learning resources, and interactive activities to understand the technologies used in modern digital marketing.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance, feedback, and support to help you understand challenging concepts and improve your digital marketing knowledge.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Interact with fellow learners and participate in available discussions, workshops, and collaborative learning opportunities.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "Apply theoretical concepts through practical assignments, projects, case studies, and exercises designed to build your digital marketing skills.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning approach that considers your experience level, interests, and professional goals, from foundational concepts to more advanced topics.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Develop your understanding of important digital marketing practices through course topics that reflect relevant tools, techniques, and industry developments.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with practical knowledge of digital marketing who can explain concepts and share useful professional insights.",
  },
  {
    title: "Technology-Driven Learning",
    description:
      "Explore digital learning resources and relevant tools that support interactive online sessions and practical learning activities.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your learning progress through assignments, assessments, and constructive feedback that help identify areas for improvement.",
  },
  {
    title: "Community Engagement",
    description:
      "Participate in collaborative learning activities, discussions, and networking opportunities with other learners whenever available.",
  },
  {
    title: "Placement Assistance",
    description:
      "Explore career support services such as resume preparation, interview guidance, and assistance in finding relevant job opportunities.",
  },
];

const benefits = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help document your learning and acquired skills.",
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available course materials according to the access period and conditions provided with your enrollment.",
  },
  {
    title: "Alumni Community",
    description:
      "Stay connected with fellow learners and alumni where community activities and networking opportunities are available.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore relevant learning materials, workshops, and webinars when available to strengthen your knowledge of digital marketing.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get support in exploring career opportunities through available placement guidance, resume preparation, and interview assistance.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance about digital marketing career paths, specialization options, professional development, and skill improvement.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore additional courses and specialized learning programs to develop deeper knowledge in selected areas of digital marketing.",
  },
  {
    title: "Industry Events and Networking",
    description:
      "Participate in available events, workshops, and networking sessions to learn about industry developments and connect with other professionals.",
  },
];

const SectionHeading = ({ eyebrow, title, centered = false }) => (
  <div className={`mb-10 ${centered ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#c58b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#c58b36] ${
        centered ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="shrink-0 pt-1 text-2xl font-bold text-[#c58b36]">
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

const DigitalMarketingOnlineClassManipur = () => {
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
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#d6a34e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Manipur
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-[#c58b36]" />
        </div>
      </section>

      {/* Introduction and About Us */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#c58b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#c58b36]" />

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>
            <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our aim is to provide a comprehensive digital
              marketing online class in Manipur, helping students,
              professionals, and entrepreneurs understand and explore the
              potential of the digital landscape.
            </p>

            <div className="space-y-4">
              {aboutFeatures.map((item, index) => (
                <div key={index}>
                  <h3 className="mb-1 font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.85] text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-32 w-32 border-r-[5px] border-t-[5px] border-[#c58b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[420px]"
            />
            <div className="absolute -bottom-5 -left-4 z-20 bg-[#173957] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg">
              LEARN. CONNECT. GROW.
            </div>
          </div>
        </div>
      </section>

      {/* Digital Excellence */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Start Your Learning Journey"
            title="Embark on a Journey of Digital Excellence with Eduratnam"
            centered
          />
          <p className="mx-auto max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Whether you aspire to become a digital marketing professional,
            improve your business knowledge, or explore a new entrepreneurial
            opportunity, Eduratnam aims to support your learning journey.
            Explore our digital marketing online class in Manipur and take a
            step toward building a rewarding future in the digital world.
          </p>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center sm:px-12">
            <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
              Join Eduratnam – Where Knowledge Meets Innovation!
            </h3>
            <p className="mx-auto max-w-3xl text-[14px] leading-[1.9] text-gray-200">
              Develop your digital marketing knowledge through structured
              online learning, practical activities, and expert guidance.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block bg-[#c58b36] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#ad7629]"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* What Sets Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Difference"
            title="What Sets Apart Our Digital Marketing Online Class in Manipur?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover the learning features that make Eduratnam's online
            digital marketing course a structured learning experience.
            Develop useful skills and understand the practices that matter in
            the changing digital marketing industry.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueFeatures.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-10 border-l-4 border-[#c58b36] bg-[#f6f8fb] px-7 py-8 sm:px-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Innovation and Practical Guidance
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online learning approach brings together useful resources,
              practical exercises, instructor guidance, and collaborative
              activities to help you understand the opportunities and
              challenges of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
            centered
          />
          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in creating a holistic learning
            experience that goes beyond conventional education. Our approach
            focuses on practical knowledge, relevant industry insights, and
            continuous development to help learners understand the digital
            marketing landscape.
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
          <div className="mt-10 border-l-4 border-[#c58b36] bg-white px-7 py-7 shadow-sm sm:px-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              From Theoretical Knowledge to Practical Skills
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Build your understanding through online learning, practical
              exercises, regular feedback, and guided activities. Join
              Eduratnam and take a structured step toward your digital
              marketing goals.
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
            Completing our digital marketing online class in Manipur is an
            important milestone in your learning journey. Eduratnam aims to
            provide useful learning resources and career-related support
            beyond the classroom, subject to the applicable course terms and
            availability.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
          <div className="mt-10 border-l-4 border-[#c58b36] bg-[#f6f8fb] px-7 py-8 sm:px-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Continue Growing with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Your digital marketing journey can continue after course
              completion. Keep learning, exploring new tools, improving your
              skills, and building professional connections. Available
              resources, alumni activities, and additional support depend on
              the applicable course terms.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d6a34e]">
            Your Digital Future Starts Here
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Take the Next Step Towards Digital Excellence!
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-[#c58b36]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore Eduratnam's Digital Marketing Online Class in Manipur.
            Develop valuable skills, gain practical knowledge, and prepare
            yourself to explore opportunities in the digital marketing
            industry.
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#c58b36] px-10 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#ad7629]"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingOnlineClassManipur;
