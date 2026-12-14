
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Explore a broad range of digital marketing topics, from foundational concepts to advanced strategies. Our learning content covers important channels and techniques to help you develop a well-rounded understanding of the field.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Develop practical knowledge of SEO, paid advertising, social media, content marketing, analytics, and other essential digital marketing disciplines through structured learning activities.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn through instructor-led sessions, practical explanations, and industry-oriented insights that help connect digital marketing concepts with professional applications.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, explore learning topics and course options that match your current knowledge, interests, and career goals.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "Strengthen your understanding through assignments, case studies, demonstrations, and project-based activities that introduce you to real-world marketing scenarios.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-oriented guidance, resume preparation support, and interview preparation assistance where available to help you plan your professional journey.",
  },
  {
    title: "Learning Facilities",
    description:
      "Learn through available educational facilities and digital learning resources designed to support interaction, collaboration, and practical understanding.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore online learning and available schedule options that help you balance your digital marketing education with personal and professional responsibilities.",
  },
  {
    title: "Learner Community",
    description:
      "Become part of a learning environment where students can exchange ideas, share experiences, and develop connections with other digital marketing learners.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Build your knowledge of changing digital marketing practices through relevant course updates and additional learning resources made available during your learning journey.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation in digital marketing by understanding its key concepts, major online channels, marketing strategies, and essential industry practices. This course is suitable for beginners exploring the digital marketing field.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how search engines work and explore keyword research, on-page SEO, off-page SEO, technical SEO fundamentals, and content optimization techniques to improve website visibility.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, campaign creation, audience targeting, keyword selection, bidding strategies, and performance measurement across advertising platforms.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore social media platforms, content planning, audience engagement, community management, and advertising techniques to support brand awareness and business growth.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Develop content planning, writing, storytelling, and distribution skills. Understand how useful and engaging content can attract audiences and support digital marketing objectives.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Learn how to plan email campaigns, create engaging messages, organize subscriber lists, and evaluate campaign performance through relevant metrics.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Understand digital marketing analytics, website performance, audience behavior, and campaign metrics to make informed marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore online store promotion, product listing optimization, customer engagement, conversion improvement, and marketing strategies for e-commerce businesses.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Learn mobile-focused marketing concepts, responsive content, mobile audience engagement, app promotion fundamentals, and location-based marketing strategies.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced marketing concepts, integrated campaign planning, emerging digital trends, performance optimization, and strategies for improving your existing knowledge.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "We emphasize practical application through assignments, projects, case studies, and demonstrations. This helps learners understand how digital marketing concepts can be used in real business situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our course content focuses on important digital marketing concepts, tools, technologies, and evolving industry practices to support relevant and meaningful learning.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn through guided instruction, practical explanations, and professional insights that help you understand the different aspects of digital marketing.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "We recognize that learners have different experience levels and goals. Our course options support beginners as well as professionals looking to strengthen specific skills.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Learning activities, assessments, and constructive feedback help you monitor your progress, identify areas for improvement, and strengthen your understanding.",
  },
  {
    title: "Interactive Learning Environment",
    description:
      "Participate in discussions, group activities, workshops, and collaborative projects that encourage active learning and knowledge sharing.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Explore career guidance, resume preparation, interview support, and placement assistance where available to help you prepare for professional opportunities.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Available online and other learning arrangements help you organize your studies according to your schedule and commitments.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with fellow learners and participate in available community activities to exchange ideas and build useful professional relationships.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Digital marketing continues to evolve. Our learning approach encourages curiosity, adaptability, and awareness of new technologies and marketing practices.",
  },
];

