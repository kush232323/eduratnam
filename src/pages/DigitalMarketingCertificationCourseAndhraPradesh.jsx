
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share industry knowledge, practical insights, and real-world examples to make learning more meaningful.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Go beyond theoretical concepts through practical activities, project-based learning, workshops, and campaign simulations that help you understand real digital marketing challenges.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing areas, including SEO, social media marketing, analytics, content strategy, paid advertising, and other essential concepts.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements can receive an Eduratnam course-completion certificate to document their learning journey.",
  },
  {
    title: "Modern Learning Infrastructure",
    description:
      "Experience a supportive learning environment with modern technology, classroom resources, and online learning facilities.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to build a learning community where students, mentors, and digital enthusiasts can develop their knowledge, encourage creativity, and explore professional opportunities.",
  },
  {
    title: "Industry-Aligned Learning",
    description:
      "Our curriculum focuses on relevant digital marketing concepts and practices to help learners understand the skills commonly used in today's digital marketing environment.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get career guidance, resume-building support, interview preparation, and assistance in exploring relevant opportunities in the digital marketing industry.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available learning formats and schedules, which may include online learning resources, flexible sessions, and recorded learning materials, subject to course availability.",
  },
];

const approach = [
  {
    title: "Structured Curriculum",
    description:
      "Our Digital Marketing Certification Course follows a structured learning approach covering important areas of digital marketing, from SEO fundamentals to social media strategies and data analytics.",
  },
  {
    title: "Hands-on Learning",
    description:
      "Learn by doing through practical activities, case studies, projects, and simulations. Apply theoretical concepts to scenarios that reflect real digital marketing situations.",
  },
  {
    title: "Industry Insights",
    description:
      "Explore current industry trends and marketing practices with guidance from experienced instructors who bring professional knowledge and practical perspectives into the learning environment.",
  },
  {
    title: "Interactive Workshops and Seminars",
    description:
      "Participate in interactive workshops, discussions, and learning sessions that encourage knowledge sharing and help you understand different aspects of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through practical projects and campaign-related activities. Build examples of your work that can help demonstrate your skills and learning progress.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Benefit from learning guidance, constructive feedback, and career-related suggestions that can help you identify areas for improvement and work toward your goals.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Explore opportunities to connect with fellow learners, instructors, and digital marketing professionals through collaborative activities and community interactions.",
  },
  {
    title: "Continuous Updates",
    description:
      "Digital marketing changes frequently. Our learning approach encourages awareness of new platforms, technologies, industry trends, and evolving marketing practices.",
  },
];

