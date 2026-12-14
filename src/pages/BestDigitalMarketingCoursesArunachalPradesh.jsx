
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore the complete digital marketing landscape, from fundamental concepts to advanced strategies, with topics covering SEO, SEM, social media, content marketing and analytics.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge through learning activities designed around commonly used digital marketing techniques, tools and industry practices.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals who share practical knowledge, insights and guidance to help you understand the digital marketing industry.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning paths that match your current knowledge and career goals, whether you are a beginner or an experienced professional.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through hands-on projects, case studies, exercises and simulations based on real-world marketing situations.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-oriented guidance, resume-building support and mock interview preparation to help you explore digital marketing opportunities.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn in an environment designed to encourage creativity, collaboration, discussion and practical skill development.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options to manage your digital marketing education alongside other responsibilities.",
  },
  {
    title: "Learner Community",
    description:
      "Connect with fellow learners and build professional relationships through available learning and networking activities.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep developing your knowledge with learning resources and course updates that address changes in digital marketing trends and practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding its key channels, strategies, terminology and essential industry practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand keyword research, website optimization, SEO-friendly content and techniques that help improve organic search visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn paid advertising fundamentals, campaign setup, audience targeting, budget management and performance optimization across advertising platforms.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement and campaign strategies for building brand awareness.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content creation and storytelling skills to create useful, engaging and shareable content for target audiences.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn how to plan email campaigns, write engaging messages, manage subscribers and understand campaign performance.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand digital marketing data, track campaign performance and use analytics insights to improve marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer engagement and conversion improvement techniques.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Learn mobile-friendly marketing approaches, app promotion concepts, location-based marketing and responsive user experiences.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, campaign planning and emerging digital trends to strengthen your existing marketing knowledge.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Build confidence by applying concepts through hands-on projects, practical exercises, case studies and real-world marketing scenarios.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study topics designed around current digital marketing practices, technologies and commonly used marketing strategies.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Gain guidance from experienced instructors and learn through practical explanations, examples and industry insights.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning path that supports your existing knowledge, interests and professional development goals.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Track your progress through assessments, quizzes and feedback activities that help identify areas for improvement.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Take part in discussions, workshops and group activities that encourage collaboration and a better understanding of concepts.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Prepare for career opportunities with available resume guidance, mock interview preparation and career-oriented support.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Manage your learning through available online and part-time options according to your schedule and course structure.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with other learners and professionals through available community activities and networking opportunities.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Continue exploring new digital marketing methods and adapt your knowledge as platforms, technologies and audience behavior evolve.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-extrabold text-[#d99a32]">
        {String(number).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-[#d99a32]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function BestDigitalMarketingCoursesArunachalPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-16 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e6a83e]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses in Arunachal Pradesh
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[36px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99a32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>, your
              learning destination for the best digital marketing courses in
              Arunachal Pradesh. We understand the changing nature of the
              digital world and aim to equip learners with the knowledge and
              practical skills needed to explore this growing industry.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, entrepreneur or working professional,
              our learning programs are designed to help you understand digital
              marketing concepts and apply them to practical situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Courses"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Explore Digital Marketing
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to empower individuals and businesses
            with digital marketing knowledge. We offer learning opportunities
            that combine theoretical understanding with practical experience
            to support different skill levels and career aspirations.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Expert-Led Learning
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Learn from experienced professionals and gain useful insights
                into digital marketing concepts, tools, strategies and
                practical industry applications.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Hands-On Experience
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Develop your understanding through practical projects, case
                studies, exercises and simulations that connect learning with
                real marketing situations.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Learning for Every Level
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Explore learning options suited to beginners and professionals
                who want to strengthen their knowledge or develop specialized
                digital marketing skills.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a32] bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Career Guidance
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Access available career guidance, resume preparation support
                and mock interview activities to help you prepare for
                opportunities in digital marketing.
              </p>
            </div>
          </div>

          <div className="mt-9">
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are an entrepreneur looking to improve your online
              presence or a professional exploring a career change, Eduratnam
              aims to support your learning journey with practical digital
              marketing education.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Our approach focuses on practical knowledge, experienced
            instruction and flexible learning. We aim to help learners build
            the confidence and skills needed to understand and work with
            different digital marketing channels.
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
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Courses"
            title="Our Best Digital Marketing Courses in Arunachal Pradesh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore different areas of digital marketing through structured
            learning programs. Each course focuses on a specific skill set
            and helps learners develop knowledge through relevant concepts
            and practical activities.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#102e48] p-8 text-white md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
              Find Your Learning Path
            </p>
            <h3 className="mb-4 text-2xl font-bold">
              Develop Skills That Support Your Digital Goals
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              From digital marketing fundamentals to specialized areas such
              as SEO, PPC, social media and analytics, explore learning
              opportunities that match your interests and professional
              development goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe effective digital marketing education
            should go beyond traditional classroom learning. Our approach
            combines practical activities, relevant curriculum, expert
            guidance and continuous learning to help students develop
            applicable skills.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-xl font-bold text-[#173957]">
              Build Your Future with Continuous Learning
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with new platforms,
              technologies and audience expectations. Keep exploring new
              techniques, improving your skills and applying your knowledge
              to stay prepared for the changing digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center md:py-24">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e6a83e]">
            Start Your Journey
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-[42px]">
            Take the Next Step Towards Digital Marketing Success
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 rounded-full bg-[#d99a32]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Elevate your knowledge, strengthen your practical skills and
            explore new career possibilities with Eduratnam. Begin your
            digital marketing learning journey and prepare for the
            opportunities of the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
