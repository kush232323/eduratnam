
import React from "react";

const differentiators = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Explore digital marketing concepts with an understanding of local market needs and broader industry practices. Develop skills that can be applied across different business environments."
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Learn through practical exercises, case studies, projects, and marketing simulations that help connect theoretical concepts with real-world applications."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study important digital marketing topics and tools, with course content designed to reflect current marketing practices and industry developments."
  },
  {
    title: "Customized Learning Paths",
    description:
      "Build your knowledge according to your learning level and goals, whether you are starting as a beginner or improving your existing digital marketing skills."
  },
  {
    title: "Technology Integration",
    description:
      "Explore digital learning tools, interactive online sessions, and practical activities that support a more engaging learning experience."
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance, feedback, and support from instructors to help you understand concepts and improve your digital marketing knowledge."
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and participate in collaborative learning activities, discussions, and networking opportunities where available."
  }
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "Apply theoretical concepts through practical exercises, real-world projects, case studies, and simulations in an interactive online learning environment."
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning journey that suits your experience level and professional goals, from digital marketing fundamentals to more advanced concepts."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn essential digital marketing subjects through structured content designed around current marketing practices, tools, and trends."
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain insights from experienced instructors who explain digital marketing concepts and share practical knowledge from the professional environment."
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Use online learning tools and interactive sessions to explore digital marketing concepts and understand how technology supports modern marketing."
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your learning progress through activities and assessments, and use constructive feedback to identify areas where you can improve."
  },
  {
    title: "Community Engagement",
    description:
      "Interact with other learners, exchange ideas, and participate in collaborative activities that encourage knowledge sharing and professional growth."
  },
  {
    title: "Placement Assistance",
    description:
      "Receive career guidance, resume-building support, interview preparation, and information about relevant opportunities where available."
  }
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the course requirements. It can help demonstrate your learning and course participation."
  },
  {
    title: "Course Content Access",
    description:
      "Revisit available learning materials and important concepts according to the access duration and terms applicable to your enrolled course."
  },
  {
    title: "Alumni Community",
    description:
      "Stay connected with fellow learners and build professional relationships through knowledge sharing, discussions, and collaboration where available."
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore additional learning resources, webinars, and workshops when offered to strengthen your knowledge of digital marketing developments."
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get support with resume preparation, interview guidance, and information about relevant job opportunities. Placement assistance does not guarantee employment."
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive guidance on digital marketing career paths, professional skills, specialization areas, and opportunities for further development."
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs. Discounts or offers may be available subject to the applicable terms and availability."
  },
  {
    title: "Industry Events and Networking",
    description:
      "Discover opportunities to participate in learning events, seminars, workshops, and networking sessions when organized or made available."
  }
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69a36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ item, index }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-xl font-bold text-[#d69a36]">
      {String(index + 1).padStart(2, "0")}
    </span>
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

const DigitalMarketingOnlineClassAssam = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e5ae4d] sm:text-sm">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Online Class in Assam
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-[#d69a36]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a36]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d69a36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At <strong>Eduratnam</strong>, we believe in empowering
              individuals with the knowledge and skills needed to thrive in
              the dynamic world of digital marketing. Our mission is to
              provide a comprehensive and practical
              <strong> digital marketing online class in Assam</strong>,
              helping students, professionals, and entrepreneurs understand
              the opportunities in the digital landscape.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert-led instruction, interactive online learning,
              practical projects, and flexible learning options, we aim to
              make digital marketing education accessible and engaging.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-2 border-[#d69a36]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e5ae4d]">
                Learn • Connect • Grow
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing a structured learning experience
            that combines digital marketing fundamentals with practical
            knowledge. Our online classes are designed to support different
            types of learners and help them develop skills relevant to the
            evolving digital environment.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                To provide accessible and practical digital marketing
                education that helps students, professionals, and
                entrepreneurs build relevant skills and explore new
                opportunities.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a36] bg-white p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Learning Philosophy
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We believe in interactive education, practical learning,
                continuous improvement, and providing guidance that helps
                learners progress confidently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title="A Different Learning Experience for Digital Marketing"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover the distinctive features of Eduratnam's digital
            marketing online class in Assam. Our learning experience focuses
            on practical understanding, flexible education, expert guidance,
            and connections with a community of learners.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Embark on a Journey of Digital Excellence
            </h3>

            <p className="mb-5 max-w-3xl text-[15px] leading-[1.95] text-gray-200">
              Whether you want to become a digital marketing professional,
              improve your business knowledge, or explore entrepreneurship,
              Eduratnam can support your learning journey with structured
              online education.
            </p>

            <a
              href="/contact"
              className="inline-block bg-[#d69a36] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Join Eduratnam
            </a>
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in fostering a holistic learning
            experience that goes beyond conventional education. Our approach
            combines practical activities, relevant curriculum, expert
            instruction, and continuous learner support.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-white p-7 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Practice, and Progress
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam's digital marketing online class in Assam and
              explore an educational experience where theoretical knowledge
              is connected with practical learning. Build your understanding
              and prepare to navigate the changing digital marketing
              environment.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Unlocking Opportunities Beyond the Online Class"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing your online class is an important milestone in your
            digital marketing learning journey. Eduratnam aims to support
            continued development through course resources, career guidance,
            networking, and additional learning opportunities, subject to
            course terms and availability.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Success Is a Continuous Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Keep learning, exploring new marketing strategies, and
              developing your professional skills. Eduratnam encourages
              continuous improvement as you work towards your digital
              marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ae4d]">
            Start Learning Online
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d69a36]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the first step towards digital excellence with Eduratnam's
            Digital Marketing Online Class in Assam. Learn essential
            concepts, explore practical activities, and develop the skills
            to work towards your professional aspirations.
          </p>

          <a
            href="/contact"
            className="inline-block bg-[#d69a36] px-9 py-4 text-sm font-bold uppercase tracking-[2px] text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingOnlineClassAssam;
