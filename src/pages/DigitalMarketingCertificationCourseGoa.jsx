
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical knowledge, industry insights, and real-world examples into the learning experience.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Develop practical understanding through projects, case studies, simulations, and workshops that help connect theoretical concepts with real-world applications.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, analytics, content strategy, paid advertising, and more.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. Build a record of your learning and skills.",
  },
  {
    title: "Modern Learning Environment",
    description:
      "Learn in a supportive environment with technology-enabled facilities and learning resources designed to support your digital marketing education.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to nurture talent, encourage creativity, and support learners through knowledge sharing, mentorship, and practical skill development.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Access career guidance, resume-building assistance, interview preparation, and available placement-related support to help prepare for professional opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning options, including online learning and flexible schedules, subject to course availability and applicable arrangements.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Follow a structured learning path covering digital marketing fundamentals, SEO, social media strategies, paid advertising, content marketing, and analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical exercises, projects, case studies, and simulations that develop your understanding of digital marketing.",
  },
  {
    title: "Industry Insights",
    description:
      "Explore current digital marketing trends and best practices through practical examples and guidance from experienced instructors.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in workshops, interactive sessions, and knowledge-sharing activities that encourage discussion and continuous learning.",
  },
  {
    title: "Practical Application",
    description:
      "Work on digital marketing activities and projects that help you understand campaign planning, execution, optimization, and reporting.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Receive learning guidance and constructive feedback to help identify improvement areas and work towards your individual goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners, professionals, and available learning communities to exchange ideas and develop professional relationships.",
  },
  {
    title: "Continuous Updates",
    description:
      "Keep developing your knowledge with exposure to evolving digital marketing tools, technologies, trends, and industry practices.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Participate in available networking activities that bring learners, professionals, and digital marketing enthusiasts together to exchange experiences and ideas.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group activities and practical projects that encourage teamwork, communication, and shared problem-solving.",
  },
  {
    title: "Alumni Connections",
    description:
      "Explore opportunities to connect with former learners and benefit from knowledge sharing, professional experiences, and career insights where available.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Learn through workshops and knowledge-sharing sessions that provide opportunities to interact with professionals and understand industry developments.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop professional communication and outreach skills through activities that encourage connecting with people in the digital marketing field.",
  },
  {
    title: "Digital Marketing Community",
    description:
      "Explore online forums, professional groups, and digital marketing communities to exchange knowledge and stay connected with industry discussions.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand job roles, skill requirements, interview preparation, and possible career paths through career-focused guidance.",
  },
  {
    title: "Industry Insights",
    description:
      "Build awareness of digital marketing trends, tools, and professional practices that can help you participate in informed industry discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Explore industry exposure opportunities and guest sessions where available to understand professional environments and practical marketing work.",
  },
  {
    title: "Online Networking",
    description:
      "Use relevant online platforms and professional communities to exchange ideas, collaborate, and maintain connections beyond the classroom.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
      {eyebrow}
    </p>

    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>

    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d69a35] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a35]">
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

const DigitalMarketingCertificationCourseGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a43e]">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Certification Course In Goa
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a35]" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Goa. In the dynamic landscape
              of online business, understanding digital marketing strategies
              is an important step towards professional growth.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach aims to equip students, working
              professionals, and entrepreneurs with relevant knowledge and
              practical skills to understand and navigate the digital age.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border-b-4 border-l-4 border-[#d69a35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[330px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 right-0 z-20 bg-[#173957] px-7 py-4 text-sm font-semibold tracking-wide text-white">
              Learn. Practice. Achieve.
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Education"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition and
            achievement through structured digital marketing learning.
          </p>

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            With a focus on practical knowledge, innovation, and industry
            relevance, we aim to help learners understand digital marketing
            strategies and develop the skills needed to explore opportunities
            in the online business environment.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To provide accessible and practical digital marketing
                education that helps learners build knowledge, develop
                confidence, and work towards their professional goals.
              </p>
            </div>

            <div className="border-l-4 border-[#d69a35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to nurture talent, encourage creativity, and support
                learners through practical learning, guidance, and knowledge
                sharing within the digital marketing community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Your Learning Journey Towards Digital Success"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing course can help you develop
            a strong foundation and understand the skills required in the
            industry. Discover the learning features that make Eduratnam a
            valuable destination for digital marketing education.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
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
              Start Your Digital Transformation
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, explore digital marketing concepts that can help
              you understand online business promotion and develop relevant
              skills for the future.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Excellence Through Practical Learning"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, mastering digital marketing requires a combination
            of theoretical knowledge, practical skills, and an understanding
            of industry dynamics. Our approach focuses on helping learners
            develop a well-rounded understanding of the digital landscape.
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

          <div className="mt-10 bg-[#173957] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-white">
              Learning That Goes Beyond Theory
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              From structured lessons and practical projects to mentorship
              and continuous updates, our approach encourages learners to
              build confidence, improve their understanding, and adapt to the
              evolving digital marketing industry.
            </p>
          </div>
        </div>
      </section>

      {/* NETWORKING SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Networking"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course in Goa"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In the fast-paced world of digital marketing, professional
            connections and knowledge sharing can be valuable for career
            development. Along with learning digital marketing skills,
            explore opportunities to interact with fellow learners,
            professionals, and the wider digital marketing community.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {networking.map((item, index) => (
              <ContentItem
                key={index}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border border-gray-200 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Learn, Connect, and Grow Together
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we recognize that professional growth involves
              both knowledge and meaningful connections. Explore
              collaborative learning, networking activities, and career
              guidance opportunities to strengthen your understanding of
              the digital marketing industry.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a43e]">
            Your Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Begin Your Digital Marketing Journey with Eduratnam
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-16 bg-[#d69a35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Develop your digital marketing knowledge, explore practical
            learning opportunities, and build connections that support your
            professional growth. Take the next step towards digital
            excellence with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69a35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-colors hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationCourseGoa;
