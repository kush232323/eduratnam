
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn how search engines work, perform keyword research, optimize website content, and improve organic search visibility."
  },
  {
    title: "Social Media Marketing",
    description:
      "Understand how to create engaging social media campaigns, connect with audiences, and build a strong online presence."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Explore paid advertising strategies, campaign setup, audience targeting, budget management, and performance optimization."
  },
  {
    title: "Content Marketing",
    description:
      "Develop compelling content strategies that attract audiences, communicate brand value, and support business growth."
  },
  {
    title: "Analytics and Reporting",
    description:
      "Learn to measure campaign performance, understand marketing data, and make informed decisions using analytics."
  }
];

const whyChoose = [
  {
    title: "Industry Expertise",
    description:
      "Learn digital marketing concepts through expert-led instruction, practical insights, and examples based on real-world marketing practices."
  },
  {
    title: "Practical Learning Environment",
    description:
      "Build practical knowledge through exercises, campaign activities, case studies, and hands-on learning experiences."
  },
  {
    title: "Tailored Curriculum",
    description:
      "Explore relevant topics such as SEO, SEM, social media marketing, content marketing, paid advertising, and analytics."
  },
  {
    title: "Modern Learning Facilities",
    description:
      "Access a learning environment designed to support practical training, experimentation, and familiarity with digital marketing tools."
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance, resume support, interview preparation, and information about relevant internship or job opportunities where available."
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose suitable learning options, including online classes and weekend batches, subject to batch availability."
  },
  {
    title: "Comprehensive Skill Development",
    description:
      "Develop a balanced understanding of SEO, PPC, social media, content strategy, and digital analytics."
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and participate in learning activities, workshops, and networking opportunities where available."
  },
  {
    title: "Career-Focused Learning",
    description:
      "Build practical knowledge and develop skills that can support your journey towards different digital marketing roles."
  }
];

const approach = [
  {
    title: "Holistic Learning Experience",
    description:
      "Combine theoretical concepts with practical exercises, assignments, and real-world marketing examples to understand digital marketing comprehensively."
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your knowledge through hands-on activities, case studies, and practical exercises that help connect concepts with industry requirements."
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn important digital marketing topics, including SEO, social media marketing, paid advertising, content marketing, and analytics."
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced instructors and gain useful insights into digital marketing strategies, tools, and professional practices."
  },
  {
    title: "Personalized Guidance",
    description:
      "Receive learning support and guidance to understand challenging topics, improve your skills, and progress confidently through the course."
  },
  {
    title: "Project-Based Learning",
    description:
      "Work on practical projects and marketing activities that help you understand campaign planning, execution, and performance measurement."
  },
  {
    title: "Interactive Classrooms",
    description:
      "Participate in discussions, collaborative activities, and interactive learning sessions with instructors and fellow learners."
  },
  {
    title: "Career Development Support",
    description:
      "Get guidance on resume preparation, interview readiness, career planning, and relevant job opportunities where available."
  }
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive an Eduratnam course-completion certificate after successfully completing the course requirements. It can help demonstrate your participation and learning."
  },
  {
    title: "Learning Resources",
    description:
      "Access relevant learning resources, reference materials, and additional study content according to the course access policy."
  },
  {
    title: "Alumni Connections",
    description:
      "Stay connected with fellow learners and build professional relationships that may support knowledge sharing and collaboration."
  },
  {
    title: "Continued Learning Opportunities",
    description:
      "Explore additional learning sessions, workshops, and advanced topics whenever they are offered and available."
  },
  {
    title: "Career Counseling",
    description:
      "Get guidance on possible career paths, digital marketing specializations, and the skills required for professional development."
  },
  {
    title: "Job Placement Assistance",
    description:
      "Receive support with resume building, interview preparation, and information about relevant opportunities. Employment is not guaranteed."
  },
  {
    title: "Entrepreneurial Guidance",
    description:
      "Understand the basics of starting a digital marketing service, finding potential clients, and planning online marketing solutions for businesses."
  },
  {
    title: "Alumni Events and Networking",
    description:
      "Participate in alumni interactions, networking sessions, or learning events when organized by Eduratnam."
  },
  {
    title: "Course Material Access",
    description:
      "Revisit available course materials according to the access duration and terms applicable to your enrolled course."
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

const DigitalMarketingCourseAssam = () => {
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
            Digital Marketing Course in Assam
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
              Your Gateway to Digital Success!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d69a36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to a thriving career with our comprehensive
              <strong> Digital Marketing course in Assam</strong>. At
              <strong> Eduratnam</strong>, we understand the dynamic landscape
              of the digital world and are committed to helping learners
              develop the knowledge and skills needed to explore the field of
              digital marketing.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach combines expert-led instruction, practical
              activities, relevant course content, and flexible learning
              options to help you build a strong foundation in digital
              marketing.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-sm border-2 border-[#d69a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e5ae4d]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">Eduratnam</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Highlights"
            title="Explore Our Digital Marketing Course"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our Digital Marketing course in Assam introduces learners to
            essential digital marketing concepts and practical skills. Explore
            the key areas that help businesses build visibility, connect with
            audiences, and measure online marketing performance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Turn Your Interest into Digital Skills
            </h3>
            <p className="mb-5 max-w-3xl text-[15px] leading-[1.9] text-gray-200">
              Enroll in our Digital Marketing course in Assam and begin
              developing practical knowledge for the evolving digital
              landscape. Learn, practice, and explore new career possibilities
              with Eduratnam.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#d69a36] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Learning for a Digital Future"
          />
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we aim to make digital education practical,
            accessible, and relevant. Our focus is to help learners understand
            modern marketing concepts while developing the confidence to apply
            their knowledge in different digital environments.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69a36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                To support learners in building relevant digital skills and
                preparing for opportunities in an increasingly connected
                world.
              </p>
            </div>
            <div className="border-l-4 border-[#d69a36] bg-[#f6f8fb] p-7 md:p-9">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We focus on structured learning, practical exposure, helpful
                guidance, and a learning experience that supports continuous
                improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Us for Your Digital Marketing Journey?"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning environment can make a difference in
            your digital marketing journey. Explore how Eduratnam supports
            learners through practical education, flexible learning, and
            career-focused guidance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Skills That Move You Forward
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, business owner,
              or aspiring marketer, developing digital marketing knowledge can
              help you understand the opportunities available in the online
              business environment.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Excellence in Assam"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our approach goes beyond traditional classroom
            learning. We combine essential concepts, practical activities,
            industry-relevant topics, and learner support to help you develop
            your digital marketing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Embark on your digital marketing journey with Eduratnam. Develop
              practical knowledge, explore new tools, and work towards your
              professional goals with a structured learning experience.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond the Classroom"
            title="After-Course Benefits: Elevate Your Digital Marketing Career"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our Digital Marketing course in Assam is an important
            step in your learning journey. Eduratnam aims to support learners
            with useful resources, career guidance, and opportunities for
            continued development, subject to applicable course terms and
            availability.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem key={item.title} item={item} index={index} />
            ))}
          </div>

          <div className="mt-10 rounded-sm bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Keep exploring new strategies, improving your practical skills,
              and staying informed about digital marketing developments.
              Eduratnam encourages continuous learning as you work towards
              your professional aspirations.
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
            Start Your Digital Journey
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Take the First Step Towards Digital Success!
          </h2>
          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d69a36]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Join Eduratnam's Digital Marketing course in Assam and start
            developing the skills, knowledge, and confidence to explore the
            digital marketing industry. Turn your interest into practical
            learning and take a step towards your future goals.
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

export default DigitalMarketingCourseAssam;
