
import React from "react";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mb-10">
    <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
      {title}
    </h2>
    <div className="mt-5 h-[3px] w-16 bg-[#d69a32]" />
  </div>
);

const ContentItem = ({ number, title, children }) => (
  <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
    <span className="pt-1 text-2xl font-bold text-[#d69a32]">
      {number}
    </span>
    <div>
      <h3 className="mb-2 text-lg font-bold text-[#173957]">{title}</h3>
      <p className="text-[15px] leading-[1.95] text-gray-600">{children}</p>
    </div>
  </div>
);

const BestDigitalMarketingCoursesKarnataka = () => {
  const reasons = [
    {
      title: "Comprehensive Curriculum",
      text: "Explore a structured curriculum covering the major areas of digital marketing, from foundational concepts to advanced strategies. Develop a broader understanding of online marketing channels and their business applications.",
    },
    {
      title: "Industry-Relevant Skills",
      text: "Build practical knowledge in SEO, SEM, social media marketing, content marketing, analytics, and other important digital marketing disciplines through relevant learning activities.",
    },
    {
      title: "Expert Faculty",
      text: "Learn from instructors with digital marketing knowledge and practical experience. Benefit from their guidance, industry insights, and explanations of real-world marketing concepts.",
    },
    {
      title: "Customized Learning Paths",
      text: "Whether you are a beginner or an experienced professional, explore learning options that align with your existing knowledge, interests, and career goals.",
    },
    {
      title: "Practical Learning Approach",
      text: "Apply your knowledge through hands-on projects, case studies, assignments, and practical exercises. Build confidence by understanding how marketing strategies work in real business situations.",
    },
    {
      title: "Career Guidance and Support",
      text: "Prepare for professional opportunities with available career guidance, resume-building support, interview preparation, and networking opportunities.",
    },
    {
      title: "Learning Facilities and Resources",
      text: "Access the learning environment and resources available with your selected program. Explore practical activities and relevant tools that support your digital marketing education.",
    },
    {
      title: "Flexible Learning Options",
      text: "Choose from available online and other learning options according to your schedule and program requirements. Balance your education with personal and professional commitments.",
    },
    {
      title: "Learner Community",
      text: "Connect with fellow learners and instructors, exchange ideas, and participate in collaborative learning activities that support professional development.",
    },
    {
      title: "Continuous Learning and Updates",
      text: "Develop an adaptable mindset by exploring changing digital marketing trends, tools, and techniques. Continue strengthening your knowledge as the industry evolves.",
    },
  ];

  const courses = [
    {
      title: "Digital Marketing Fundamentals",
      text: "Build a strong foundation in digital marketing. Understand key online marketing channels, basic strategies, important terminology, and industry practices. This learning area is suitable for beginners.",
    },
    {
      title: "Search Engine Optimization (SEO) Mastery",
      text: "Understand how search engines work and explore keyword research, on-page optimization, off-page SEO, technical SEO fundamentals, and website visibility improvement techniques.",
    },
    {
      title: "Pay-Per-Click (PPC) Advertising",
      text: "Learn paid advertising fundamentals, campaign creation, keyword targeting, bidding concepts, ad performance monitoring, and budget optimization across advertising platforms.",
    },
    {
      title: "Social Media Marketing Strategies",
      text: "Explore social media platforms, content planning, audience engagement, community management, and paid social media campaigns to understand how brands connect with online audiences.",
    },
    {
      title: "Content Marketing Excellence",
      text: "Develop an understanding of content planning, storytelling, content creation, and distribution. Learn how useful and engaging content can attract and retain a target audience.",
    },
    {
      title: "Email Marketing for Success",
      text: "Explore email campaign planning, subscriber management, email content creation, audience segmentation, and campaign analytics to understand effective email communication.",
    },
    {
      title: "Analytics and Data Insights",
      text: "Understand how analytics tools help measure website traffic, audience behavior, campaign performance, and marketing results. Use data to identify areas for improvement.",
    },
    {
      title: "E-Commerce Marketing Strategies",
      text: "Learn online store marketing fundamentals, product visibility, product listings, customer engagement, conversion optimization, and strategies for promoting e-commerce businesses.",
    },
    {
      title: "Mobile Marketing Essentials",
      text: "Explore mobile-friendly marketing, responsive content, mobile audience engagement, app promotion fundamentals, and location-based marketing concepts.",
    },
    {
      title: "Advanced Digital Marketing Workshop",
      text: "Explore advanced marketing concepts, campaign optimization, emerging trends, and strategic approaches that can help experienced learners strengthen their digital marketing knowledge.",
    },
  ];

  const approach = [
    {
      title: "Practical Learning First",
      text: "We emphasize learning by doing. Hands-on projects, case studies, and practical exercises help learners connect theoretical concepts with real-world digital marketing activities.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Our learning content focuses on important digital marketing concepts, tools, technologies, and practices to help learners understand the changing online marketing environment.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Learn through guidance from instructors with practical knowledge of digital marketing. Their insights and explanations help make complex concepts easier to understand.",
    },
    {
      title: "Customized Learning Paths",
      text: "Different learners have different goals. Our approach supports beginners who want to develop foundational knowledge and professionals looking to strengthen or specialize their skills.",
    },
    {
      title: "Continuous Evaluation and Feedback",
      text: "Assessments, quizzes, assignments, and feedback activities help learners monitor their progress, identify improvement areas, and strengthen their understanding.",
    },
    {
      title: "Interactive Learning Environment",
      text: "Participate in discussions, group activities, workshops, and collaborative projects that encourage interaction and a deeper understanding of digital marketing concepts.",
    },
    {
      title: "Career-Focused Support",
      text: "Explore career preparation support such as resume guidance, interview preparation, and available networking opportunities to help you plan your professional journey.",
    },
    {
      title: "Flexible Learning Options",
      text: "Available online and part-time learning options can help learners balance their education with work, business, and personal responsibilities.",
    },
    {
      title: "Community and Networking",
      text: "Connect with fellow students, alumni, and other learners through available networking activities and community opportunities. Share ideas and learn from others.",
    },
    {
      title: "Adaptability and Innovation",
      text: "Develop the ability to adapt to changing digital platforms, marketing technologies, and industry practices through continuous learning and exposure to new concepts.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[210px] items-center justify-center bg-cover bg-center px-5 py-14 text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e0a43b]">
            EDURATNAM EDUCATION
          </p>

          <h1 className="text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Best Digital Marketing Courses In Karnataka
          </h1>

          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#d69a32]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d69a32]">
              Welcome to Eduratnam
            </p>

            <h2 className="mb-6 text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <div className="mb-6 h-[3px] w-16 bg-[#d69a32]" />

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the limitless potential of the digital landscape with
              Eduratnam, your learning destination for the best digital
              marketing courses in Karnataka. We understand the dynamic
              nature of the digital world and aim to equip learners with
              relevant skills and knowledge to understand and participate
              in this evolving industry.
            </p>

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we focus on empowering individuals and businesses
              with digital marketing knowledge. Our courses are designed to
              address different learning needs by combining important
              theoretical concepts with practical applications and
              industry-oriented activities.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d69a32]" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best Digital Marketing Courses at Eduratnam"
              className="relative z-10 h-[330px] w-full object-cover shadow-xl md:h-[390px]"
            />

            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold uppercase tracking-[2px]">
                Learn. Practice. Grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choosing the right digital marketing course is an important step
            towards developing your skills. Eduratnam focuses on structured
            learning, practical knowledge, instructor guidance, and career
            preparation to support learners at different stages.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {reasons.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Begin Your Digital Marketing Learning Journey
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are an entrepreneur looking to improve your online
              presence or a professional planning to develop new skills,
              Eduratnam offers learning opportunities to help you explore
              digital marketing and work towards your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Best Courses */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Our Best Digital Marketing Courses in Karnataka"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam offers learning areas covering important digital
            marketing disciplines. Explore the topics below to understand
            the knowledge and practical skills you can develop through
            digital marketing education.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {courses.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Find the Right Learning Path
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              From digital marketing fundamentals to specialized areas such
              as SEO, PPC, social media, content marketing, and analytics,
              explore learning topics that match your interests and
              professional development goals.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, effective digital marketing education goes beyond
            traditional classroom learning. Our approach emphasizes
            practical activities, relevant knowledge, instructor guidance,
            and continuous development to help learners understand the
            changing digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
              >
                {item.text}
              </ContentItem>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-[#d69a32] bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Education That Moves with the Digital World
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach aims to help learners develop practical
              understanding, confidence, and adaptability. Join Eduratnam
              to explore digital marketing concepts and build knowledge
              for the opportunities of the digital future.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 text-center">
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e0a43b]">
            Your Future Starts Here
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Build Your Future with Eduratnam!
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Elevate your skills, expand your knowledge, and explore the
            opportunities of digital marketing. Whether you are starting
            your journey or looking to strengthen your existing expertise,
            Eduratnam can support your learning goals. Take the first step
            towards a rewarding digital marketing journey today.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-[#d69a32] bg-[#d69a32] px-9 py-4 text-sm font-bold uppercase tracking-[1.5px] text-[#102e48] transition-all duration-300 hover:bg-transparent hover:text-white"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
};

export default BestDigitalMarketingCoursesKarnataka;
