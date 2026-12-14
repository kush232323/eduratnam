
import React from "react";

const courseModules = [
  {
    title: "Introduction to Digital Marketing",
    description:
      "Understand the fundamentals of digital marketing, its evolution, important terminology, and the strategies businesses use to reach audiences through online channels.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn keyword research, on-page optimization, off-page SEO, and other techniques that help improve website visibility and attract relevant organic traffic.",
  },
  {
    title: "Social Media Marketing (SMM)",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and advertising strategies for building brand awareness.",
  },
  {
    title: "Email Marketing",
    description:
      "Understand how to plan email campaigns, create engaging messages, communicate with target audiences, and improve campaign performance.",
  },
  {
    title: "Content Marketing",
    description:
      "Develop an understanding of content creation, content planning, and distribution strategies to attract, engage, and retain a target audience.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the basics of paid advertising, campaign creation, audience targeting, bidding strategies, and ad optimization across platforms such as Google Ads.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand how analytics tools help measure campaign performance, interpret important metrics, and make informed digital marketing decisions.",
  },
  {
    title: "Mobile Marketing",
    description:
      "Explore mobile-focused marketing strategies, mobile-friendly content, and techniques for reaching audiences through smartphones and other mobile devices.",
  },
  {
    title: "Practical Assignments and Projects",
    description:
      "Apply your learning through practical assignments and projects designed around common digital marketing activities and real-world scenarios.",
  },
  {
    title: "Interactive Learning Experience",
    description:
      "Participate in interactive sessions, discussions, and question-and-answer activities to strengthen your understanding and learn collaboratively.",
  },
];

const whyChoose = [
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Learn through a curriculum that combines foundational concepts with practical activities and is designed around evolving digital marketing trends and industry practices.",
  },
  {
    title: "Expert Faculty with Practical Experience",
    description:
      "Gain insights through instructor-led learning and practical explanations that help you understand how digital marketing concepts are applied professionally.",
  },
  {
    title: "Practical Application through Projects",
    description:
      "Work on assignments and practical projects that help you apply digital marketing knowledge, strengthen your skills, and build examples of your work.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Take part in online learning activities, discussions, and interactive sessions that encourage collaboration and knowledge sharing.",
  },
  {
    title: "Personalized Attention and Support",
    description:
      "Get learning assistance and guidance to help you understand challenging concepts, improve your assignments, and progress through the course.",
  },
  {
    title: "Industry Connections and Placement Assistance",
    description:
      "Explore career guidance and placement assistance to understand job opportunities and prepare for professional roles, subject to availability.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online with flexible study options that can help you balance your course with personal and professional responsibilities.",
  },
  {
    title: "Continuous Learning and Alumni Community",
    description:
      "Continue developing your knowledge through available learning resources, networking opportunities, and community engagement after course completion.",
  },
];

const learningBenefits = [
  {
    title: "Build Digital Marketing Knowledge",
    description:
      "Develop an understanding of important digital marketing channels, strategies, tools, and techniques used in the online business environment.",
  },
  {
    title: "Develop Practical Skills",
    description:
      "Strengthen your knowledge through assignments and practical activities that help you understand how digital marketing tasks are performed.",
  },
  {
    title: "Improve Career Readiness",
    description:
      "Build a foundation for exploring opportunities in SEO, social media marketing, content marketing, email marketing, and other digital marketing areas.",
  },
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements. This can help document your learning and acquired skills.",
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

export default function DigitalMarketingCourseOnlineHimachalPradesh() {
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
            Digital Marketing Course Online In Himachal Pradesh
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a32]" />
        </div>
      </section>

      {/* Introduction Section */}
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
              At Eduratnam, we understand that the digital landscape is
              constantly evolving. To thrive in today's competitive market,
              individuals need the latest skills and knowledge. Our digital
              marketing course online in Himachal Pradesh is designed to
              support aspiring marketers, students, professionals, and
              entrepreneurs.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              We focus on combining theoretical knowledge with practical
              applications, helping learners understand digital marketing
              concepts and explore how they can be used in real-world
              situations.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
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
            title="Building Digital Skills for a Changing World"
            center
          />

          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we are passionate about nurturing talent and
            supporting learners in the dynamic field of digital marketing.
            Our learning approach brings together foundational concepts,
            practical assignments, instructor guidance, and interactive
            online education to help students develop useful professional
            skills.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Expert Faculty"
              description="Learn through instructor-led sessions and practical explanations from professionals with knowledge of digital marketing concepts and industry practices."
            />

            <InfoCard
              title="Comprehensive Curriculum"
              description="Explore SEO, social media marketing, content marketing, email marketing, PPC advertising, analytics, mobile marketing, and other important topics."
            />

            <InfoCard
              title="Interactive Learning Environment"
              description="Engage in online sessions, discussions, and learning activities that encourage participation and collaboration with fellow learners."
            />

            <InfoCard
              title="Industry-Relevant Projects"
              description="Apply your knowledge through practical assignments and projects designed to introduce common digital marketing tasks and scenarios."
            />

            <InfoCard
              title="Placement Assistance"
              description="Access available career guidance and placement assistance to help you explore professional opportunities in the digital marketing field."
            />

            <InfoCard
              title="Flexibility and Convenience"
              description="Study through online learning options that can help you manage your education alongside your personal and professional commitments."
            />
          </div>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Start Your Digital Marketing Journey with Eduratnam
            </h3>

            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Develop the knowledge and skills needed to explore the
              competitive digital landscape. Join a learning community
              focused on practical knowledge, continuous improvement, and
              digital innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Overview"
            title="Our Digital Marketing Course Online in Himachal Pradesh"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Our digital marketing course online in Himachal Pradesh covers
            essential areas of online marketing. Each module is designed to
            help learners understand important concepts, explore practical
            applications, and develop knowledge of the tools and strategies
            used in digital marketing.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {courseModules.map((item, index) => (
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
              Learn Through Practical Assignments and Projects
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Along with understanding digital marketing concepts, learners
              can strengthen their knowledge through assignments, practical
              activities, interactive sessions, and discussions. These
              learning experiences help connect classroom concepts with
              common digital marketing activities.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="What Sets Apart Eduratnam's Digital Marketing Course Online?"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our focus goes beyond theoretical education. We aim
            to create a learning experience that combines practical
            understanding, expert guidance, interactive activities, and
            flexible learning options.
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

          <div className="mt-10 border border-gray-200 bg-white p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Choose Learning That Supports Your Goals
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to develop new skills, improve your existing
              knowledge, or explore a career in digital marketing, Eduratnam
              provides a learning environment focused on knowledge,
              application, and continuous development.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Learning Benefits"
            title="Build Skills for Your Digital Marketing Journey"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Develop a foundation in digital marketing and explore different
            career and business applications through structured learning and
            practical activities.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {learningBenefits.map((item) => (
              <InfoCard
                key={item.title}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Your Success Story Starts with Learning
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing offers opportunities across different
              industries and business models. Continue improving your
              knowledge, practice your skills, and explore professional
              possibilities with the learning foundation you develop at
              Eduratnam.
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
            Enroll with Eduratnam
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Where Excellence Meets Innovation!
          </h2>

          <p className="mb-8 text-[15px] leading-[1.9] text-white/80">
            Begin your digital marketing journey with Eduratnam's Digital
            Marketing Course Online in Himachal Pradesh. Learn important
            concepts, develop practical skills, and take the next step
            towards your digital future.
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
