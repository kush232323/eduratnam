
import React from "react";

const courseHighlights = [
  {
    title: "Search Engine Optimization (SEO)",
    text: "Learn how search engines work, understand keyword research, on-page and off-page SEO, and explore techniques that help improve website visibility and organic traffic."
  },
  {
    title: "Social Media Marketing",
    text: "Understand how to use social media platforms to create engaging content, connect with audiences, build brand awareness, and plan effective marketing campaigns."
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Explore paid advertising concepts, campaign planning, audience targeting, budget management, and performance measurement to understand how PPC campaigns work."
  },
  {
    title: "Content Marketing",
    text: "Learn how to plan and create useful content strategies that connect with target audiences, communicate brand messages, and support online marketing goals."
  },
  {
    title: "Analytics and Reporting",
    text: "Understand website and campaign performance through analytics, important metrics, reporting methods, and data-driven marketing decisions."
  }
];

const whyChoose = [
  {
    title: "Industry Expertise",
    text: "Learn from experienced instructors and explore practical insights, industry practices, and digital marketing strategies through structured lessons."
  },
  {
    title: "Practical Learning Environment",
    text: "Develop your understanding through practical exercises, assignments, case studies, and projects that connect theoretical knowledge with real marketing activities."
  },
  {
    title: "Tailored Curriculum",
    text: "Explore a comprehensive curriculum covering SEO, SEM, social media marketing, content marketing, analytics, and other important areas of digital marketing."
  },
  {
    title: "Learning Facilities and Resources",
    text: "Build familiarity with relevant digital marketing tools, platforms, and learning resources that support practical skill development."
  },
  {
    title: "Career and Placement Assistance",
    text: "Get career guidance, resume-building support, interview preparation, and information about relevant opportunities, subject to availability and eligibility."
  },
  {
    title: "Flexible Learning Options",
    text: "Explore available online classes and weekend learning options according to your schedule and the course formats offered."
  },
  {
    title: "Comprehensive Skill Development",
    text: "Develop a broad understanding of SEO, social media, PPC advertising, content marketing, and analytics to prepare for different digital marketing responsibilities."
  },
  {
    title: "Networking Opportunities",
    text: "Connect with fellow learners and digital marketing enthusiasts through available learning activities, discussions, workshops, and networking opportunities."
  },
  {
    title: "Learning and Career Growth",
    text: "Build your knowledge and practical experience to support your professional development in the changing digital marketing industry."
  }
];

const approach = [
  {
    title: "Holistic Learning Experience",
    text: "Our learning approach combines theoretical concepts with practical exercises, helping learners understand the different aspects of digital marketing through structured lessons and activities."
  },
  {
    title: "Practical Application",
    text: "Work through practical exercises, case studies, and projects to understand how digital marketing strategies can be applied in real-world situations."
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore topics and learning materials that cover important digital marketing trends, tools, and techniques across different marketing channels."
  },
  {
    title: "Expert-Led Instruction",
    text: "Learn through instructor guidance, practical explanations, and examples that help connect digital marketing theory with its professional applications."
  },
  {
    title: "Personalized Guidance",
    text: "Receive learning support and guidance to address questions, understand challenging concepts, and progress through your course with confidence."
  },
  {
    title: "Project-Based Learning",
    text: "Understand campaign planning, content development, and performance analysis through projects and practical assignments that can help demonstrate your learning."
  },
  {
    title: "Interactive Learning",
    text: "Participate in discussions, learning activities, and collaborative exercises that encourage knowledge sharing and a better understanding of digital marketing."
  },
  {
    title: "Career Development Support",
    text: "Prepare for professional opportunities with guidance on resume building, interview preparation, career planning, and relevant job opportunities where available."
  }
];

const afterCourse = [
  {
    title: "Course Completion Certificate",
    text: "Receive a course completion certificate after successfully meeting the applicable course requirements. Use it to showcase your learning and the digital marketing topics you have studied."
  },
  {
    title: "Learning Resources",
    text: "Use the learning resources made available under your course access terms to revise important concepts and strengthen your understanding of digital marketing."
  },
  {
    title: "Alumni Connections",
    text: "Stay connected with fellow learners and build professional relationships through available community and networking activities."
  },
  {
    title: "Continued Learning Opportunities",
    text: "Continue developing your knowledge by exploring additional learning materials, workshops, advanced topics, and relevant industry developments where available."
  },
  {
    title: "Career Counselling",
    text: "Get guidance on digital marketing career paths, specialization options, professional skills, and steps that can support your career development."
  },
  {
    title: "Job and Internship Guidance",
    text: "Receive guidance related to resume preparation, interview skills, and relevant job or internship opportunities, depending on availability and eligibility."
  },
  {
    title: "Entrepreneurial Guidance",
    text: "Explore how digital marketing knowledge can support your business ideas, online presence, content strategy, and digital growth plans."
  },
  {
    title: "Networking Activities",
    text: "Participate in available networking sessions and learning events to exchange ideas and stay connected with other digital marketing learners."
  },
  {
    title: "Course Material Access",
    text: "Revisit course materials for the duration and under the access conditions specified in your course plan. Additional or extended access may depend on the applicable terms."
  }
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d99b32]" />
  </div>
);

