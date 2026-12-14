
import React from "react";

const whyChoose = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Learn digital marketing strategies with insights into local market requirements and a broader global perspective. Develop skills that can be applied across different industries and markets.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "Understand digital marketing through practical projects, case studies, and real-world examples that help connect theoretical concepts with professional applications.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing concepts, tools, and techniques through learning content designed around current industry practices and evolving trends.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, the learning approach can help you develop knowledge according to your existing skills and career goals.",
  },
  {
    title: "Technology Integration",
    description:
      "Experience technology-supported learning through interactive online sessions, digital tools, practical demonstrations, and guided exercises.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Get learning guidance, feedback, and support from instructors to help you understand concepts and improve your digital marketing skills.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals, exchange ideas, collaborate on learning activities, and build useful professional connections.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We emphasize practical learning through projects, case studies, and demonstrations so you can understand how digital marketing concepts work in real situations.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Our learning approach supports beginners as well as experienced learners, helping them develop skills according to their individual learning goals.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore essential digital marketing topics and learn about changing trends, tools, and techniques used in the digital marketing industry.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through instructor-led sessions and practical insights that help you understand digital marketing concepts and their professional applications.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Interactive online learning and technology-supported activities make it easier to understand digital marketing tools and workflows.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Learning activities and constructive feedback help you identify areas for improvement and track your progress throughout the course.",
  },
  {
    title: "Community Engagement",
    description:
      "Engage with other learners, exchange ideas, and participate in collaborative learning activities that support your development.",
  },
  {
    title: "Placement Assistance",
    description:
      "Receive career guidance and placement assistance, subject to available opportunities and the applicable program terms.",
  },
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    description:
      "Receive a course completion certificate after successfully fulfilling the applicable course requirements. It can help document your learning journey and acquired skills.",
  },
  {
    title: "Continued Learning Resources",
    description:
      "Explore available learning materials and resources to revise important concepts and continue developing your digital marketing knowledge.",
  },
  {
    title: "Learner Community",
    description:
      "Stay connected with fellow learners and build professional relationships through available community and networking opportunities.",
  },
  {
    title: "Updated Learning Materials",
    description:
      "Explore additional learning resources, webinars, and workshops when available to understand new developments in digital marketing.",
  },
  {
    title: "Job and Placement Assistance",
    description:
      "Get guidance for exploring relevant job opportunities, preparing for interviews, and understanding career options in digital marketing.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Seek guidance on career development, skill improvement, and professional growth from instructors and available mentors.",
  },
  {
    title: "Advanced Learning Opportunities",
    description:
      "Explore advanced courses and specialized learning programs to strengthen your knowledge in specific areas of digital marketing.",
  },
  {
    title: "Industry Exposure",
    description:
      "Learn about relevant industry events, seminars, and professional activities whenever such opportunities are available.",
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

export default function DigitalMarketingOnlineClassHimachalPradesh() {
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
            Digital Marketing Online Class In Himachal Pradesh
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
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              digital marketing online class in Himachal Pradesh, helping
              students, professionals, and entrepreneurs understand the
              opportunities of the digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert-led instruction, interactive learning, practical
              activities, and flexible learning options, we aim to make
              digital marketing education accessible and useful for learners
              with different goals and experience levels.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d99a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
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

      {/* About Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Empowering Learners Through Digital Education"
            center
          />

          <p className="mx-auto mb-10 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on providing an engaging learning environment
            where learners can understand digital marketing concepts and
            develop practical knowledge. Our online learning approach
            combines expert guidance, interactive sessions, flexible learning
            options, and opportunities to connect with a community of
            like-minded individuals.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Expert-Led Courses"
              description="Learn from instructors who bring practical knowledge and professional insights into digital marketing topics, helping you understand how strategies are applied in real-world situations."
            />
            <InfoCard
              title="Interactive Learning Environment"
              description="Explore online sessions, case studies, demonstrations, and hands-on learning activities designed to make digital marketing concepts easier to understand."
            />
            <InfoCard
              title="Tailored Curriculum"
              description="Build your understanding through learning content covering important digital marketing concepts, whether you are starting as a beginner or improving existing skills."
            />
            <InfoCard
              title="Flexible Learning Options"
              description="Online learning options can help you balance your education with professional and personal responsibilities, subject to the available class schedule."
            />
            <InfoCard
              title="Placement Assistance"
              description="Access career guidance and placement assistance to help you explore professional opportunities in the digital marketing field, subject to availability."
            />
            <InfoCard
              title="Community Support"
              description="Connect with fellow learners, exchange ideas, discuss digital marketing topics, and participate in a collaborative learning environment."
            />
          </div>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Embark on a Journey of Digital Excellence
            </h3>
            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Whether you want to become a digital marketing professional,
              strengthen your business knowledge, or explore entrepreneurship,
              Eduratnam can support your learning journey with digital
              marketing education and practical guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="What Sets Apart Our Digital Marketing Online Class in Himachal Pradesh?"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience that combines practical
            understanding, industry-oriented knowledge, technology-supported
            education, and professional guidance to help you develop your
            digital marketing skills.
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
              Join a Learning Environment Built for Growth
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam brings together learning resources, instructor
              guidance, and collaborative opportunities to help you prepare
              for the challenges and opportunities of the digital era. Start
              developing the knowledge and confidence required to explore a
              career in digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery at Eduratnam"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in creating a holistic learning
            experience that goes beyond conventional education. Our approach
            focuses on helping learners transform theoretical knowledge into
            practical digital marketing skills.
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

          <div className="mt-10 border border-gray-200 bg-white p-7 md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-[#173957]">
              Knowledge That Moves Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach combines innovation, practical learning, and
              instructor guidance. From interactive online sessions to
              continuous feedback, each learning activity is designed to
              support your development and help you understand the changing
              digital marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Unlocking After-Course Benefits"
            center
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Completing an online class is an important step in your learning
            journey. Continue building your knowledge with available
            resources, career guidance, networking opportunities, and
            additional learning options.
          </p>

          <div className="grid gap-x-10 md:grid-cols-2">
            {afterCourse.map((item, index) => (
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
              Your Learning Journey Continues with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our focus is to support your continued growth through learning
              resources, career guidance, and available professional
              opportunities. Build on the knowledge gained during your course
              and keep developing your digital marketing skills.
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
            Start Your Digital Journey
          </p>
          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>
          <p className="mb-8 text-[15px] leading-[1.9] text-white/80">
            Take the next step towards digital excellence with Eduratnam's
            Digital Marketing Online Class in Himachal Pradesh. Learn,
            practice, and develop the skills to explore new opportunities in
            the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
