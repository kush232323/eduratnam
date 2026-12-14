
import React from "react";

const whyChoose = [
  {
    title: "Educational Excellence",
    description:
      "Learn from experienced faculty through structured lessons, practical explanations, and guidance based on digital marketing concepts and industry practices.",
  },
  {
    title: "Innovative Learning",
    description:
      "Explore updated digital marketing concepts, tools, and teaching methods that help you understand the changing online business landscape.",
  },
  {
    title: "Holistic Curriculum",
    description:
      "Build knowledge across SEO, social media marketing, content marketing, email marketing, analytics, and other important areas of digital marketing.",
  },
  {
    title: "Practical Application",
    description:
      "Strengthen your understanding through practical exercises, case studies, campaign planning activities, and project-based learning.",
  },
  {
    title: "Career Development",
    description:
      "Get career guidance, resume-building support, and interview preparation assistance to help you prepare for digital marketing opportunities.",
  },
  {
    title: "Flexible Learning",
    description:
      "Choose suitable learning formats, including classroom sessions and online learning options, subject to course availability and schedule.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with fellow learners, exchange ideas, and develop your understanding through collaborative learning and knowledge sharing.",
  },
];

const approach = [
  {
    title: "Practical Application Over Theory",
    description:
      "We believe in learning by doing. Our learning approach includes practical exercises, real-world case studies, and project-based activities to help you apply digital marketing concepts with confidence.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Explore important digital marketing strategies, tools, and techniques through a curriculum designed around essential industry concepts and changing digital trends.",
  },
  {
    title: "Personalized Learning Paths",
    description:
      "Every learner has different goals. Our learning approach encourages you to focus on relevant topics and develop skills according to your interests, experience, and career aspirations.",
  },
  {
    title: "Mentorship and Guidance",
    description:
      "Learn with guidance from experienced instructors. Get help understanding digital marketing concepts, practical challenges, career options, and professional development.",
  },
  {
    title: "Continuous Learning Culture",
    description:
      "Digital marketing keeps evolving. Develop the habit of exploring updated information, learning new techniques, and following changes in online marketing platforms.",
  },
  {
    title: "Practical Tools and Resources",
    description:
      "Understand how commonly used digital marketing tools and analytics platforms support SEO, social media, content planning, campaign management, and performance measurement.",
  },
  {
    title: "Outcome-Oriented Focus",
    description:
      "Build knowledge and practical skills that can support your career development, professional growth, freelance journey, or digital business goals.",
  },
];

const uniqueApproach = [
  {
    title: "In-Depth Learning Modules",
    description:
      "Explore important digital marketing topics, including SEO, content strategy, social media marketing, email campaigns, and analytics. Develop a broad understanding of the digital marketing ecosystem.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Connect theoretical knowledge with practical activities. Work on campaign planning, keyword research, content creation, and performance analysis exercises.",
  },
  {
    title: "Industry Insights",
    description:
      "Understand digital marketing practices, current trends, and professional expectations through guidance and examples shared during the learning process.",
  },
  {
    title: "Personalized Learning",
    description:
      "Focus on the topics that match your interests and goals. Build your knowledge step by step, whether you are a beginner or looking to improve existing skills.",
  },
  {
    title: "Mentorship and Support",
    description:
      "Get guidance on learning progress, practical challenges, and career development so you can approach your digital marketing journey with greater confidence.",
  },
  {
    title: "Continuous Skill Development",
    description:
      "Keep developing your skills by exploring updated resources, learning new tools, and staying informed about changes in the digital marketing industry.",
  },
];

