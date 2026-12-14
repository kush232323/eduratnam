
import React from "react";

const differentiators = [
  {
    title: "Local Expertise, Global Perspective",
    description:
      "Eduratnam's digital marketing courses are crafted by industry experts who understand local market intricacies. With a global perspective, our courses equip you with skills that can be applied across geographical boundaries.",
  },
  {
    title: "Practical Insights for Real-World Impact",
    description:
      "We go beyond theory by providing practical insights through hands-on projects, case studies, and simulations. This helps you gain actionable knowledge that you can apply in professional situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Stay ahead with a curriculum designed around the latest trends, tools, and technologies in digital marketing. Course content can be updated to reflect the changing requirements of the industry.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different goals. Our learning approach supports beginners as well as experienced professionals, helping them focus on the skills most relevant to their aspirations.",
  },
  {
    title: "Cutting-Edge Technology Integration",
    description:
      "Eduratnam uses technology to enhance the online learning experience through interactive sessions, practical activities, and virtual learning environments.",
  },
  {
    title: "Personalized Mentorship",
    description:
      "Learn with guidance and feedback from experienced instructors who can help you understand concepts, work through challenges, and improve your digital marketing skills.",
  },
  {
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners, mentors, and professionals. Build relationships, exchange ideas, collaborate on projects, and explore opportunities for continuous learning.",
  },
];

const approach = [
  {
    title: "Hands-On Learning Experience",
    description:
      "We prioritize practical learning so that theoretical knowledge becomes useful skills. Online classes include real-world projects, case studies, and simulations that help you apply concepts in an interactive environment.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner learning the fundamentals or a professional seeking advanced expertise, our learning approach is designed to support your individual needs and aspirations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our curriculum focuses on current digital marketing trends and practices. Learning materials are reviewed and updated to help students understand the changing digital landscape.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with practical experience in digital marketing. Gain insights, guidance, and real-world perspectives while understanding different areas of the industry.",
  },
  {
    title: "Technology-Driven Innovation",
    description:
      "Eduratnam integrates digital tools and technologies into the learning process. Interactive online sessions and virtual learning activities create an engaging educational environment.",
  },
  {
    title: "Continuous Assessment and Feedback",
    description:
      "Track your progress through assessments and constructive feedback. Identify areas for improvement and make informed adjustments throughout your learning journey.",
  },
  {
    title: "Community Engagement",
    description:
      "Become part of a learning community where you can connect with students, professionals, and mentors, exchange ideas, and collaborate on learning activities.",
  },
  {
    title: "Placement Assistance",
    description:
      "Our placement assistance initiative provides career guidance and helps learners explore relevant opportunities in the digital marketing industry.",
  },
];

const benefits = [
  {
    title: "Certification of Excellence",
    description:
      "After successfully completing the course requirements, learners can receive an Eduratnam course-completion certificate that reflects their learning and acquired digital marketing skills.",
  },
  {
    title: "Access to Course Content",
    description:
      "Continue revisiting important concepts and learning materials after the course, subject to the applicable course access terms. This helps you revise topics and strengthen your knowledge.",
  },
  {
    title: "Alumni Community",
    description:
      "Connect with fellow learners and alumni, participate in discussions, share experiences, and build professional relationships that can support your career growth.",
  },
  {
    title: "Continuous Learning Resources",
    description:
      "Explore additional learning resources, webinars, and workshops where available. Keep developing your knowledge of digital marketing tools, strategies, and industry developments.",
  },
  {
    title: "Job Placement Assistance",
    description:
      "Get support in exploring career opportunities, job portals, and relevant industry connections as you prepare to enter the professional world of digital marketing.",
  },
  {
    title: "Career Guidance and Mentorship",
    description:
      "Receive career guidance and mentorship to help you understand career paths, improve your skills, and make informed decisions about your professional journey.",
  },
  {
    title: "Discounts on Advanced Courses",
    description:
      "Explore available discounts on selected advanced courses and specialized learning programs to deepen your knowledge in specific areas of digital marketing.",
  },
  {
    title: "Access to Industry Events",
    description:
      "Discover opportunities to participate in industry events, conferences, and seminars where available. Learn about emerging trends and connect with digital marketing professionals.",
  },
];

