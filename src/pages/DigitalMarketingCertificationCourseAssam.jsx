
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical digital marketing knowledge, industry insights, and real-world examples into the learning experience."
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through practical assignments, projects, case studies, simulations, and workshops that connect theoretical concepts with real applications."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing topics, including SEO, social media marketing, paid advertising, content strategy, email marketing, and analytics."
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive an Eduratnam course-completion certificate after successfully meeting the course requirements. The certificate represents completion of the Eduratnam program and is not an external industry accreditation."
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Explore a learning environment supported by technology, digital resources, and facilities designed to encourage an engaging learning experience."
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam focuses on nurturing talent, encouraging creativity, and supporting learners through education, practical activities, and professional development."
  },
  {
    title: "Career Development Support",
    description:
      "Get career guidance, resume preparation assistance, interview practice, and information about relevant opportunities where available. Employment is not guaranteed."
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats, including online learning resources and flexible schedules, subject to the course structure and availability."
  }
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow an organized curriculum covering digital marketing fundamentals, SEO, social media strategies, paid advertising, content marketing, and data analytics."
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical assignments, case studies, campaign exercises, and project-based learning activities."
  },
  {
    title: "Industry Insights",
    description:
      "Understand digital marketing practices, current trends, and commonly used tools through instructor guidance and practical industry examples."
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Explore interactive learning sessions, workshops, discussions, and seminars where available to strengthen your understanding of digital marketing."
  },
  {
    title: "Practical Application",
    description:
      "Work on practical activities that help you understand campaign planning, content creation, website optimization, and digital marketing performance."
  },
  {
    title: "Personalized Mentorship",
    description:
      "Benefit from learning guidance and constructive feedback to identify areas for improvement and work towards your individual learning goals."
  },
  {
    title: "Networking Opportunities",
    description:
      "Explore opportunities to connect with fellow learners, instructors, and professionals through available learning and networking activities."
  },
  {
    title: "Continuous Updates",
    description:
      "Keep learning about changing digital platforms, marketing technologies, industry trends, and commonly used strategies through updated resources where available."
  }
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in available networking activities and learning events to exchange ideas, discuss experiences, and connect with people interested in digital marketing."
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group assignments and collaborative projects to improve teamwork, communication, and practical problem-solving skills."
  },
  {
    title: "Alumni Connections",
    description:
      "Explore available alumni interactions and learning connections that can provide useful perspectives, professional insights, and guidance."
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn through workshops, seminars, and guest sessions where available, while exploring practical perspectives from digital marketing professionals."
  },
  {
    title: "Professional Networking Activities",
    description:
      "Develop professional communication and outreach skills by learning how to interact with people working in the digital marketing field."
  },
  {
    title: "Digital Marketing Community",
    description:
      "Explore online communities, professional forums, and social media groups to exchange knowledge and stay connected with digital marketing discussions."
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand possible career paths, common job requirements, professional skills, and interview preparation through available career guidance."
  },
  {
    title: "Industry Insights",
    description:
      "Build your understanding of industry developments and marketing trends to participate more confidently in professional discussions."
  },
  {
    title: "Guest Lectures and Industry Interaction",
    description:
      "Explore guest lectures and professional interaction opportunities where available to gain exposure to different digital marketing perspectives."
  },
  {
    title: "Online Networking",
    description:
      "Use available online learning and networking communities to share knowledge, collaborate with peers, and continue professional development."
  }
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>

    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>

    <div className="mt-5 h-[3px] w-16 rounded-full bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-extrabold text-amber-500">
      {String(number).padStart(2, "0")}
    </span>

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

const DigitalMarketingCertificationCourseAssam = () => {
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

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course In Assam
          </h1>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's
              Digital Marketing Certification Course in Assam. In the
              changing landscape of online business, understanding digital
              marketing strategies is an important step towards developing
              relevant professional skills.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach combines essential concepts, practical
              activities, instructor guidance, and industry-relevant topics
              to help students, professionals, and entrepreneurs build
              their digital marketing knowledge.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-[3px] border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Achieve.
              </p>

              <p className="mt-1 text-xs text-amber-300">
                Develop Your Digital Skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Marketing Education"
          />

          <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to help bridge the gap between
            ambition and achievement by providing structured digital
            marketing learning opportunities.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            With a focus on excellence, innovation, and practical
            knowledge, our learning programs introduce important digital
            marketing concepts and techniques that help learners understand
            the changing online business environment.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To provide accessible and relevant digital marketing
                education that helps learners develop practical knowledge,
                confidence, and skills for their professional goals.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to supporting learners through practical
                education, expert guidance, skill development, and a
                collaborative learning environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Certification?"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on combining structured learning with
            practical experience and professional development. Explore
            the key features that support your digital marketing learning
            journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Begin Your Digital Transformation
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a student, working professional, or
              entrepreneur, develop your understanding of digital
              marketing through structured learning and practical
              activities. Take the next step towards your learning goals
              with Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Excellence Through Practical Learning"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a learning approach that combines theoretical
            knowledge, practical skills, and an understanding of industry
            developments. Our approach is designed to help learners
            develop a well-rounded understanding of digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-white p-8 shadow-sm md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Education That Encourages Growth
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach goes beyond conventional learning methods.
              Through practical activities, instructor guidance, and
              continuous learning, we aim to help you become a confident
              learner who can adapt to the changing digital marketing
              landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Networking"
            title="Building Your Network with Eduratnam's Digital Marketing Course"
          />

          <p className="mb-7 text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional connections can support
            knowledge sharing, collaboration, and career development.
            Eduratnam encourages learners to explore networking and
            community engagement opportunities as part of their
            professional growth.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-[#f6f8fb] p-8 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Your Knowledge and Professional Connections
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learning is not limited to course topics alone. Connecting
              with fellow learners, exploring professional communities,
              and understanding industry developments can help you build
              a broader perspective on digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Start Your Digital Marketing Certification Journey in Assam
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Explore digital marketing concepts, develop practical skills,
            and strengthen your understanding of the online business
            landscape with Eduratnam. Take the first step towards learning,
            professional growth, and new possibilities in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationCourseAssam;