const SectionHeading = ({ eyebrow, title, centered = false }) => (
  <div className={`mb-10 ${centered ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
        centered ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d99b35]">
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

const DigitalMarketingClassesGoa = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-14 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad51]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            Digital Marketing Classes in Goa
          </h1>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d99b35]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive Digital Marketing classes in Goa. Our learning
              program is designed to help beginners and professionals develop
              the skills and knowledge needed to understand today's digital
              landscape.
            </p>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Learn essential concepts such as Search Engine Optimization
              (SEO), social media marketing, content marketing, email
              marketing, and analytics through structured lessons and practical
              learning activities.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you want to improve your marketing knowledge, explore
              professional opportunities, or grow your business online,
              Eduratnam can support your digital learning journey.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-[#d99b35]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing learning"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[390px]"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Build Your Digital Skills
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Your Learning Experience"
            title="What You Can Expect from Our Digital Marketing Classes"
            centered
          />

          <p className="mx-auto mb-8 max-w-4xl text-center text-[15px] leading-[1.95] text-gray-600">
            Eduratnam focuses on building a strong foundation in digital
            marketing through structured learning, practical exposure, and
            career-oriented guidance. Explore the important features of our
            learning experience.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Expert Faculty",
                description:
                  "Learn digital marketing concepts with guidance from experienced instructors who bring practical knowledge and industry insights into the learning process.",
              },
              {
                title: "Comprehensive Curriculum",
                description:
                  "Explore SEO, social media marketing, content marketing, email marketing, analytics, and other essential areas for a broad understanding of digital marketing.",
              },
              {
                title: "Hands-On Learning",
                description:
                  "Strengthen your understanding through practical exercises, case studies, campaign activities, and project-based learning.",
              },
              {
                title: "Certification",
                description:
                  "Learners who successfully complete the applicable course requirements can receive an Eduratnam course-completion certificate.",
              },
              {
                title: "Career Support",
                description:
                  "Get career guidance, resume-building assistance, and interview preparation support, subject to the services available with your course.",
              },
              {
                title: "Flexible Learning Options",
                description:
                  "Explore classroom, online, or blended learning formats according to your requirements and the available course schedule.",
              },
              {
                title: "Learning Infrastructure",
                description:
                  "Build your knowledge in a learning environment supported by relevant digital resources, practical tools, and learning activities.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] px-7 py-8 text-center text-white md:px-12">
            <h3 className="mb-3 text-2xl font-bold">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="mx-auto max-w-3xl text-[15px] leading-[1.9] text-gray-200">
              Take the next step toward developing your digital marketing
              skills. Start learning essential online marketing strategies
              with Eduratnam and work toward your personal and professional
              goals.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-block bg-[#d99b35] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* About Eduratnam */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Who We Are"
            title="About Eduratnam: Transforming Futures Through Digital Excellence"
          />

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering individuals
            to thrive in the digital age. Established with a passion for
            education and a commitment to learning, Eduratnam provides a
            platform for individuals who want to understand and develop skills
            in digital marketing. Our focus is on practical knowledge,
            structured education, and continuous improvement.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                At Eduratnam, our vision is to support personal and
                professional growth in the digital world. We aim to nurture
                learners who can use digital marketing knowledge to create
                meaningful opportunities for their careers, businesses, and
                communities.
              </p>
            </div>

            <div className="border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.95] text-gray-600">
                We are committed to providing a learning experience that
                combines essential digital marketing concepts with practical
                activities and learner guidance. Our goal is to help students
                develop relevant knowledge and approach digital challenges
                with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Eduratnam for Digital Marketing Classes in Goa?"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning platform is an important step toward
            developing digital marketing skills. Eduratnam focuses on
            structured education, practical understanding, and career
            development guidance to help learners move forward.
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

          <div className="mt-8 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Journey Begins Here
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are a beginner exploring digital marketing or a
              professional looking to improve your existing skills, Eduratnam
              provides a learning environment to help you understand the
              digital ecosystem and work toward your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Our Approach: Nurturing Digital Mastery Through Practical Wisdom"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital marketing goes
            beyond theory. It requires practical understanding, strategic
            thinking, and the ability to adapt to changes in the online
            environment. Our approach focuses on developing useful knowledge
            and skills through a structured learning experience.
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

          <div className="mt-8 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Confidence
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach is designed to help you understand
              important digital marketing concepts, practice relevant
              techniques, and develop the confidence to apply your knowledge
              in different professional situations.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Your Path to Digital Growth"
            title="Navigating Success: Our Unique Approach to Digital Marketing Mastery"
          />

          <p className="mb-8 text-[15px] leading-[1.95] text-gray-600">
            Digital marketing requires a combination of creativity, analytical
            thinking, communication, and technical understanding. At Eduratnam,
            we focus on helping learners explore these important areas through
            relevant topics, practical exercises, and continuous skill
            development.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-xl font-bold text-[#d99b35]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Are you ready to develop your skills and explore the
              ever-evolving world of digital marketing? Join Eduratnam and
              experience a learning journey focused on knowledge, practical
              understanding, and professional growth. Take your first step
              toward building a stronger digital future.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-[850px]">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad51]">
            Start Your Journey Today
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Take the Next Step with Digital Marketing Classes in Goa
          </h2>
          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />
          <p className="text-[15px] leading-[1.95] text-gray-200">
            Develop your digital marketing knowledge, explore practical
            learning opportunities, and work toward your career goals with
            Eduratnam. Start your learning journey and discover what digital
            marketing can help you achieve.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClassesGoa;
