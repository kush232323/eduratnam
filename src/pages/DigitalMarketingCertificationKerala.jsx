
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry knowledge, useful insights, and real-world examples into the learning environment.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Develop practical understanding through projects, case studies, simulations, and workshops that help you apply digital marketing concepts to real-world situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, paid advertising, analytics, content strategy, and other essential marketing disciplines.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. It can help document your learning and newly developed skills.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Learn in an environment designed to support practical activities, collaboration, and digital learning through available classroom and online resources.",
  },
  {
    title: "Learning Community and Mentorship",
    description:
      "Become part of a learning environment where students, mentors, and digital marketing enthusiasts can exchange ideas, share knowledge, and develop their skills.",
  },
  {
    title: "Career Guidance and Placement Assistance",
    description:
      "Get career-oriented support through resume preparation, interview guidance, professional development, and information about relevant opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats and schedules, including online learning and other flexible options, depending on the course program.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Our digital marketing course follows a structured learning approach covering important areas such as SEO fundamentals, social media strategies, paid advertising, content marketing, and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Apply theoretical concepts through practical exercises, projects, case studies, and simulations that help develop useful digital marketing skills.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand current marketing practices and industry trends through practical knowledge and insights shared by experienced professionals.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Explore opportunities to participate in workshops, discussions, and learning sessions that encourage interaction and knowledge sharing.",
  },
  {
    title: "Practical Application",
    description:
      "Work on marketing exercises, campaign planning, content development, and other practical activities to strengthen your understanding and build examples of your work.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance and constructive feedback to help identify your strengths, improve your skills, and work toward your individual learning and career goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Develop professional connections by interacting with fellow learners, mentors, and other members of the digital marketing community through available activities.",
  },
  {
    title: "Continuous Updates",
    description:
      "Stay informed about evolving digital marketing tools, platforms, technologies, and strategies through ongoing learning and updated course content.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Explore opportunities to connect with fellow students, professionals, and digital marketing enthusiasts through available networking activities and events.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with other learners on group activities and practical projects. Develop teamwork, communication, and problem-solving skills while sharing ideas.",
  },
  {
    title: "Alumni Connections",
    description:
      "Connect with fellow learners and alumni where networking opportunities are available. Exchange experiences, discuss professional development, and learn from different career journeys.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Participate in relevant workshops and seminars to understand industry practices, explore emerging trends, and interact with professionals.",
  },
  {
    title: "Networking Assignments",
    description:
      "Develop communication and professional outreach skills through learning activities that encourage interaction with people in the digital marketing field.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Explore online forums, professional groups, social media communities, and industry events to exchange knowledge and stay connected with the wider digital marketing community.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Understand digital marketing career paths, skill requirements, resume preparation, and interview practices through career-oriented guidance.",
  },
  {
    title: "Industry Insights",
    description:
      "Develop awareness of current industry trends, marketing tools, campaign practices, and professional requirements to participate in informed discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Explore available guest sessions and industry interaction opportunities to gain exposure to professional digital marketing environments.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use available online communities and communication platforms to exchange ideas, share learning experiences, and collaborate with other learners.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>

    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>

    <div className="mt-5 h-[3px] w-16 bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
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

const DigitalMarketingCertificationKerala = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Certification Course in Kerala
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

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-amber-500" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Kerala. In today's evolving
              online business environment, understanding digital marketing
              strategies is valuable for students, professionals, and
              entrepreneurs.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning programs focus on developing practical knowledge,
              understanding important digital marketing channels, and
              building the skills needed to explore opportunities in the
              digital industry.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Certification Course"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Achieve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Education"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in the transformative potential of
            education. Our mission is to bridge the gap between ambition and
            achievement by offering structured digital marketing learning
            opportunities. We focus on excellence, practical understanding,
            and relevant knowledge to help learners navigate the digital
            environment.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course covers essential topics such as
            search engine optimization, social media marketing, paid
            advertising, content marketing, and analytics. Through practical
            exercises and guided learning, students can strengthen their
            understanding and work toward their individual goals.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to create a supportive learning environment that
                encourages curiosity, creativity, practical skill development,
                and continuous improvement.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Learning and Certification
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                Learners who successfully complete the applicable course
                requirements can receive a course completion certificate
                documenting their learning experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Build Your Digital Skills With Confidence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Selecting the right digital marketing course is an important
            step toward professional development. Eduratnam focuses on
            structured learning, practical activities, experienced guidance,
            and opportunities to understand the changing digital industry.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Future in Digital Marketing Starts Here
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or
              entrepreneur, develop your understanding of digital marketing
              through structured learning and practical activities. Explore
              new ideas, improve your skills, and prepare for future
              professional opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach: Nurturing Digital Excellence"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing
            requires a balanced combination of theoretical knowledge,
            practical skills, and awareness of industry developments. Our
            approach focuses on helping learners build a comprehensive
            understanding of the digital marketing landscape.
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

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Nurturing Skills for a Changing Digital World
            </h3>

            <p className="text-[15px] leading-[1.95] text-white/80">
              Our learning methodology combines structured course content,
              practical application, professional insights, and continuous
              learning. Develop the confidence to understand digital
              marketing challenges and explore different ways to approach
              them.
            </p>
          </div>
        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Professional Connections"
            title="Building Your Network With Eduratnam's Digital Marketing Certification Course in Kerala"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In the digital marketing industry, professional relationships
            and knowledge sharing can be valuable parts of career development.
            Along with building technical skills, learners can explore
            opportunities to interact with other students, professionals,
            mentors, and members of the wider digital marketing community.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Grow Your Skills and Professional Network
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we recognize that professional growth involves
              both knowledge and connections. Make the most of available
              learning, collaboration, and networking opportunities while
              developing your understanding of the digital marketing
              industry.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Start Your Digital Journey
          </p>

          <h2 className="mb-5 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Become Confident in the World of Digital Marketing
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-white/75">
            Take the next step with Eduratnam's Digital Marketing
            Certification Course in Kerala. Develop practical knowledge,
            explore industry-relevant concepts, and work toward your
            professional goals in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationKerala;
