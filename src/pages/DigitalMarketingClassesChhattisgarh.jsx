
import React from "react";

const features = [
  {
    title: "Expert Faculty",
    desc: "Learn from experienced digital marketing professionals who share practical knowledge, industry insights and guidance to help you understand real-world marketing strategies."
  },
  {
    title: "Comprehensive Curriculum",
    desc: "Explore essential digital marketing areas, including SEO, social media marketing, content marketing, email marketing, paid advertising and analytics."
  },
  {
    title: "Hands-On Learning",
    desc: "Strengthen your understanding through practical assignments, projects, case studies and marketing exercises that connect concepts with real-world applications."
  },
  {
    title: "Course Completion Certificate",
    desc: "Receive an Eduratnam course-completion certificate after successfully fulfilling the applicable course requirements and assessments."
  },
  {
    title: "Career Support",
    desc: "Prepare for professional opportunities with career guidance, resume-building assistance and interview preparation support."
  },
  {
    title: "Flexible Learning Options",
    desc: "Explore suitable learning formats, including online learning and available classroom-based sessions, according to your schedule and course availability."
  },
  {
    title: "Practical Learning Environment",
    desc: "Develop your understanding of digital marketing platforms, tools and techniques through structured learning activities and practical exercises."
  }
];

const whyChoose = [
  {
    title: "Educational Excellence",
    desc: "Build your knowledge through structured lessons and guidance designed to make digital marketing concepts easier to understand."
  },
  {
    title: "Innovative Learning",
    desc: "Explore engaging teaching methods, practical activities and learning resources that reflect the changing digital marketing environment."
  },
  {
    title: "Holistic Curriculum",
    desc: "Understand multiple areas of digital marketing, from search engine optimization and social media to email marketing and performance analytics."
  },
  {
    title: "Practical Application",
    desc: "Apply your learning through projects, case studies and practical exercises to develop useful marketing skills."
  },
  {
    title: "Career Development",
    desc: "Get career-oriented guidance, resume support and interview preparation to help you understand professional opportunities."
  },
  {
    title: "Flexible Learning",
    desc: "Choose suitable learning options and manage your studies alongside your personal, educational or professional commitments."
  },
  {
    title: "Learning Community",
    desc: "Connect with fellow learners and benefit from collaborative learning, knowledge sharing and guidance wherever available."
  }
];

const approach = [
  {
    title: "Practical Application Over Theory",
    desc: "We emphasize learning by doing. Practical projects, case studies and assignments help you apply digital marketing concepts to realistic scenarios."
  },
  {
    title: "Industry-Relevant Curriculum",
    desc: "Learn important digital marketing strategies, tools and practices through course content designed around the evolving industry."
  },
  {
    title: "Personalized Learning Paths",
    desc: "Explore learning areas that match your interests, current knowledge and professional goals, helping you create a meaningful learning journey."
  },
  {
    title: "Mentorship and Guidance",
    desc: "Receive guidance from instructors and experienced professionals to improve your understanding of digital marketing and career development."
  },
  {
    title: "Continuous Learning",
    desc: "Develop the habit of staying updated with changing platforms, marketing techniques and digital industry practices."
  },
  {
    title: "Practical Tools and Resources",
    desc: "Become familiar with digital marketing tools and resources used for SEO, content planning, social media management and analytics."
  },
  {
    title: "Outcome-Oriented Focus",
    desc: "Build knowledge and practical confidence that can support your goals, whether you want to explore a digital marketing career or promote your own business."
  }
];

const uniqueApproach = [
  {
    title: "In-Depth Learning Modules",
    desc: "Explore important digital marketing subjects, including SEO, content creation, social media marketing, email campaigns and online advertising."
  },
  {
    title: "Hands-On Projects",
    desc: "Connect theory with practice through assignments and project activities that help you understand campaign planning and marketing performance."
  },
  {
    title: "Industry Insights",
    desc: "Learn about digital marketing trends, professional practices and practical strategies through expert guidance and relevant examples."
  },
  {
    title: "Personalized Learning",
    desc: "Develop your skills according to your learning level and career interests with a flexible and structured educational approach."
  },
  {
    title: "Mentorship Support",
    desc: "Get guidance to address learning challenges, understand important concepts and plan your digital marketing development."
  },
  {
    title: "Continuous Learning Culture",
    desc: "Stay curious, explore new digital marketing developments and continue improving your skills as online platforms evolve."
  }
];

