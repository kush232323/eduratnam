
import React from "react";

const whyChoose = [
  {
    title: "Expert Faculty",
    text: "Learn from experienced digital marketing professionals who share practical insights, industry knowledge and guidance to help you understand real-world marketing strategies.",
  },
  {
    title: "Comprehensive Curriculum",
    text: "Explore important areas of digital marketing, including SEO, social media marketing, content marketing, email marketing, analytics and more.",
  },
  {
    title: "Hands-On Learning",
    text: "Strengthen your understanding through practical assignments, case studies and project-based activities that connect theory with real-world applications.",
  },
  {
    title: "Course Completion Certification",
    text: "Receive a course completion certificate after successfully completing the applicable course requirements and assessments.",
  },
  {
    title: "Career Support",
    text: "Get career guidance, resume-building assistance and interview preparation support to help you explore opportunities in digital marketing.",
  },
  {
    title: "Flexible Learning Options",
    text: "Explore available in-person, online and blended learning formats to find an option that suits your schedule and learning preferences.",
  },
  {
    title: "Practical Learning Environment",
    text: "Develop your skills through learning resources, practical tools and activities designed to introduce you to professional digital marketing workflows.",
  },
];

const aboutFeatures = [
  {
    title: "Educational Excellence",
    text: "We focus on delivering structured digital marketing education with guidance from experienced professionals and practical learning activities.",
  },
  {
    title: "Innovative Learning",
    text: "Our learning approach combines updated concepts, engaging teaching methods and practical exercises to help learners understand the digital landscape.",
  },
  {
    title: "Holistic Approach",
    text: "Explore SEO, social media, content marketing, email marketing, analytics and other important areas for a broader understanding of digital marketing.",
  },
  {
    title: "Practical Application",
    text: "Work through projects, case studies and simulations to understand how digital marketing concepts can be applied in practical situations.",
  },
  {
    title: "Career Development",
    text: "Develop professional skills with career guidance, resume preparation and interview support designed to help you prepare for the workplace.",
  },
  {
    title: "Flexible Learning",
    text: "Choose from available learning formats and study options that can accommodate different schedules, experience levels and learning preferences.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    text: "Learn by doing through practical projects, case studies and simulations. Apply your knowledge to marketing scenarios and develop skills that can be useful in professional work.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Study concepts and strategies aligned with current digital marketing practices. Learning content focuses on important trends, tools and industry developments.",
  },
  {
    title: "Personalized Learning Paths",
    text: "Explore learning areas according to your interests, experience and career goals. Available course formats help you shape a learning journey that suits your needs.",
  },
  {
    title: "Mentorship and Guidance",
    text: "Learn with guidance from experienced instructors and mentors who can share practical insights about industry trends, professional development and digital marketing.",
  },
  {
    title: "Continuous Learning Culture",
    text: "Develop the habit of continuous learning by exploring updated concepts, learning resources and relevant industry developments.",
  },
  {
    title: "Practical Tools and Resources",
    text: "Become familiar with digital marketing tools and resources used for SEO, content planning, social media management and performance analysis.",
  },
  {
    title: "Outcome-Oriented Focus",
    text: "Build knowledge and practical confidence that can support your professional development, career growth or digital business goals.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Modules for Holistic Skill Development",
    text: "Explore core digital marketing topics, from search engine optimization and content strategy to social media marketing. Build a broader understanding of the digital ecosystem through structured modules.",
  },
  {
    title: "Hands-On Projects: Bridging Theory and Practice",
    text: "Apply your knowledge through practical projects and marketing exercises. Understand campaign planning, content development, data analysis and digital strategy through hands-on learning.",
  },
  {
    title: "Industry Insights from Experienced Experts",
    text: "Gain insights from instructors with practical digital marketing experience. Understand industry practices, emerging trends and the skills commonly used in professional environments.",
  },
  {
    title: "Personalized Learning Paths",
    text: "Explore learning options that match your experience and career goals. Whether you are a beginner or an experienced professional, choose relevant topics for your development.",
  },
  {
    title: "Mentorship for Guided Success",
    text: "Receive learning and career guidance to help you understand digital marketing concepts, professional expectations and possible career directions.",
  },
  {
    title: "Continuous Learning for Future-Ready Professionals",
    text: "Keep developing your knowledge by following industry updates, exploring learning resources and staying connected with digital marketing developments.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b36] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, text }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b36]">
      {String(number).padStart(2, "0")}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
    </div>
  </div>
);

const DigitalMarketingClassesGujarat = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section className="relative flex min-h-[210px] items-center justify-center bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')] bg-cover bg-center px-5 py-14">
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ae4b]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes in Gujarat
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#d99b36]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b36]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 rounded-full bg-[#d99b36]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive digital marketing classes in Gujarat. Our courses
              are designed to equip aspiring marketers, students and working
              professionals with the knowledge and skills needed to thrive in
              the digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to begin a new career, upgrade your existing
              skills or understand online business promotion, our structured
              learning approach can help you move forward with confidence.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99b36]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing classes"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
                Your Digital Learning Journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam"
            title="Digital Marketing Classes Designed for Your Success"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we combine structured education, practical learning
            and flexible study options to help learners develop a strong
            understanding of digital marketing.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you are a marketing professional looking to upskill or a
              beginner eager to enter digital marketing, Eduratnam offers a
              learning journey focused on developing practical knowledge and
              professional confidence.
            </p>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. Established with a passion for
            education and a commitment to excellence, Eduratnam provides
            learning opportunities for individuals who want to understand and
            master the fundamentals of digital marketing.
          </p>

          <div className="mb-8 border-l-4 border-[#d99b36] bg-[#f6f8fb] p-7">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Our Vision
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our vision is to encourage personal and professional growth in
              the digital world by nurturing forward-thinking learners who
              can use digital marketing knowledge to create meaningful
              opportunities for their careers and businesses.
            </p>
          </div>

          <h3 className="mb-5 text-xl font-bold text-[#173957]">
            Why Eduratnam?
          </h3>
          <div className="grid gap-x-12 md:grid-cols-2">
            {aboutFeatures.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join the Eduratnam Community
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Eduratnam is more than a learning platform. It is a learning
              environment where students, mentors and digital marketing
              enthusiasts can exchange knowledge, explore ideas and stay
              connected with developments in the industry.
            </p>
            <h3 className="mb-3 mt-7 text-xl font-bold text-[#173957]">
              Your Digital Journey Begins Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are an experienced professional aiming to upskill
              or a newcomer eager to make your mark, begin your digital
              learning journey with Eduratnam and work towards your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Mastering digital marketing requires more than theoretical
            knowledge. At Eduratnam, our approach combines practical
            experience, strategic thinking and continuous learning to help
            learners understand the changing digital landscape.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 border-l-4 border-[#d99b36] bg-white p-7 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Confidence and Excellence
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Our focus is not just on delivering information. We aim to
              empower learners with practical understanding, relevant skills
              and the confidence to explore digital marketing opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title="Navigating Success: Our Unique Approach to Digital Marketing Mastery"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Discover a learning experience that connects essential digital
            marketing knowledge with practical application, expert guidance
            and ongoing professional development.
          </p>
          <div className="grid gap-x-12 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <ContentItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to explore your digital potential? Join Eduratnam
              and experience a learning journey that goes beyond theory.
              Develop your understanding of digital marketing with practical
              activities, structured learning and guidance.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ae4b]">
            Start Your Journey
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Digital Marketing Future with Eduratnam!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Take the next step towards developing your digital marketing
            skills. Explore our classes in Gujarat and begin your journey
            towards learning, practicing and growing in the digital world.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99b36] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClassesGujarat;