const ContentItem = ({ number, title, text }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b32]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {text}
      </p>
    </div>
  </div>
);

const InfoCard = ({ title, text }) => (
  <div className="border-l-[3px] border-[#d99b32] bg-white p-6 shadow-sm">
    <h3 className="mb-3 text-lg font-bold text-[#173957]">
      {title}
    </h3>
    <p className="text-[15px] leading-[1.9] text-gray-600">
      {text}
    </p>
  </div>
);

const DigitalMarketingCourseHimachalPradesh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e4ad4e]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Course in Himachal Pradesh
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

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Success!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d99b32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the doors to digital success with Eduratnam's
              comprehensive digital marketing course in Himachal Pradesh.
              We understand the changing digital landscape and aim to
              empower learners with the knowledge and practical skills
              needed to understand modern online marketing.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a student, beginner, entrepreneur, or
              working professional, our structured learning approach
              helps you explore digital marketing strategies, tools,
              and techniques while developing relevant professional skills.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-full w-full border-[3px] border-[#d99b32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 h-[340px] w-full object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-wider">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Course Features"
            title="Learn Digital Marketing with Expert Guidance"
          />

          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            Eduratnam aims to provide a practical and structured learning
            experience through expert-led instruction, relevant course
            content, hands-on activities, and flexible learning options.
            Explore the key features of our digital marketing course.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoCard
              title="Expert-Led Learning"
              text="Learn important digital marketing concepts through experienced instructors, practical explanations, and insights into current industry practices."
            />

            <InfoCard
              title="Practical Learning"
              text="Strengthen your understanding through exercises, assignments, projects, and case studies based on common digital marketing activities."
            />

            <InfoCard
              title="Customized Curriculum"
              text="Explore a broad range of topics, including SEO, SEM, social media marketing, content marketing, analytics, and more."
            />

            <InfoCard
              title="Learning Infrastructure"
              text="Access relevant learning resources, digital tools, and available facilities to support your practical learning experience."
            />

            <InfoCard
              title="Career Assistance"
              text="Get career guidance, resume-building support, interview preparation, and information about suitable opportunities where available."
            />

            <InfoCard
              title="Flexible Learning Options"
              text="Explore available online classes and weekend batches to find a learning arrangement that fits your schedule."
            />
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Digital Marketing Course Highlights"
            title="Explore Essential Digital Marketing Skills"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            Our digital marketing course introduces learners to the
            important channels and techniques used in online marketing.
            Develop an understanding of the following core subjects.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courseHighlights.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-7 text-white md:p-10">
            <h3 className="mb-4 text-2xl font-bold">
              Transform Your Passion into Digital Skills
            </h3>

            <p className="text-[15px] leading-[1.9] text-gray-200">
              Build your understanding of SEO, social media, paid
              advertising, content marketing, and analytics. Join
              Eduratnam and take the first step towards developing
              your digital marketing knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us?"
            title="Why Choose Eduratnam for Your Digital Marketing Journey?"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            Eduratnam focuses on helping learners develop relevant
            digital marketing knowledge through structured education,
            practical learning, and career-oriented guidance. Here are
            some of the important benefits of learning with us.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Digital Marketing Excellence Through Practical Learning"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we believe that digital marketing education
            should go beyond traditional classroom learning. Our approach
            combines theoretical knowledge, practical application,
            instructor guidance, and career development support to
            help learners understand the digital industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 border border-gray-200 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Marketing Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Learn through practical activities, explore important
              marketing channels, and build your confidence with
              structured guidance. Eduratnam aims to support your
              journey towards digital marketing excellence.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="After-Course Benefits"
            title="Elevate Your Digital Marketing Career with Eduratnam"
          />

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            Completing your digital marketing course is an important
            step in your learning journey. Eduratnam aims to support
            continued development through learning resources, career
            guidance, and professional development assistance.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {afterCourse.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-8 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Growth Goes Beyond the Classroom
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue learning, strengthen your practical skills,
              and explore new opportunities in the digital marketing
              industry. Your professional growth is a continuous
              journey, and Eduratnam aims to support you along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e4ad4e]">
            Enroll Today
          </p>

          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Take the First Step Towards Digital Marketing Success
          </h2>

          <p className="mb-8 text-[15px] leading-[1.9] text-gray-200">
            Explore Eduratnam's digital marketing course in Himachal
            Pradesh and develop the skills needed to understand the
            modern digital landscape. Start learning, build your
            knowledge, and work towards your professional goals.
          </p>

          <a
            href="/contact"
            className="inline-block bg-[#d99b32] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingCourseHimachalPradesh;
