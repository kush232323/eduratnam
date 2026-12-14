
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore a broad range of digital marketing topics, from fundamental concepts to advanced strategies. Our learning content is designed to help you understand different channels and their role in online marketing.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge of SEO, paid advertising, social media, content marketing, analytics, and other important digital marketing disciplines.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn through instructor-led sessions and practical explanations that help you understand digital marketing concepts, tools, and professional applications.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, explore learning options that align with your existing knowledge, interests, and career goals.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through assignments, case studies, practical projects, and activities based on common digital marketing scenarios.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get guidance for resume preparation, interview practice, career planning, and exploring professional opportunities in the digital marketing field.",
  },
  {
    title: "Learning Environment",
    description:
      "Learn through an environment designed to encourage creativity, collaboration, discussions, and the development of digital marketing knowledge.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online and other available learning schedules that can help you balance your education with personal and professional commitments.",
  },
  {
    title: "Learner Community",
    description:
      "Connect with fellow learners and professionals, exchange ideas, and build useful relationships through available community and networking activities.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Keep developing your knowledge through learning resources and course updates that reflect changing digital marketing tools, technologies, and practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand key online marketing channels, basic strategies, industry terminology, and the role of digital platforms in business growth.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, website optimization, SEO-friendly content, on-page and off-page techniques, and ways to improve organic search visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising concepts, campaign creation, audience targeting, budget planning, and optimization across platforms such as Google Ads and Bing Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and strategies for developing effective social media campaigns.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content planning and creation skills. Learn how to create useful, engaging, and relevant content for different audiences and online platforms.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, audience segmentation, engaging email content, subscriber communication, and basic campaign performance analysis.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to understand digital marketing metrics, monitor campaign performance, interpret data, and use insights to improve marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listings, customer engagement, conversion optimization, and marketing approaches for e-commerce businesses.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-friendly content, mobile app promotion, responsive experiences, and strategies for reaching audiences on smartphones and other devices.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced digital marketing concepts, emerging trends, campaign strategies, and practical approaches for learners looking to strengthen existing skills.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "We emphasize learning by doing. Practical projects, case studies, assignments, and simulations help learners connect theoretical concepts with common marketing activities.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our learning content focuses on important digital marketing concepts, tools, and techniques while keeping changing industry practices in consideration.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Instructor-led learning and practical explanations help students understand digital marketing topics and how they can be applied in professional situations.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Different learners have different goals. Our learning approach supports beginners as well as experienced professionals who want to strengthen specific skills.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Assessments, quizzes, assignments, and constructive feedback help learners understand their progress and identify areas where they can improve.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Discussions, group activities, workshops, and collaborative exercises encourage participation and help learners exchange knowledge.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Explore career guidance, resume preparation, mock interview practice, and available placement assistance to prepare for professional opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Online and available part-time learning options can help learners manage their education alongside other responsibilities.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with fellow learners and professionals through available networking and community activities to exchange ideas and build relationships.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Continue developing your knowledge of digital marketing as tools, technologies, platforms, and industry practices evolve.",
  },
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={center ? "mb-10 text-center" : "mb-8"}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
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
      <span className="pt-1 text-2xl font-bold text-[#d99a32]">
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
}

function InfoCard({ title, description }) {
  return (
    <div className="h-full border-l-[3px] border-[#d99a32] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.9] text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function BestDigitalMarketingCoursesHimachalPradesh() {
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e3a43d]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Himachal Pradesh
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam. Our best digital marketing courses in Himachal
              Pradesh are designed to help students, professionals, and
              entrepreneurs develop the knowledge and skills needed to
              understand today's evolving digital industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              We focus on practical learning, industry-oriented topics, and
              career-focused guidance to help learners build a strong
              foundation and explore opportunities in digital marketing.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam best digital marketing courses"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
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
            eyebrow="About Us"
            title="Empowering Your Digital Marketing Journey"
            center
          />

          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in supporting learners who want to
            develop their digital marketing knowledge. Our courses combine
            foundational concepts with practical activities to help students
            understand different marketing channels and their applications.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Expert-Led Learning"
              description="Learn through instructor guidance and practical insights that help you understand the latest digital marketing concepts, techniques, and professional practices."
            />

            <InfoCard
              title="Learning by Doing"
              description="Apply theoretical knowledge through practical projects, case studies, and simulations that introduce common challenges in digital marketing."
            />

            <InfoCard
              title="Learning for Different Skill Levels"
              description="Explore learning options designed to support beginners as well as experienced professionals who want to improve their digital marketing knowledge."
            />

            <InfoCard
              title="Wide Range of Digital Skills"
              description="Develop an understanding of SEO, SEM, social media marketing, content marketing, analytics, paid advertising, and other digital marketing disciplines."
            />

            <InfoCard
              title="Career Guidance"
              description="Get guidance on resume preparation, interview practice, career planning, and available professional opportunities in the digital marketing field."
            />

            <InfoCard
              title="Continuous Development"
              description="Build your knowledge through learning activities and resources that help you understand changing trends and developments in digital marketing."
            />
          </div>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Become a Confident Digital Marketing Learner
            </h3>

            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Whether you are an entrepreneur looking to improve your online
              presence or a professional exploring a career change, Eduratnam
              can support your journey with digital marketing education and
              practical learning.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Our Digital Marketing Courses in Himachal Pradesh?"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience focused on practical skills,
            relevant knowledge, instructor support, and flexible learning
            opportunities. Our aim is to help you build the confidence to
            explore the digital marketing industry.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Learning That Goes Beyond the Classroom
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam focuses on building a practical understanding of
              digital marketing. Through guided learning, assignments, and
              career-focused support, learners can develop skills that help
              them prepare for different professional and business
              opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Best Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Himachal Pradesh"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Explore different areas of digital marketing through our
            structured course topics. Each learning area focuses on important
            concepts and practical skills that can help you understand the
            digital marketing landscape.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border border-gray-200 bg-white p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Find the Right Learning Path for Your Goals
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to start with digital marketing fundamentals
              or strengthen your knowledge in a specialized area, these
              learning topics can help you develop a broader understanding
              of online marketing. Course availability and structure may vary.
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
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, effective digital marketing education goes beyond
            traditional classroom learning. Our approach combines practical
            activities, industry-oriented knowledge, instructor guidance,
            and continuous learning to help students develop relevant skills.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Prepare for the Evolving Digital Future
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach encourages adaptability, creativity,
              and continuous improvement. By developing an understanding of
              digital marketing tools, strategies, and professional
              practices, you can prepare yourself to explore new challenges
              and opportunities in the digital world.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e3a43d]">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Choose Eduratnam for Digital Marketing Excellence!
          </h2>

          <p className="mb-8 text-[15px] leading-[1.9] text-white/80">
            Explore the best digital marketing courses in Himachal Pradesh
            with Eduratnam. Develop your knowledge, strengthen your practical
            skills, and take the next step towards your digital marketing
            goals.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
}
