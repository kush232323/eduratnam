
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who bring industry knowledge, practical insights, and real-world examples to the online learning experience.",
  },
  {
    title: "Cutting-Edge Curriculum",
    description:
      "Explore an updated learning curriculum covering SEO, social media marketing, content creation, analytics, and other essential digital marketing concepts.",
  },
  {
    title: "Interactive Learning",
    description:
      "Engage with learning resources such as video lessons, quizzes, practical activities, and projects designed to make online education more engaging.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Learn online at your own pace and according to your schedule, making it easier to balance digital marketing education with personal and professional commitments.",
  },
  {
    title: "Course Completion Certification",
    description:
      "Learners who successfully complete the applicable course requirements can receive an Eduratnam course-completion certificate documenting their learning experience.",
  },
  {
    title: "Our Commitment",
    description:
      "Eduratnam aims to create a learning environment that encourages excellence, innovation, and professional growth for beginners as well as experienced learners.",
  },
];

const courseBenefits = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore multiple areas of digital marketing, including SEO, social media marketing, content creation, online advertising, and analytics to develop a well-rounded understanding.",
  },
  {
    title: "Industry-Relevant Content",
    description:
      "Learn about current digital marketing practices, tools, strategies, and platform developments through learning content that can evolve with industry requirements.",
  },
  {
    title: "Expert Instructors",
    description:
      "Gain knowledge and practical perspectives from experienced instructors who help explain digital marketing concepts and their real-world applications.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Apply what you learn through practical activities and projects that help develop problem-solving skills and an understanding of digital marketing campaigns.",
  },
  {
    title: "Flexibility and Accessibility",
    description:
      "Access online learning opportunities from different locations and organize your learning schedule around your daily responsibilities.",
  },
  {
    title: "Career-Relevant Learning",
    description:
      "Build knowledge and practical understanding that can support your preparation for digital marketing roles, freelance projects, and business opportunities.",
  },
];

const placement = [
  {
    title: "Dedicated Career Guidance",
    description:
      "Explore career guidance and personalized support to understand digital marketing career paths, professional expectations, and possible next steps.",
  },
  {
    title: "Industry Connections",
    description:
      "Get opportunities to learn about professional networks, digital marketing agencies, businesses, and relevant industry interactions where available.",
  },
  {
    title: "Resume Building and Interview Preparation",
    description:
      "Improve your professional presentation through resume guidance, interview preparation, and suggestions for communicating your skills and experience.",
  },
  {
    title: "Job Opportunity Guidance",
    description:
      "Receive guidance on identifying relevant digital marketing openings and understanding how to match your skills with potential job requirements.",
  },
  {
    title: "Internship Opportunities",
    description:
      "Explore relevant internship opportunities, where available, to gain practical exposure and understand professional digital marketing environments.",
  },
  {
    title: "Continued Placement Assistance",
    description:
      "Access applicable career support and placement guidance after course completion, subject to the available placement assistance program.",
  },
];

