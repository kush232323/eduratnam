
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Our digital marketing courses in Manipur cover the complete spectrum of digital marketing, from fundamental concepts to advanced strategies, helping learners develop a broad understanding of the field.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge of in-demand digital marketing skills through activities and projects designed around real-world marketing scenarios.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced instructors who bring practical knowledge, industry insights, and professional guidance to the learning experience.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Explore learning options suited to different skill levels and career goals, whether you are a beginner or a professional looking to improve your digital marketing knowledge.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply concepts through practical projects, case studies, and simulations to develop confidence in handling different digital marketing activities.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-oriented guidance through available resume-building support, interview preparation, and networking opportunities.",
  },
  {
    title: "Learning Facilities",
    description:
      "Explore the available learning environment and resources designed to support focused study, collaboration, and practical learning.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available online learning and suitable schedule options to balance your digital marketing education with other commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners and participate in knowledge-sharing opportunities that can support your professional development.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Digital marketing continues to evolve. Our learning approach emphasizes relevant trends, new technologies, and updated marketing practices.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation with an introduction to digital marketing, important online channels, marketing strategies, key concepts, and industry practices. This course is suitable for beginners.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how search engines work and explore keyword research, website optimization, SEO-friendly content, and techniques for improving online visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, including campaign creation, keyword targeting, ad optimization, budget management, and performance tracking on platforms such as Google Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, social media advertising, and campaign performance measurement.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content creation and storytelling skills. Learn how to plan, create, and distribute useful content that connects with your target audience.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, engaging email content, audience segmentation, campaign optimization, and email performance analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to interpret digital marketing data, track campaign performance, understand audience behavior, and use insights to improve marketing strategies.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer acquisition, conversion improvement, and other important e-commerce marketing techniques.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-focused marketing strategies, mobile-friendly content, app promotion concepts, responsive design, and ways to reach mobile audiences.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, emerging digital trends, campaign optimization, and strategies for improving your understanding of the digital marketing industry.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "We believe in learning by doing. Practical projects, real-world simulations, and case studies help learners apply theoretical knowledge to different marketing situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our curriculum focuses on relevant digital marketing trends, technologies, and practices to help learners understand the changing requirements of the industry.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from instructors with practical knowledge and experience. Their guidance helps learners understand marketing concepts and explore their real-world applications.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Learning needs can vary from person to person. Our approach considers different experience levels and learning goals, from beginners to professionals seeking specialization.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Assessments, quizzes, and feedback activities can help learners understand their progress, identify areas for improvement, and strengthen their skills.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, group activities, workshops, and collaborative learning opportunities to develop a better understanding of digital marketing.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Available career support may include resume guidance, interview preparation, and professional development activities to help learners prepare for career opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options to organize your studies around your personal and professional commitments.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with other learners and explore networking opportunities through available learning communities and knowledge-sharing activities.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Our learning approach emphasizes adaptability and innovation so that learners can understand emerging technologies and changing digital marketing practices.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="mt-1 text-2xl font-extrabold text-[#d99a36]">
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

const InfoCard = ({ title, description }) => (
  <div className="border-l-[4px] border-[#d99a36] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">{title}</h3>
    <p className="text-[14px] leading-[1.9] text-gray-600">{description}</p>
  </div>
);

const BestDigitalMarketingCoursesManipur = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-[#102e48] px-5 py-14 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#e2a441]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses in Manipur
          </h1>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d99a36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-extrabold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a36]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with{" "}
              <strong>Eduratnam</strong>, your destination for the{" "}
              <strong>best digital marketing courses in Manipur</strong>. We
              understand the changing nature of the digital world and aim to
              equip learners with relevant skills and knowledge to explore
              opportunities in this evolving industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner, entrepreneur, student, or working
              professional, our digital marketing learning programs are
              designed to help you understand online marketing concepts and
              develop practical skills for your goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99a36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing courses"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl sm:h-[390px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Digital Marketing Education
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

          <p className="mx-auto mb-12 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in supporting learners who want to
            develop their knowledge in digital marketing. Our programs focus
            on relevant marketing concepts, practical learning, and
            professional development to help students and businesses
            understand the opportunities offered by the digital world.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard
              title="Expert Guidance"
              description="Learn from instructors with practical knowledge who can explain digital marketing concepts, strategies, and industry practices."
            />
            <InfoCard
              title="Hands-On Learning"
              description="Develop practical understanding through assignments, projects, case studies, and activities based on real-world situations."
            />
            <InfoCard
              title="Industry-Relevant Training"
              description="Explore important digital marketing disciplines, including SEO, SEM, social media, content marketing, and analytics."
            />
            <InfoCard
              title="Skills for Different Goals"
              description="Explore learning opportunities suitable for beginners, entrepreneurs, students, and professionals looking to improve their skills."
            />
            <InfoCard
              title="Career Guidance"
              description="Get access to available career guidance, resume support, interview preparation, and professional development activities."
            />
            <InfoCard
              title="Learning and Growth"
              description="Build your knowledge through structured learning and practical activities that encourage continuous improvement."
            />
          </div>

          <div className="mt-12 bg-[#173957] p-8 text-center text-white md:p-10">
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Learn Today. Prepare for Tomorrow.
            </h3>
            <p className="mx-auto max-w-3xl text-sm leading-[1.9] text-gray-200">
              Develop your digital marketing knowledge with a learning
              approach that combines essential concepts, practical
              activities, and professional guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Why Choose Eduratnam for Digital Marketing Courses in Manipur?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program can help you build a strong
            foundation in digital marketing. Eduratnam focuses on practical
            knowledge, relevant course topics, expert guidance, and
            learning support to help you move towards your professional
            goals.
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
        </div>
      </section>

      {/* Courses */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Manipur"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing subjects at Eduratnam.
            Each course area focuses on important concepts and practical
            skills that can help learners understand different aspects of
            online marketing.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {courses.map((course, index) => (
              <div
                key={index}
                className="flex gap-5 border-b border-gray-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <span className="text-2xl font-extrabold text-[#d99a36]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-[#173957]">
                    {course.title}
                  </h3>
                  <p className="text-[14px] leading-[1.9] text-gray-600">
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-xl font-bold">
              Develop Skills Across Digital Marketing
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-200">
              From SEO and paid advertising to social media, content
              marketing, and analytics, explore the areas that contribute
              to successful digital marketing campaigns. Choose learning
              topics that align with your interests and career goals.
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

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that effective digital marketing
            education goes beyond traditional learning. Our approach
            emphasizes practical activities, relevant knowledge, learner
            engagement, and career-oriented development to help students
            understand the changing digital landscape.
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

          <div className="mt-10 border-l-4 border-[#d99a36] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Build Your Future in Digital Marketing
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach is designed to help learners develop relevant
              skills, improve their confidence, and understand the
              opportunities available in digital marketing. Continue
              learning, practicing, and adapting as the digital industry
              evolves.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e2a441]">
            Start Your Journey
          </p>
          <h2 className="mb-5 text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
            Take the Next Step Towards Digital Marketing Excellence
          </h2>
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#d99a36]" />
          <p className="mb-8 text-[15px] leading-[1.95] text-gray-200">
            Join Eduratnam and explore digital marketing through structured
            learning, practical projects, and professional guidance.
            Strengthen your skills and prepare to explore new opportunities
            in the digital world. Your learning journey starts here!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a36] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestDigitalMarketingCoursesManipur;
