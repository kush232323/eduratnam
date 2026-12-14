
import React from "react";

const whyChoose = [
  {
    title: "Comprehensive Curriculum",
    description:
      "Our digital marketing courses in Andhra Pradesh feature a comprehensive curriculum covering the entire spectrum of digital marketing. From fundamentals to advanced strategies, develop a broad understanding of the field.",
  },
  {
    title: "Industry-Relevant Skills",
    description:
      "Build practical knowledge in sought-after digital marketing skills. Our courses emphasize hands-on training and real-world applications to help prepare you for the challenges of the digital landscape.",
  },
  {
    title: "Expert Faculty",
    description:
      "Learn from experienced faculty members and industry professionals who bring practical knowledge, insights, and guidance into the learning environment.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Whether you are a beginner or an experienced professional, explore learning paths suited to your skill level, interests, and career aspirations.",
  },
  {
    title: "Practical Learning Approach",
    description:
      "We believe in learning by doing. Apply your knowledge through hands-on projects, case studies, and simulations that help develop confidence in real-world digital marketing scenarios.",
  },
  {
    title: "Career Guidance and Support",
    description:
      "Get career-focused guidance through resume-building support, mock interview preparation, and networking opportunities to help you prepare for your professional journey.",
  },
  {
    title: "State-of-the-Art Facilities",
    description:
      "Learn in an environment designed to encourage creativity, collaboration, and innovation, with learning facilities intended to support your digital marketing education.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Choose from available learning options, including online courses and part-time schedules, to balance your digital marketing education with personal and professional commitments.",
  },
  {
    title: "Learning Community",
    description:
      "Connect with learners and alumni who have pursued digital marketing education at Eduratnam. Share experiences, exchange ideas, and grow through a collaborative learning community.",
  },
  {
    title: "Continuous Learning and Updates",
    description:
      "Digital marketing continues to evolve. Our learning approach focuses on current trends, tools, and industry updates to help learners keep their knowledge relevant.",
  },
];

const courses = [
  {
    title: "Digital Marketing Fundamentals",
    description:
      "Build a strong foundation with an introduction to digital marketing. Understand key channels, essential strategies, industry terminology, and best practices for online promotion.",
  },
  {
    title: "Search Engine Optimization (SEO) Mastery",
    description:
      "Understand how to improve website visibility on search engines. Explore keyword research, website optimization, SEO-friendly content, and on-page and off-page SEO techniques.",
  },
  {
    title: "Pay-Per-Click (PPC) Advertising",
    description:
      "Learn the fundamentals of paid advertising, including campaign creation, ad optimization, budget management, and performance improvement on platforms such as Google Ads and Bing Ads.",
  },
  {
    title: "Social Media Marketing Strategies",
    description:
      "Explore major social media platforms, develop engaging content, understand audience behavior, and learn how to plan and evaluate social media marketing campaigns.",
  },
  {
    title: "Content Marketing Excellence",
    description:
      "Learn content planning, storytelling, creation, and distribution strategies. Develop the ability to create useful and engaging content for your target audience.",
  },
  {
    title: "Email Marketing for Success",
    description:
      "Understand how to create engaging email campaigns, communicate with targeted audiences, evaluate campaign analytics, and build subscriber relationships.",
  },
  {
    title: "Analytics and Data Insights",
    description:
      "Learn how to use marketing data to track campaign performance, understand important metrics, evaluate results, and make informed marketing decisions.",
  },
  {
    title: "E-Commerce Marketing Strategies",
    description:
      "Explore digital marketing strategies for online businesses, including product listings, e-commerce promotion, customer engagement, and conversion optimization.",
  },
  {
    title: "Mobile Marketing Essentials",
    description:
      "Understand mobile-focused marketing strategies, including mobile-friendly content, app promotion, location-based marketing, and responsive design concepts.",
  },
  {
    title: "Advanced Digital Marketing Workshop",
    description:
      "Explore advanced digital marketing concepts, emerging trends, and specialized strategies designed to help experienced learners deepen their understanding of the digital marketing industry.",
  },
];