const approach = [
  {
    title: "Foundational Knowledge",
    description:
      "Build a strong foundation by understanding digital marketing principles, important channels, essential terminology, and the role of online marketing in modern businesses.",
  },
  {
    title: "Specialized Tracks",
    description:
      "Explore focused learning areas such as SEO, social media marketing, paid advertising, content marketing, and analytics based on your interests and goals.",
  },
  {
    title: "Interactive Learning",
    description:
      "Understand concepts through engaging learning resources, including video lessons, interactive quizzes, discussions, and practical examples.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your knowledge through hands-on activities and projects that help you apply marketing concepts to practical scenarios.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Stay aware of changing digital marketing trends, tools, platforms, and strategies through continuous learning and curriculum updates.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with relevant experience who can share practical knowledge, professional perspectives, and real-world examples.",
  },
  {
    title: "Flexibility and Convenience",
    description:
      "Organize your learning around your schedule and progress at a comfortable pace through available online learning resources.",
  },
  {
    title: "Personalized Support",
    description:
      "Get learning guidance, feedback, and assistance from instructors and support staff to help you address questions and improve your understanding.",
  },
  {
    title: "Placement Support",
    description:
      "Explore career guidance, resume preparation, interview support, and relevant internship or placement opportunities where available.",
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

export default function BestOnlineDigitalMarketingCoursesAndhraPradesh() {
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
            Best Online Digital
            <span className="mt-2 block text-[#e5ad4b]">
              Marketing Courses
            </span>
            <span className="mt-2 block text-white">
              In Andhra Pradesh
            </span>
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#e5ad4b]" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69b35]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69b35]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the secrets of success in the dynamic world of digital
              marketing with Eduratnam, where innovation meets education. As
              an online learning destination, Eduratnam aims to provide
              comprehensive digital marketing courses in Andhra Pradesh and
              help learners develop relevant knowledge and skills.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our mission is to equip aspiring digital marketers with the
              tools and understanding needed to navigate the digital
              environment. We focus on relevant strategies, technologies, and
              learning experiences that support professional development.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d69b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best online digital marketing courses at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px] text-white">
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
            eyebrow="About Eduratnam"
            title="Empowering Digital Marketers for Tomorrow"
          />

          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, our mission is to equip aspiring digital marketers
            with the tools and expertise necessary to navigate the digital
            world. We understand the importance of staying informed in a
            competitive market. Our courses focus on essential concepts,
            emerging strategies, and technologies that shape modern digital
            marketing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Mission
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                To help learners develop digital marketing knowledge and
                practical skills through accessible online education,
                structured learning, and industry-relevant concepts.
              </p>
            </div>

            <div className="border-l-4 border-[#d69b35] bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>

              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to foster an environment that promotes innovation,
                excellence, and growth for beginners, students, working
                professionals, and entrepreneurs.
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
              Join Eduratnam Today!
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a marketing professional looking to improve
              your skills or a beginner exploring a new career direction,
              Eduratnam offers an online learning pathway to help you
              understand the digital marketing landscape. Begin your journey
              and work toward your professional goals.
            </p>
          </div>

        </div>
      </section>

      {/* Online Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Explore Online Learning"
            title="Unleash Your Potential with Our Online Digital Marketing Courses"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam's online digital marketing courses are designed to
            introduce learners to important marketing concepts, strategies,
            and practical activities. Explore the benefits of structured
            online education and develop knowledge that can support your
            digital marketing journey.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseBenefits.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white shadow-lg md:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4b]">
              Start Your Learning Journey
            </p>

            <h3 className="mb-4 text-2xl font-bold md:text-3xl">
              Learn Digital Marketing at Your Own Pace
            </h3>

            <p className="max-w-3xl text-[15px] leading-[1.9] text-white/80">
              Build a strong understanding of digital marketing through
              flexible online learning, practical activities, and
              industry-relevant concepts. Take the next step toward developing
              your digital skills with Eduratnam.
            </p>
          </div>

        </div>
      </section>

      {/* Placement Assistance */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Career Development"
            title="Unlock Career Opportunities with Eduratnam's Placement Assistance"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing education is an important step toward
            professional development. Eduratnam aims to support learners
            beyond course content by offering applicable career guidance
            and placement assistance to help them explore opportunities in
            the digital marketing industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {placement.map((item, index) => (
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
              Prepare for Your Professional Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Develop your knowledge, improve your professional presentation,
              and explore relevant career opportunities with guidance from
              Eduratnam. Placement assistance is intended to support your
              efforts as you move from learning toward professional
              development.
            </p>
          </div>

        </div>
      </section>

      {/* Structured Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Structured Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in our structured approach to digital
            marketing education. Our learning methodology combines essential
            knowledge, specialized learning areas, interactive resources, and
            practical activities to create a comprehensive online learning
            experience.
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

          <div className="mt-10 border-l-4 border-[#d69b35] bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Success Journey Begins with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Join Eduratnam and experience a structured approach that goes
              beyond traditional learning. Explore digital marketing
              fundamentals, develop practical understanding, and work toward
              becoming a confident and adaptable digital marketing learner.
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
            Choose Eduratnam for the Best Online Digital Marketing Courses
          </h2>

          <div className="mx-auto mb-7 h-[3px] w-20 bg-[#e5ad4b]" />

          <p className="mb-9 text-[15px] leading-[1.9] text-white/80">
            Develop your skills, explore digital opportunities, and learn
            essential marketing strategies with Eduratnam. Start your online
            digital marketing learning journey and take a step toward your
            professional goals.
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