const SectionHeading = ({ eyebrow, title, center = false }) => (
  <div className={`mb-10 ${center ? "text-center" : ""}`}>
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div
      className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99b35] ${
        center ? "mx-auto" : ""
      }`}
    />
  </div>
);

const ContentItem = ({ item, index }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff3df] text-sm font-bold text-[#c48722] transition-all duration-300 group-hover:bg-[#d99b35] group-hover:text-white">
      {String(index + 1).padStart(2, "0")}
    </div>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">
        {item.title}
      </h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">
        {item.description}
      </p>
    </div>
  </div>
);

const BestDigitalMarketingCoursesChhattisgarh = () => {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad4d] sm:text-sm">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Chhattisgarh
          </h1>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d99b35]" />
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99b35]">
              LEARN • PRACTICE • GROW
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[40px]">
              Welcome to Eduratnam - Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape
              with Eduratnam. We understand the dynamic nature of the
              digital world and aim to equip learners with the knowledge
              and practical skills needed to explore opportunities in
              this evolving industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our best digital marketing courses in Chhattisgarh cover
              essential areas of online marketing and are designed for
              beginners, students, entrepreneurs, and professionals
              looking to improve their existing skills.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-[5px] border-t-[5px] border-[#d99b35]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best Digital Marketing Courses at Eduratnam"
              className="relative z-10 h-[320px] w-full rounded-sm object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                EDURATNAM
              </p>
              <p className="mt-1 text-xs text-gray-200">
                Learn Today, Grow Tomorrow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="ABOUT EDURATNAM"
            title="Empowering Learners with Digital Marketing Knowledge"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in supporting individuals and
            businesses as they explore the digital marketing landscape.
            Our courses combine essential concepts with practical
            learning activities to help learners develop useful
            knowledge and professional skills.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Expert-Led Learning",
                description:
                  "Learn through instructor-led sessions, practical explanations, and insights that connect digital marketing concepts with real-world applications.",
              },
              {
                title: "Learn by Doing",
                description:
                  "Strengthen your understanding through hands-on projects, assignments, case studies, and practical demonstrations.",
              },
              {
                title: "Industry-Oriented Training",
                description:
                  "Explore digital marketing topics that reflect important industry practices and the changing requirements of online businesses.",
              },
              {
                title: "In-Demand Digital Skills",
                description:
                  "Develop knowledge across SEO, SEM, social media marketing, content marketing, analytics, and other essential disciplines.",
              },
              {
                title: "Career Development Support",
                description:
                  "Explore resume preparation, interview guidance, and career support services where available to help you plan your next steps.",
              },
              {
                title: "Learning for Every Goal",
                description:
                  "Whether you are an entrepreneur, beginner, or working professional, explore learning opportunities that support your individual goals.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99b35] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-l-4 border-[#d99b35] bg-[#173957] p-7 text-white md:p-9">
            <h3 className="mb-3 text-xl font-bold">
              Begin Your Transformative Learning Journey
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you want to improve your business's online presence,
              explore a new career path, or strengthen your professional
              skills, Eduratnam provides a learning environment focused
              on practical knowledge and continuous development.
            </p>
            <p className="mt-4 font-bold text-[#e5ad4d]">
              Join Eduratnam and Take Your First Step Towards Digital Excellence!
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="WHY CHOOSE EDURATNAM"
            title="Why Choose Eduratnam for Digital Marketing Courses in Chhattisgarh?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we focus on providing a learning experience
            that goes beyond textbooks and traditional lectures. Our
            approach brings together practical education, expert
            instruction, flexible learning, and career development support.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Elevate Your Skills and Build Your Future
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Choose a digital marketing learning journey that encourages
              practical understanding, creativity, and continuous
              improvement. Explore the opportunities available through
              Eduratnam and take meaningful steps toward your goals.
            </p>
          </div>
        </div>
      </section>

      {/* OUR COURSES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="OUR COURSE CATEGORIES"
            title="Our Best Digital Marketing Courses in Chhattisgarh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing learning topics designed
            to help you understand different aspects of online promotion,
            audience engagement, campaign management, and performance
            measurement.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Find the Right Learning Path for Your Goals
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Each course category focuses on important digital marketing
              concepts and practical skills. Whether you are starting
              from the basics or exploring advanced topics, choose the
              learning path that best matches your interests and
              professional objectives.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="OUR LEARNING APPROACH"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, effective digital marketing education goes
            beyond traditional classroom learning. Our approach focuses
            on practical activities, industry-oriented knowledge,
            interactive instruction, and career development to help
            learners understand the evolving digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 border-l-4 border-[#d99b35] bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Experience the Eduratnam Advantage
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach is designed to strengthen your
              knowledge, encourage practical application, and help you
              build confidence in digital marketing. Join Eduratnam
              and continue developing the skills needed to explore
              opportunities in this competitive field.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#e5ad4d]">
            YOUR DIGITAL FUTURE STARTS HERE
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Become a Confident Digital Marketing Learner with Eduratnam
          </h2>

          <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#d99b35]" />

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-200">
            Explore the best digital marketing courses in Chhattisgarh
            and take the next step toward developing valuable skills.
            Start your learning journey with Eduratnam, where knowledge
            meets innovation and opportunity.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-sm bg-[#d99b35] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition-all duration-300 hover:bg-white"
          >
            Contact Us Today
          </a>
        </div>
      </section>

    </main>
  );
};

export default BestDigitalMarketingCoursesChhattisgarh;
