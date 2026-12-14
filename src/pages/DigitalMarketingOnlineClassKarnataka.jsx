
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

const DigitalMarketingOnlineClassKarnataka = () => {
  const features = [
    {
      title: "Local Expertise, Global Perspective",
      text: "Learn digital marketing concepts with an understanding of Karnataka's local market and a broader global perspective. Develop skills that can be applied across different industries and business environments.",
    },
    {
      title: "Practical Insights for Real-World Impact",
      text: "Go beyond theoretical learning through practical projects, case studies, and exercises that help you understand how digital marketing strategies work in real business situations.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Explore important digital marketing concepts, tools, and techniques through a curriculum designed around current industry practices and evolving digital trends.",
    },
    {
      title: "Customized Learning Paths",
      text: "Whether you are a beginner or an experienced professional, learning activities can help you build knowledge according to your existing skills, interests, and career goals.",
    },
    {
      title: "Cutting-Edge Technology Integration",
      text: "Understand how digital tools and technologies support modern marketing activities through interactive online sessions and practical learning exercises.",
    },
    {
      title: "Personalized Mentorship",
      text: "Get guidance, feedback, and learning support from instructors to help you understand concepts, improve your skills, and work through digital marketing challenges.",
    },
    {
      title: "Networking Opportunities",
      text: "Interact with fellow learners and instructors, exchange ideas, collaborate on learning activities, and develop professional connections.",
    },
  ];

  const approach = [
    {
      title: "Hands-On Learning Experience",
      text: "We focus on practical learning so that theoretical concepts can be translated into useful skills. Work with real-world projects, case studies, and practical exercises in an interactive learning environment.",
    },
    {
      title: "Customized Learning Paths",
      text: "Every learner has different goals. Our learning approach supports beginners who want to understand the fundamentals as well as professionals looking to strengthen their existing digital marketing knowledge.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Explore important digital marketing topics and current practices. Course content is designed to help learners understand the changing digital landscape and its business applications.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Learn from instructors with practical knowledge of digital marketing. Their guidance and industry perspectives help you understand marketing concepts and their real-world applications.",
    },
    {
      title: "Technology-Driven Innovation",
      text: "Use relevant digital tools and technologies during your learning journey. Interactive online sessions and practical activities help create an engaging learning experience.",
    },
    {
      title: "Continuous Assessment and Feedback",
      text: "Track your learning progress through assessments and constructive feedback. Identify areas for improvement and strengthen your understanding of important concepts.",
    },
    {
      title: "Community Engagement",
      text: "Connect with other learners, share ideas, and participate in collaborative learning activities that support knowledge development and professional growth.",
    },
    {
      title: "Placement Assistance",
      text: "Get career guidance and placement assistance to help you explore relevant job opportunities and prepare for professional roles in digital marketing, subject to available opportunities.",
    },
  ];

  const benefits = [
    {
      title: "Course Completion Certificate",
      text: "Receive a course completion certificate from Eduratnam after successfully completing the applicable course requirements. It can help you demonstrate your learning and acquired knowledge.",
    },
    {
      title: "Course Content Access",
      text: "Revisit available course materials and important concepts according to the access period and terms applicable to your enrolled program.",
    },
    {
      title: "Alumni and Learner Community",
      text: "Stay connected with fellow learners and build relationships through available community and networking opportunities.",
    },
    {
      title: "Continuous Learning Resources",
      text: "Explore additional learning materials and available webinars or workshops to strengthen your understanding of digital marketing concepts and industry developments.",
    },
    {
      title: "Job Placement Assistance",
      text: "Get support in exploring job portals, relevant career opportunities, and available industry connections as you prepare to enter the digital marketing field.",
    },
    {
      title: "Career Guidance and Mentorship",
      text: "Receive guidance on career planning, skill development, and professional growth from instructors and available mentors.",
    },
    {
      title: "Advanced Learning Opportunities",
      text: "Explore advanced courses and specialized learning programs to develop deeper knowledge in selected areas of digital marketing. Discounts may be available under applicable offers.",
    },
    {
      title: "Industry Events",
      text: "Discover relevant industry events, seminars, and conferences that can help you learn about emerging trends and connect with professionals.",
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
            Digital Marketing Online Class In Karnataka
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

            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              About Us
            </h3>
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              digital marketing online class in Karnataka, helping students,
              professionals, and entrepreneurs understand the full potential
              of the digital landscape.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Through expert guidance, interactive learning, practical
              activities, and flexible learning options, we aim to make digital
              marketing education accessible and useful for learners with
              different goals.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -right-3 -top-3 h-full w-full border-[3px] border-[#d69a32]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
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

      {/* Learning Features */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Learn With Eduratnam"
            title="What Sets Apart Our Digital Marketing Online Class in Karnataka?"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Embark on a transformative learning journey with Eduratnam's
            digital marketing online class in Karnataka, where practical
            education meets innovation. Discover the learning features that
            help you develop relevant knowledge and prepare for opportunities
            in the digital marketing industry.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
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
              A Transformative Learning Experience
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our online classes combine expert guidance, practical learning,
              and opportunities to interact with a learning community. Join
              Eduratnam and build the knowledge and confidence needed to
              explore the dynamic world of digital marketing.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Learning Methodology"
            title="Our Approach: Nurturing Digital Mastery at Eduratnam"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we believe in providing a holistic learning
            experience that goes beyond conventional education. Our approach
            to delivering a digital marketing online class in Karnataka focuses
            on practical knowledge, continuous improvement, and developing
            skills for the evolving digital landscape.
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

          <div className="mt-10 bg-[#f6f8fb] p-7 md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn, Apply, and Grow with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our learning approach connects theoretical understanding with
              practical activities. With expert-led instruction, feedback, and
              community engagement, you can build a strong foundation and
              continue developing your digital marketing skills.
            </p>
          </div>
        </div>
      </section>

      {/* After Course Benefits */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Your Growth Beyond the Classroom"
            title="Unlocking After-Course Benefits"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Completing an online class in Karnataka is an important step in
            your learning journey. At Eduratnam, we aim to support your
            continued development through available learning resources,
            career guidance, and opportunities to strengthen your digital
            marketing knowledge.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {benefits.map((item, index) => (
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
              Your Learning Journey Continues
            </h3>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              Continue exploring new ideas, strengthening your practical
              abilities, and developing your professional profile. Eduratnam
              aims to provide learning support that helps you move forward in
              the digital marketing field.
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
            Start Your Digital Journey
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Join Eduratnam – Where Knowledge Meets Innovation!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Whether you want to become a digital marketing professional,
            strengthen your business knowledge, or explore an entrepreneurial
            journey, Eduratnam can help you take the next step. Explore our
            digital marketing online class in Karnataka and begin building
            skills for the digital world.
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

export default DigitalMarketingOnlineClassKarnataka;
