
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Learn the complete spectrum of digital marketing, from fundamental concepts to advanced strategies, with a structured curriculum designed to build strong practical knowledge.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical skills through hands-on assignments, projects, case studies, and exercises based on real-world digital marketing scenarios.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced digital marketing professionals who share practical insights, industry knowledge, and useful techniques.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Choose a learning path according to your current knowledge, interests, and career goals, whether you are a beginner or an experienced professional.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Apply theoretical concepts through practical projects, campaign exercises, case studies, and guided learning activities.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-oriented guidance through resume preparation, interview practice, and professional development support.",
  },
  {
    title: "Learning Environment",
    description:
      "Experience a learning environment that encourages creativity, collaboration, discussion, and innovation through available learning facilities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online learning and available part-time schedules to make digital marketing education easier to manage alongside your other commitments.",
  },
  {
    title: "Alumni and Learning Community",
    description:
      "Connect with fellow learners and professionals to exchange ideas, share experiences, and explore networking opportunities.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Stay familiar with changing digital marketing trends, tools, platforms, and strategies through updated learning content.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing. Understand important marketing channels, online strategies, audience targeting, and industry best practices.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Learn keyword research, on-page SEO, off-page SEO, technical SEO, website optimization, and content strategies to improve search engine visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Understand paid advertising, campaign creation, keyword targeting, ad optimization, budget management, and performance tracking using platforms such as Google Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, content planning, audience engagement, campaign management, and performance analysis.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Learn content planning, storytelling, content creation, blogging, and distribution techniques to connect with your target audience.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand email campaign planning, audience segmentation, engaging email content, automation concepts, and campaign analytics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to evaluate website and campaign performance, understand important metrics, interpret reports, and make data-informed marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product visibility, conversion optimization, customer engagement, and e-commerce marketing techniques.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-friendly marketing, app promotion concepts, location-based strategies, and responsive digital experiences.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing strategies, campaign optimization, emerging trends, and practical approaches for improving digital marketing performance.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "Our learning approach emphasizes practical application through projects, real-world examples, simulations, and case studies that help learners apply digital marketing concepts.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Course topics are designed around important digital marketing channels, commonly used tools, changing technologies, and current marketing practices.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through guidance from experienced professionals who bring practical knowledge and industry perspectives into the learning process.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Learning options are designed to support different experience levels and career interests, from beginners to professionals looking to develop specialized skills.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Assessments, quizzes, exercises, and feedback sessions help learners understand their progress and identify areas for improvement.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, collaborative activities, workshops, and group exercises that encourage active learning and knowledge sharing.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Get guidance for professional development, including resume preparation, interview practice, and career planning.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Available online and part-time learning options can help learners balance their education with work and personal responsibilities.",
  },
  {
    title: "Community and Networking",
    description:
      "Interact with fellow learners and professionals, exchange ideas, and explore opportunities to build useful professional connections.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Develop an understanding of emerging platforms, technologies, and marketing methods to stay adaptable in the changing digital landscape.",
  },
];

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-8">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-amber-500" />
  </div>
);

const ContentItem = ({ number, title, description }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-amber-500">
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

const BestDigitalMarketingCoursesKerala = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Best Digital Marketing Courses in Kerala
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-amber-500" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your learning destination for the best digital
              marketing courses in Kerala. We aim to equip students,
              professionals, and entrepreneurs with the skills and knowledge
              needed to understand and work confidently in the evolving digital
              marketing industry.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are starting your journey or looking to improve your
              existing marketing skills, our learning programs cover important
              digital marketing concepts and practical applications.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-amber-500" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing courses"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Us"
            title="Building Your Digital Marketing Future"
          />

          <p className="mb-6 text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in helping individuals and businesses
            develop their understanding of digital marketing. Our mission is
            to make relevant digital marketing knowledge accessible through
            structured learning programs that address different skill levels
            and professional interests.
          </p>

          <p className="mb-10 text-[15px] leading-[1.95] text-gray-600">
            Our courses cover key areas such as search engine optimization,
            search engine marketing, social media marketing, content marketing,
            email marketing, and analytics. Learners can strengthen their
            knowledge through practical exercises, projects, case studies, and
            guidance from experienced professionals.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Practical Learning
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We believe in learning by doing. Our approach combines
                theoretical understanding with practical projects, real-world
                examples, case studies, and guided activities.
              </p>
            </div>

            <div className="border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Career Development
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We aim to support learners beyond course topics with career
                guidance, resume preparation, interview practice, and
                professional development resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Eduratnam?"
            title="Why Learn Digital Marketing With Eduratnam?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right learning program is an important step toward
            developing your digital marketing skills. Eduratnam focuses on
            structured learning, practical exposure, flexible options, and
            career-oriented guidance.
          </p>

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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Start Your Digital Marketing Journey
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose Eduratnam for a learning experience focused on practical
              knowledge, skill development, and career preparation. Build your
              understanding of digital marketing and prepare to explore new
              opportunities in the online business world.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Courses"
            title="Our Best Digital Marketing Courses in Kerala"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore different areas of digital marketing through our
            structured course topics. From foundational concepts to advanced
            strategies, these learning areas help you develop a broad
            understanding of digital marketing.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          <div className="mt-10 bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Find the Right Digital Marketing Learning Path
            </h3>
            <p className="text-[15px] leading-[1.95] text-white/80">
              Whether you are a beginner exploring digital marketing or a
              professional looking to improve specific skills, these course
              areas provide opportunities to learn important concepts and
              practical techniques. Course availability and structure may vary
              by program.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that effective digital marketing
            education goes beyond traditional classroom learning. Our approach
            combines practical activities, expert guidance, regular evaluation,
            and adaptable learning methods to help students develop relevant
            skills.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn Today, Prepare for Tomorrow
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Digital marketing continues to evolve with new technologies,
              platforms, and customer behaviors. Our learning approach
              encourages curiosity, practical experimentation, and continuous
              skill development so learners can adapt to the changing digital
              environment.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-amber-400">
            Your Digital Future Starts Here
          </p>

          <h2 className="mb-5 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Take the Next Step Towards Digital Marketing Excellence
          </h2>

          <div className="mx-auto mb-6 h-[3px] w-16 bg-amber-500" />

          <p className="mb-9 text-[15px] leading-[1.95] text-white/75">
            Build your digital marketing knowledge with Eduratnam. Explore
            course options, develop practical skills, and take a confident
            step toward your learning and career goals. Start your journey
            today!
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-amber-500 px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition duration-300 hover:bg-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestDigitalMarketingCoursesKerala;
