
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and real-world case studies.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply your knowledge through practical exercises, projects, simulations, and workshops designed around real digital marketing challenges.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, paid advertising, content strategy, and analytics.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully completing the program, subject to the course requirements.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Learn in a supportive environment with access to relevant learning resources, technology, and practical training activities.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get guidance with resume preparation, interview practice, and career opportunities, subject to available assistance and openings.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options such as online sessions, weekend classes, and recorded learning resources, depending on course availability.",
  },
  {
    title: "Supportive Learning Community",
    description:
      "Connect with mentors and fellow learners while developing your knowledge, creativity, and confidence in digital marketing.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering digital marketing fundamentals, SEO, social media strategies, paid campaigns, content marketing, and analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Strengthen your understanding through practical exercises, case studies, project work, and simulations based on real-world marketing situations.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current digital marketing practices and industry trends through guidance and insights shared by experienced professionals.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive learning sessions and workshops that encourage questions, discussions, and continuous skill development.",
  },
  {
    title: "Practical Application",
    description:
      "Work on practical assignments and projects that help you demonstrate your knowledge and gradually build a portfolio of your work.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance, feedback, and career-related suggestions according to your progress and learning requirements.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Develop communication and collaboration skills through group activities, professional interactions, and available networking opportunities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Explore updated topics and tools as digital marketing practices evolve, helping you maintain relevant knowledge and skills.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in available networking activities where students, mentors, alumni, and professionals can exchange ideas and experiences.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group assignments and practical projects to improve teamwork, communication, and problem-solving skills.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and gain useful perspectives about their learning and professional journeys.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn from workshops and seminars that introduce you to professional practices, digital marketing trends, and industry perspectives.",
  },
  {
    title: "Networking Assignments",
    description:
      "Practice professional outreach and communication through activities that encourage interaction with people working in digital marketing.",
  },
  {
    title: "Digital Marketing Community",
    description:
      "Explore online forums, professional groups, and digital marketing communities to exchange knowledge and stay informed.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand career paths, job-market expectations, and important skills through available career guidance sessions.",
  },
  {
    title: "Industry Insights",
    description:
      "Build your understanding of marketing developments and professional practices so you can participate in informed discussions.",
  },
  {
    title: "Guest Lectures and Industry Exposure",
    description:
      "Gain additional perspectives through available guest lectures, professional interactions, and industry-related learning activities.",
  },
  {
    title: "Online Networking",
    description:
      "Use suitable online platforms and professional communities to connect with learners and exchange ideas beyond the classroom.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-amber-500 ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-extrabold text-amber-500">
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

const DigitalMarketingCertificationCourseKarnataka = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course in Karnataka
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
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-amber-500" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Karnataka. In today's dynamic
              online business environment, understanding digital marketing
              strategies is an important step towards professional growth.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Eduratnam aims to bridge the gap between ambition and
              achievement through structured learning, practical training,
              and industry-relevant knowledge. Our focus is to help students,
              working professionals, and entrepreneurs develop the skills
              required to understand and work in the digital marketing field.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to begin your career, improve your existing
              skills, or strengthen your business's online presence, this
              learning journey can help you move towards your digital goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-wider text-white">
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
            title="Building Skills for the Digital Future"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to make digital marketing knowledge
            accessible through a learning experience focused on excellence,
            innovation, and practical understanding. We aim to help learners
            develop the confidence and skills needed to adapt to the changing
            digital landscape.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                To support learners in becoming confident, creative, and
                knowledgeable digital marketing professionals through
                accessible and industry-relevant education.
              </p>
            </div>
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to nurturing talent, encouraging practical
                learning, and providing guidance that helps learners work
                towards their personal and professional goals.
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
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning environment can make a difference in
            your digital marketing journey. Eduratnam focuses on practical
            knowledge, structured lessons, learning support, and career
            guidance to help you develop relevant skills.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Transformation
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, learning digital marketing can help you
              understand online platforms, connect with audiences, and
              explore new opportunities. Begin your learning journey with
              Eduratnam in Karnataka.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Approach"
            title="Nurturing Digital Excellence"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a combination of theoretical knowledge, practical
            experience, and awareness of industry developments. Our learning
            approach is designed to help you build a well-rounded skill set.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learning Beyond Traditional Education
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach combines structured lessons, practical
              assignments, mentorship, and continuous learning. The goal is
              to help you understand digital marketing concepts and apply
              them with greater confidence in different professional
              situations.
            </p>
          </div>
        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Connections"
            title="Building Your Network with Eduratnam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional connections and knowledge
            sharing can be valuable for long-term growth. Along with skill
            development, Eduratnam encourages learners to explore
            collaboration, professional interactions, and networking
            opportunities within the digital marketing community.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Through Learning and Collaboration
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Build your knowledge, exchange ideas, and develop professional
              communication skills. Join Eduratnam's digital marketing
              learning journey in Karnataka and take meaningful steps
              towards your career goals.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Your Digital Journey Starts Here
          </p>
          <h2 className="mb-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step with Eduratnam
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 rounded-full bg-amber-500" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Explore digital marketing concepts, develop practical skills,
            and work towards your professional goals with Eduratnam's
            Digital Marketing Certification Course in Karnataka. Start
            building your digital future today.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationCourseKarnataka;