const approach = [
  {
    title: "Practical Learning First",
    description:
      "We believe in learning by doing. Our courses prioritize practical application through hands-on projects, real-world simulations, and case studies that help learners implement digital marketing strategies.",
  },
  {
    title: "Industry-Relevant Curriculum",
    description:
      "Our curriculum is designed around current digital marketing trends, technologies, and best practices. Learning content focuses on knowledge that is relevant to the changing digital landscape.",
  },
  {
    title: "Expert-Led Instruction",
    description:
      "Learn from experienced professionals who bring practical knowledge and real-world perspectives into the classroom. Gain insights into the challenges and opportunities of digital marketing.",
  },
  {
    title: "Customized Learning Paths",
    description:
      "Every learner has different goals. Our learning approach supports beginners seeking foundational knowledge as well as professionals looking to improve or specialize their skills.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    description:
      "Regular assessments, quizzes, and feedback activities help learners understand their progress, identify areas for improvement, and strengthen their digital marketing knowledge.",
  },
  {
    title: "Interactive Classroom Environment",
    description:
      "Participate in discussions, group projects, workshops, and collaborative learning activities that encourage interaction and improve understanding of digital marketing concepts.",
  },
  {
    title: "Career-Focused Support",
    description:
      "Develop career readiness through resume-building guidance, mock interview preparation, and networking opportunities designed to support your professional goals.",
  },
  {
    title: "Flexible Learning Options",
    description:
      "Explore available online and part-time learning options that can help you integrate digital marketing education into your existing schedule and commitments.",
  },
  {
    title: "Community and Networking",
    description:
      "Connect with fellow students, alumni, and industry professionals through available networking activities and learning communities. Build relationships that can support continued growth.",
  },
  {
    title: "Adaptability and Innovation",
    description:
      "Our approach emphasizes adaptability and innovation so learners can understand emerging trends and prepare for the changing requirements of the digital marketing industry.",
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

export default function BestDigitalMarketingCoursesAndhraPradesh() {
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
            Best Digital Marketing Courses
            <span className="block text-amber-400">
              In Andhra Pradesh
            </span>
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-amber-500" />
        </div>
      </section>

      {/* INTRO SECTION */}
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
              Unlock the limitless potential of the digital landscape
              with Eduratnam, your destination for the best digital
              marketing courses in Andhra Pradesh.
            </p>

            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              We understand the dynamic nature of the digital world
              and are committed to equipping learners with the skills
              and knowledge needed to thrive in this evolving industry.
            </p>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Whether you are an aspiring marketer, entrepreneur, or
              professional looking to develop new skills, Eduratnam
              offers learning opportunities to support your digital
              marketing journey.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-28 w-28 border-r-4 border-t-4 border-amber-500" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Best Digital Marketing Courses in Andhra Pradesh at Eduratnam"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl sm:h-[390px]"
            />

            <div className="absolute -bottom-5 -left-4 z-20 bg-[#173957] px-6 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Succeed.
              </p>

              <p className="mt-1 text-xs text-amber-300">
                Your Digital Journey Starts Here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Empowering Your Digital Marketing Journey"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we take pride in being a catalyst for
            learning and development in the digital marketing realm.
            Our mission is to empower individuals and businesses with
            relevant digital marketing knowledge through courses
            designed to meet diverse learning needs.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            <ContentItem
              number={1}
              title="Expert-Led Learning"
              description="Our courses are designed and delivered by industry experts with hands-on experience in digital marketing. Learn from professionals who share practical insights and knowledge about the latest trends and techniques."
            />

            <ContentItem
              number={2}
              title="Learning by Doing"
              description="We believe in practical learning. Projects, case studies, and simulations help learners understand how digital marketing concepts can be applied in real-world situations."
            />

            <ContentItem
              number={3}
              title="Industry-Focused Training"
              description="Our courses are designed to address relevant industry requirements. Whether you are a beginner or an experienced professional, explore learning opportunities suited to your goals."
            />

            <ContentItem
              number={4}
              title="In-Demand Digital Skills"
              description="Explore important digital marketing disciplines, including SEO, SEM, social media marketing, content marketing, analytics, and other areas of online promotion."
            />

            <ContentItem
              number={5}
              title="Career Guidance and Support"
              description="Go beyond classroom learning with career guidance, resume workshops, mock interview preparation, and networking opportunities designed to support your professional journey."
            />
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Become a Proficient Digital Marketer
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Embark on a transformative learning journey with
              Eduratnam. Whether you are an entrepreneur aiming to
              improve your online presence or a professional exploring
              a career change, develop the knowledge and practical
              skills to discover new opportunities in the digital world.
              Don't just adapt to change; prepare to lead it.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Choose Eduratnam for Digital Marketing Courses?"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Choose Eduratnam for a learning experience that combines
            comprehensive knowledge, practical activities, expert
            guidance, and career-focused support. Discover the
            advantages that make our digital marketing education
            a valuable step towards your goals.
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
              Your Journey to Success Starts with Eduratnam
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Elevate your skills, strengthen your knowledge, and
              become a more confident digital marketing learner.
              Join Eduratnam for a learning journey where excellence
              meets opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* OUR COURSES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Explore Our Courses"
            title="Our Best Digital Marketing Courses in Andhra Pradesh"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a range of digital marketing courses designed
            to introduce you to essential marketing channels,
            practical techniques, and advanced concepts. Whether
            you are starting from the basics or looking to expand
            your existing knowledge, discover a learning path
            that aligns with your interests.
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

          <div className="mt-10 bg-[#102e48] p-8 text-white md:p-10">
            <h3 className="mb-4 text-xl font-bold text-amber-400">
              Find the Right Digital Marketing Course for You
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-200">
              Each course focuses on developing relevant knowledge
              and practical understanding. From digital marketing
              fundamentals and SEO to social media, advertising,
              content, analytics, and e-commerce, Eduratnam provides
              learning opportunities for different skill levels
              and interests.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Our Approach to Digital Marketing Education"
          />

          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, effective digital marketing education goes
            beyond traditional classroom learning. Our approach
            focuses on practical activities, industry knowledge,
            interactive learning, and career preparation to help
            students develop skills that can be applied in the
            changing digital landscape.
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
              Experience the Eduratnam Advantage
            </h3>

            <p className="text-[15px] leading-[1.95] text-gray-600">
              Our approach is designed to empower learners with
              knowledge, confidence, and practical insights. Join
              Eduratnam for an immersive digital marketing education
              and take the next step towards your learning and career
              goals.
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
            Join Eduratnam Today!
            <span className="mt-2 block text-amber-400">
              Where Excellence Meets Opportunity
            </span>
          </h2>

          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Explore the best digital marketing courses in Andhra
            Pradesh. Build your knowledge, develop practical skills,
            and prepare yourself for opportunities in the ever-changing
            digital world. Your journey to digital marketing success
            starts here.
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