const features = [
  {
    title: "Expert-Led Courses",
    description:
      "Our digital marketing courses are designed and delivered by experienced industry professionals. Learn from instructors who bring practical knowledge and insights from the evolving digital landscape.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Experience engaging online classes through live sessions, real-world case studies, and hands-on projects that help you apply theoretical concepts to practical scenarios.",
  },
  {
    title: "Tailored Curriculum",
    description:
      "Our carefully curated curriculum covers essential aspects of digital marketing. Whether you are a beginner or looking to improve your existing skills, the learning approach supports different requirements.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Balance your personal and professional commitments with flexible online learning options and class schedules, subject to available batches.",
  },
  {
    title: "Placement Assistance",
    description:
      "Get career guidance and placement assistance to help you explore opportunities in digital marketing and prepare for your professional journey.",
  },
  {
    title: "Community Support",
    description:
      "Join a community of learners who share an interest in digital marketing. Connect with peers, exchange ideas, and grow through collaborative learning.",
  },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div className="mt-5 h-[3px] w-16 bg-amber-500" />
    </div>
  );
}

function ContentItem({ number, title, description }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <div className="shrink-0 pt-1 text-2xl font-extrabold text-amber-500">
        {String(number).padStart(2, "0")}
      </div>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingOnlineClassAndhraPradesh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400 sm:text-sm">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Online Class
            <span className="block text-amber-400">
              In Andhra Pradesh
            </span>
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with
              the knowledge and skills needed to thrive in the dynamic
              world of digital marketing. Our mission is to provide a
              comprehensive and cutting-edge digital marketing online
              class in Andhra Pradesh, ensuring that students,
              professionals, and entrepreneurs can harness the full
              potential of the digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you aspire to become a digital marketing
              professional, enhance your business knowledge, or start
              a new entrepreneurial journey, Eduratnam supports your
              pursuit of digital excellence.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 -left-4 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-amber-300">
                Your Digital Journey Starts Here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US / FEATURES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Why Learn Digital Marketing Online with Eduratnam?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam is committed to making digital marketing education
            engaging, practical, and accessible. Our online learning
            approach combines expert guidance, interactive learning,
            flexible options, and community support to help learners
            build relevant skills.
          </p>

          <div className="grid gap-0 md:grid-cols-2 md:gap-x-12">
            {features.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Embark on a Journey of Digital Excellence with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Explore our digital marketing online class in Andhra
              Pradesh and take the first step towards developing
              practical digital skills. Join Eduratnam, where knowledge
              meets innovation!
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Difference"
            title="What Sets Apart Our Digital Marketing Online Class in Andhra Pradesh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Embark on a transformative learning journey with Eduratnam,
            where excellence meets innovation. Discover the distinctive
            features that make our online learning experience valuable
            for aspiring digital marketers.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-amber-500 bg-[#f6f8fb] p-7">
            <p className="text-[15px] leading-[1.95] text-gray-600">
              It is a learning experience designed to prepare you for
              the challenges and opportunities of the digital era.
              Join Eduratnam and discover an environment where
              innovation meets expertise.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery at Eduratnam"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in fostering a holistic learning
            experience that goes beyond conventional education. Our
            approach to delivering a digital marketing online class
            in Andhra Pradesh focuses on cultivating digital mastery
            and helping learners thrive in the evolving digital
            marketing landscape.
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

          <div className="mt-10 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Apply and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach is built on innovation, expertise, and a
              commitment to learning. Join us on a journey where
              theoretical knowledge develops into practical skills,
              helping you build confidence in the competitive world
              of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Beyond Learning"
            title="Unlocking After-Course Benefits"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing our online class in Andhra Pradesh is not just
            a milestone; it can be the beginning of a journey filled
            with new learning opportunities. Eduratnam aims to provide
            continued resources and guidance to support learners
            beyond their course.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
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
              Your Growth Goes Beyond the Classroom
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam's after-course support is designed to help
              learners continue developing their skills, explore
              career opportunities, and stay connected with the
              digital marketing community.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Start Your Digital Journey
          </p>

          <h2 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards your digital marketing goals.
            Explore our online classes in Andhra Pradesh, learn
            practical skills, and build a strong foundation for your
            future in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Enquire Now
          </a>
        </div>
      </section>
    </main>
  );
}