function SectionHeading({ eyebrow, title, center = false }) {
  return (
    <div className={`mb-9 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a28]">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold leading-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {title}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-[#d99a28] ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

function ContentItem({ item, index }) {
  return (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      <span className="pt-1 text-2xl font-bold text-[#d99a28]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957]">
          {item.title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

export default function DigitalMarketingClassesChhattisgarh() {
  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[190px] items-center justify-center bg-cover bg-center px-5 py-12 sm:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')"
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />
        <div className="relative z-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-[#e5ad45]">
            EDURATNAM EDUCATION
          </p>
          <h1 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl md:text-4xl">
            Digital Marketing Classes in Chhattisgarh
          </h1>
          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#d99a28]" />
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#d99a28]">
              Welcome to Eduratnam
            </p>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#173957] md:text-[38px]">
              Your Gateway to Digital Marketing Excellence!
            </h2>
            <div className="mb-6 h-[3px] w-16 bg-[#d99a28]" />
            <p className="mb-5 text-[15px] leading-[1.95] text-gray-600">
              Unlock the power of digital marketing with Eduratnam's
              comprehensive digital marketing classes in Chhattisgarh.
              Our learning programs are designed to help beginners,
              students and working professionals develop the knowledge
              and skills needed to grow in the digital world.
            </p>
            <p className="text-[15px] leading-[1.95] text-gray-600">
              From SEO and social media marketing to content creation,
              email marketing and analytics, explore important digital
              marketing concepts through structured lessons and practical
              learning activities.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <div className="absolute -right-4 -top-4 h-full w-full border-2 border-[#d99a28]" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing classes"
              className="relative z-10 h-[320px] w-full object-cover shadow-xl md:h-[370px]"
            />
            <div className="absolute -bottom-5 left-5 z-20 bg-[#173957] px-7 py-4 text-white shadow-lg">
              <p className="text-sm font-bold tracking-wide">
                Learn. Practice. Grow.
              </p>
              <p className="mt-1 text-xs text-gray-300">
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
            eyebrow="Course Features"
            title="Explore Our Digital Marketing Classes in Chhattisgarh"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Eduratnam brings together expert guidance, comprehensive
            learning material and practical activities to create a
            meaningful digital marketing learning experience.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {features.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#173957] p-8 text-white md:p-10">
            <h3 className="mb-3 text-2xl font-bold">
              Enroll Today and Transform Your Future!
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-200">
              Whether you are a beginner or a marketing professional
              looking to improve your skills, Eduratnam provides a
              structured learning path to help you move forward in
              the digital marketing field.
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
          <p className="mb-10 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Welcome to Eduratnam, where we believe in empowering
            individuals to thrive in the digital age. Our focus is
            on delivering structured digital marketing education
            that helps learners understand modern marketing concepts
            and develop practical knowledge.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border-l-4 border-[#d99a28] bg-[#f6f8fb] p-7">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                Our vision is to encourage personal and professional
                growth in the digital world by helping learners
                develop the skills and confidence to use digital
                marketing effectively in their careers and businesses.
              </p>
            </div>

            <div className="border-l-4 border-[#d99a28] bg-[#f6f8fb] p-7">
              <h3 className="mb-4 text-xl font-bold text-[#173957]">
                Our Commitment
              </h3>
              <p className="text-[15px] leading-[1.9] text-gray-600">
                We are committed to providing quality learning,
                practical exposure and career-oriented guidance
                through an educational environment that encourages
                innovation and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Eduratnam */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Why Eduratnam?"
            title="A Learning Experience Designed for Digital Success"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Digital marketing requires a combination of creative
            thinking, technical knowledge and practical experience.
            Our learning approach focuses on helping students
            understand these essential areas.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {whyChoose.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Your Digital Journey Begins Here
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Whether you want to start a new career, improve your
              existing marketing knowledge or promote your business,
              learning digital marketing can help you explore new
              possibilities in the online world.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
          />
          <p className="mb-7 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            At Eduratnam, we understand that mastering digital
            marketing goes beyond theory. Our approach combines
            practical activities, strategic understanding and
            structured guidance to help learners navigate the
            changing digital landscape.
          </p>

          <div className="grid gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <ContentItem key={index} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 bg-[#f6f8fb] p-8">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Learn with Purpose and Confidence
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Develop your understanding step by step, practice
              important concepts and continue improving your
              digital marketing knowledge with a learning
              approach focused on practical development.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Approach */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading
            eyebrow="Our Unique Approach"
            title="Navigating Success in Digital Marketing"
          />
          <p className="mb-8 max-w-4xl text-[15px] leading-[1.95] text-gray-600">
            Explore a learning experience that combines essential
            digital marketing modules, practical projects, expert
            insights and ongoing skill development.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {uniqueApproach.map((item, index) => (
              <div
                key={index}
                className="border-l-4 border-[#d99a28] bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="text-2xl font-bold text-[#d99a28]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.9] text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Unlock Your Digital Potential with Eduratnam
            </h3>
            <p className="text-[15px] leading-[1.9] text-gray-600">
              Take the next step towards developing your digital
              marketing skills. Learn, practice and explore new
              opportunities with a structured educational journey
              at Eduratnam.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#e5ad45]">
            Start Learning Today
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl">
            Build Your Future with Digital Marketing Classes in Chhattisgarh!
          </h2>
          <p className="mb-9 text-[15px] leading-[1.95] text-gray-300">
            Join Eduratnam and develop the knowledge, practical
            understanding and confidence needed to explore the
            growing world of digital marketing. Your digital
            journey starts here!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center bg-[#d99a28] px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#102e48] transition hover:bg-white"
          >
            Get in Touch
          </a>
        </div>
      </section>

    </main>
  );
}
