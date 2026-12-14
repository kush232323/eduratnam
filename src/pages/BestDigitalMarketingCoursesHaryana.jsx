
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Learn the complete spectrum of digital marketing, from foundational concepts to advanced strategies and industry best practices.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through hands-on training designed around real-world digital marketing requirements.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals who share practical knowledge, industry insights, and guidance.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose learning paths suited to your current knowledge, interests, skill level, and career goals.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply your knowledge through projects, case studies, campaign exercises, and practical assignments.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get guidance with resume preparation, interview practice, career planning, and professional development.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn in an environment that encourages creativity, collaboration, discussion, and innovation.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online learning and flexible schedules that can fit around your personal and professional commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners and digital marketing enthusiasts to exchange ideas and learning experiences.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Explore evolving tools, technologies, platforms, and digital marketing practices to keep your knowledge relevant.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation with an introduction to digital marketing channels, strategies, terminology, and industry best practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn website optimization, keyword research, on-page SEO, technical SEO fundamentals, link building, and SEO-friendly content creation.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising, campaign setup, audience targeting, ad optimization, budgeting, and performance measurement using platforms such as Google Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement, campaign management, and performance analysis.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content planning, storytelling, copywriting, content creation, and distribution skills to connect with target audiences.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn email campaign planning, audience segmentation, engaging email creation, automation fundamentals, and campaign analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand website and campaign analytics, performance tracking, reporting, and data-driven marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore product promotion, e-commerce SEO, online advertising, product listings, and conversion optimization.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Learn mobile-friendly marketing, app promotion fundamentals, location-based strategies, and responsive user experiences.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced campaign strategies, emerging trends, marketing technologies, and methods for improving campaign performance.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Work on practical projects, real-world simulations, and case studies to understand how digital marketing concepts are applied.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Study topics that reflect current digital marketing trends, technologies, platforms, and commonly used practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through guidance from experienced professionals who bring practical knowledge and industry perspectives.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Follow a learning path according to your experience, interests, learning requirements, and career aspirations.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Use assessments, quizzes, assignments, and feedback sessions to review your progress and improve your understanding.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, group activities, workshops, and collaborative learning exercises.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Build career readiness through resume guidance, interview preparation, and professional development support.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online and flexible learning options to balance your education with other responsibilities.",
  },
  {
    title: "Community and Networking",
    description:
      "Interact with learners and digital marketing enthusiasts to exchange ideas and build professional connections.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Understand new platforms, marketing tools, technologies, and evolving strategies to stay prepared for future developments.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b32] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d99b32]/50 text-sm font-bold text-[#c58a25] transition group-hover:bg-[#d99b32] group-hover:text-white">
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
}

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99b32] bg-white p-6 shadow-[0_5px_25px_rgba(15,40,65,0.05)]">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">{description}</p>
    </div>
  );
}

export default function BestDigitalMarketingCoursesHaryana() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a33a]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Haryana
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99b32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your destination for the best digital marketing
              courses in Haryana. We are committed to equipping learners with
              the knowledge and practical skills needed to grow in the
              ever-evolving digital marketing industry.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Our courses are designed for beginners, students, entrepreneurs,
              and working professionals who want to understand digital
              marketing and develop industry-relevant capabilities.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert guidance, practical projects, case studies, and
              structured learning, we aim to help you build confidence and
              prepare for opportunities in the digital world.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing education"
              className="relative z-10 h-[390px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#e2a53d]">
                Learn • Practice • Grow
              </p>
              <p className="mt-1 text-lg font-bold">Learn Digital Marketing</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="About Us" title="Empowering Your Digital Journey" />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in helping individuals and businesses
            understand the opportunities of digital marketing. Our mission is
            to provide structured learning that combines foundational
            knowledge with practical exposure. Our courses cover SEO, SEM,
            social media marketing, content marketing, analytics, and other
            important digital marketing disciplines.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Learn from Practical Experience"
              description="Explore digital marketing concepts through practical examples, real-world projects, case studies, and campaign exercises that connect learning with application."
            />
            <InfoCard
              title="Build Industry-Relevant Skills"
              description="Develop an understanding of commonly used marketing channels, tools, techniques, and strategies to strengthen your digital marketing knowledge."
            />
            <InfoCard
              title="Learning for Different Skill Levels"
              description="Whether you are starting from the basics or looking to improve existing skills, explore learning topics that align with your experience and goals."
            />
            <InfoCard
              title="Career Guidance and Development"
              description="Get guidance on resume preparation, mock interviews, career planning, and professional development as you work towards your goals."
            />
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-[#173957] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-white">
              Start Your Digital Marketing Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are an entrepreneur looking to improve your online
              presence or a professional planning a career change, Eduratnam
              offers learning opportunities to help you explore the digital
              marketing field. Build your knowledge, practice your skills, and
              prepare for new opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Our Digital Marketing Courses in Haryana?"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning environment can make a difference in
            your digital marketing journey. Explore the features that make
            Eduratnam a learning destination for aspiring digital marketers.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Digital marketing continues to evolve with new platforms,
              technologies, and customer behaviours. Our learning approach
              encourages you to keep exploring, practicing, and improving your
              skills so you can adapt to changing digital requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Haryana"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing learning areas designed to
            help you understand different channels, develop practical
            capabilities, and build a strong foundation for your digital
            marketing journey.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Find the Right Learning Path
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              From digital marketing fundamentals to specialized topics such
              as SEO, PPC, social media, email marketing, and analytics, these
              learning areas can help you explore the skills required in
              different digital marketing roles.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Education"
          />
          <p className="mt-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe that effective digital marketing
            education goes beyond traditional classroom learning. Our
            approach combines practical activities, relevant learning
            materials, expert guidance, and continuous improvement to help
            learners apply their knowledge in real-world situations.
          </p>

          <div className="mt-7 grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              A Learning Experience Focused on Growth
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our approach is designed to help learners build knowledge,
              confidence, and practical understanding. By combining
              structured lessons with practice and feedback, we encourage
              continuous learning and preparation for the changing digital
              marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a33a]">
            Your Digital Future Starts Here
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Begin Your Journey with the Best Digital Marketing Courses in Haryana
          </h2>
          <div className="mx-auto my-6 h-[3px] w-16 bg-[#d99b32]" />
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Don't just adapt to change; prepare to lead it. Join Eduratnam to
            explore digital marketing, strengthen your skills, and take the
            next step towards your learning and career goals.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-[1px] text-[#102e48] transition hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}