const networking = [
  {
    title: "Networking Events",
    description:
      "Explore opportunities to participate in networking events and interact with learners, alumni, instructors, and professionals from the digital marketing community.",
  },
  {
    title: "Collaborative Projects",
    description:
      "Work with fellow learners on group activities and practical projects. Develop teamwork, communication, and collaboration skills while learning together.",
  },
  {
    title: "Alumni Network",
    description:
      "Connect with the Eduratnam learning community and explore opportunities to exchange experiences, receive guidance, and learn from fellow learners and alumni.",
  },
  {
    title: "Industry Workshops and Seminars",
    description:
      "Participate in relevant workshops and seminars, where available, to understand professional practices and interact with people working in the digital marketing field.",
  },
  {
    title: "Networking Assignments",
    description:
      "Practice professional communication and outreach through learning activities that encourage interaction with people and communities connected to digital marketing.",
  },
  {
    title: "Digital Marketing Community Engagement",
    description:
      "Understand how to participate in online forums, professional social media groups, and industry communities to exchange ideas and stay informed.",
  },
  {
    title: "Career Guidance Sessions",
    description:
      "Explore career guidance that helps you understand digital marketing roles, commonly required skills, interview preparation, and potential professional pathways.",
  },
  {
    title: "Industry Insights",
    description:
      "Develop awareness of marketing trends, emerging tools, and industry practices that can help you participate in informed professional discussions.",
  },
  {
    title: "Industry Visits and Guest Lectures",
    description:
      "Where available, gain exposure to professional environments through industry interactions, guest sessions, and learning opportunities with experienced professionals.",
  },
  {
    title: "Online Networking Platforms",
    description:
      "Use available online learning and communication platforms to interact with fellow learners, exchange ideas, and collaborate beyond the classroom.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
        {eyebrow}
      </p>

      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>

      <div className="mt-5 h-[3px] w-16 bg-[#d69b35]" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-xl font-bold text-[#d69b35]">
        {String(number).padStart(2, "0")}
      </span>

      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#c58b28]">
          {title}
        </h3>

        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingCertificationCourseAndhraPradesh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b] sm:text-sm">
            Eduratnam Education
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing
            <span className="mt-2 block text-[#e5ad4b]">
              Certification Course
            </span>
            <span className="mt-2 block text-white">
              In Andhra Pradesh
            </span>
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#e5ad4b]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Excellence!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69b35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of the digital realm with Eduratnam's Digital
              Marketing Certification Course in Andhra Pradesh. In today's
              dynamic online business environment, understanding digital
              marketing strategies is an important step toward developing
              relevant professional skills.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in the transformative potential of
              education. Our aim is to bridge the gap between ambition and
              achievement through structured learning, practical knowledge,
              and an understanding of the evolving digital marketing industry.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d69b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing certification course"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px] text-white">
                Learn. Practice. Achieve.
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
            title="Empowering Learners for Digital Success"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam is committed to providing learning experiences that
            connect education with practical industry knowledge. Our Digital
            Marketing Certification Course focuses on important marketing
            concepts, modern digital platforms, and the practical understanding
            needed to explore opportunities in the digital world.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To empower students, working professionals, and entrepreneurs
                with digital marketing knowledge, practical learning
                opportunities, and the confidence to pursue their goals in
                the digital environment.
              </p>
            </div>

            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to nurture talent, encourage creativity, and create a
                supportive learning community where learners and mentors can
                share knowledge and explore digital marketing opportunities.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />

          <p className="mb-6 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing course can help you build
            knowledge and prepare for new professional opportunities.
            Eduratnam focuses on expert guidance, practical learning,
            industry-relevant topics, and a supportive learning environment.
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

          <div className="mt-10 border-l-4 border-[#d69b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Transformation
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, working professional, or entrepreneur
              looking to strengthen your digital presence, Eduratnam provides
              a learning pathway to explore essential digital marketing
              concepts and develop practical knowledge.
            </p>
          </div>

        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Philosophy"
            title="Our Approach: Nurturing Digital Excellence"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Mastering digital marketing requires a combination of theoretical
            knowledge, practical skills, and an understanding of industry
            developments. Our learning approach is designed to help learners
            develop a broad skill set and understand how digital marketing
            works in real-world environments.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {approach.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#d69b35] text-lg font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>

                  <p className="text-[14px] leading-[1.9] text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white shadow-lg md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4b]">
              Transform Your Skills
            </p>

            <h3 className="mb-4 text-2xl font-bold md:text-3xl">
              Learn Beyond Conventional Education
            </h3>

            <p className="max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Our approach combines structured education, practical activities,
              mentorship, and industry awareness to help learners become more
              confident and adaptable in the changing digital marketing
              environment.
            </p>
          </div>

        </div>
      </section>

      {/* Networking Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Professional Connections"
            title="Building Your Network with Eduratnam's Digital Marketing Certification Course"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            In digital marketing, professional connections and knowledge
            sharing can be valuable alongside technical skills. Eduratnam
            encourages learners to explore networking, collaboration, and
            community engagement as part of their professional development.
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

          <div className="mt-10 border-l-4 border-[#d69b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Connect, Collaborate, and Grow
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore opportunities to interact with fellow learners,
              instructors, and the wider digital marketing community. Through
              collaborative learning and professional engagement, develop
              connections that can support your continued learning journey.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />

        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4b]">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Start Your Digital Marketing Journey with Eduratnam
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 bg-[#e5ad4b]" />

          <p className="mb-9 text-[15px] leading-[1.9] text-white/80">
            Build your knowledge, strengthen your practical understanding, and
            explore the opportunities of the digital world. Take the first step
            toward your digital marketing goals with Eduratnam.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d69b35] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>

    </main>
  );
}
