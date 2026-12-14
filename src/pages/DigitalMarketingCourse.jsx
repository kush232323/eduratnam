
import React from "react";
import {
  GraduationCap,
  BookOpen,
  Search,
  Share2,
  Mail,
  FileText,
  BarChart3,
  Users,
  Award,
  Target,
  Lightbulb,
  Laptop,
  Clock,
  MessageCircle,
  BriefcaseBusiness,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Rocket,
  HeartHandshake,
  Sparkles,
  Globe,
  Compass,
  Brain,
  Handshake,
  RefreshCw,
  Layers,
} from "lucide-react";

const courseImage =
  "https://eduratnam.com/assets/images/course/1.jpg";

const whyChoose = [
  {
    icon: <GraduationCap />,
    title: "Expert-Led Courses",
    description:
      "Learn from experienced digital marketing professionals who bring practical industry knowledge, insights and strategies into the learning environment.",
  },
  {
    icon: <BookOpen />,
    title: "Comprehensive Curriculum",
    description:
      "Explore SEO, social media marketing, email campaigns, content marketing and analytics to develop a well-rounded digital marketing skill set.",
  },
  {
    icon: <Laptop />,
    title: "Interactive Learning Experience",
    description:
      "Engage with practical exercises, case studies, interactive modules and real-world projects that help strengthen your understanding.",
  },
  {
    icon: <TrendingUp />,
    title: "Industry-Relevant Content",
    description:
      "Learn concepts and strategies that reflect evolving digital marketing trends, technologies and industry practices.",
  },
  {
    icon: <Award />,
    title: "Certification for Career Growth",
    description:
      "Complete the course requirements and receive a course completion certificate to showcase your learning achievement.",
  },
  {
    icon: <Clock />,
    title: "Flexible Learning Options",
    description:
      "Choose a learning schedule that suits your lifestyle, whether you are a student, working professional or business owner.",
  },
  {
    icon: <Users />,
    title: "Supportive Community",
    description:
      "Connect with learners, mentors and professionals to exchange ideas, collaborate and grow together.",
  },
];

const courses = [
  {
    icon: <Search />,
    title: "SEO Mastery",
    description:
      "Understand search engine optimization, keyword research, on-page SEO, off-page SEO and technical SEO fundamentals.",
  },
  {
    icon: <Share2 />,
    title: "Social Media Marketing Strategies",
    description:
      "Learn how to create social media strategies, build brand awareness and engage audiences across digital platforms.",
  },
  {
    icon: <Mail />,
    title: "Email Marketing Fundamentals",
    description:
      "Explore email campaign planning, audience segmentation, engaging content and campaign performance measurement.",
  },
  {
    icon: <FileText />,
    title: "Content Marketing Excellence",
    description:
      "Learn content planning, content creation and strategies to communicate effectively with your target audience.",
  },
  {
    icon: <BarChart3 />,
    title: "Digital Analytics and Metrics",
    description:
      "Understand digital performance metrics, user behaviour and how to use data for informed marketing decisions.",
  },
];

const advantages = [
  {
    icon: <Brain />,
    title: "Expertise Beyond Textbooks",
    description:
      "Learn through practical insights and real-world experiences shared by industry professionals and digital enthusiasts.",
  },
  {
    icon: <Layers />,
    title: "Holistic Learning Approach",
    description:
      "Develop knowledge across SEO, social media, email marketing, content strategies and digital analytics.",
  },
  {
    icon: <RefreshCw />,
    title: "Commitment to Continuous Growth",
    description:
      "Explore updated learning content that reflects evolving trends, tools and digital marketing practices.",
  },
  {
    icon: <HeartHandshake />,
    title: "Student-Centric Philosophy",
    description:
      "Experience a learning approach that considers individual goals, learning preferences and different schedules.",
  },
  {
    icon: <Users />,
    title: "A Community of Collaborators",
    description:
      "Connect with learners, mentors and professionals through knowledge-sharing and collaborative learning.",
  },
];

const approaches = [
  {
    number: "01",
    title: "Real-World Relevance",
    description:
      "Understand how digital marketing concepts work in real business environments through case studies and hands-on projects.",
  },
  {
    number: "02",
    title: "Holistic Skill Development",
    description:
      "Build a comprehensive skill set across SEO, content creation, social media marketing and analytics.",
  },
  {
    number: "03",
    title: "Interactive Learning Modules",
    description:
      "Learn through quizzes, discussions, collaborative activities and practical exercises.",
  },
  {
    number: "04",
    title: "Mentorship and Guidance",
    description:
      "Get guidance from experienced professionals and gain insights that extend beyond course material.",
  },
  {
    number: "05",
    title: "Agility in Education",
    description:
      "Explore learning content that adapts to changing digital technologies, industry trends and best practices.",
  },
  {
    number: "06",
    title: "Flexible Learning Paths",
    description:
      "Choose a learning approach that accommodates different schedules, preferences and professional commitments.",
  },
  {
    number: "07",
    title: "Community-Centric Collaboration",
    description:
      "Collaborate with other learners, exchange experiences and build meaningful professional connections.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span
        className={`text-sm font-bold uppercase tracking-[0.2em] ${
          light ? "text-amber-300" : "text-amber-600"
        }`}
      >
        {eyebrow}
      </span>

      <h2
        className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#173957]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            light ? "text-blue-100/80" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function IconCard({ item, index }) {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#173957] text-amber-300 transition group-hover:bg-amber-400 group-hover:text-[#173957]">
          {React.cloneElement(item.icon, { size: 26 })}
        </div>
        <span className="text-3xl font-black text-slate-100">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-bold text-[#173957]">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        {item.description}
      </p>
    </div>
  );
}

export default function DigitalMarketingCourse() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">

      {/* HERO SECTION */}
      <section className="relative isolate bg-[#102e48]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300">
              <Sparkles size={16} />
              Learn Today. Lead Tomorrow.
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Digital Marketing
              <span className="block text-amber-300">Course</span>
            </h1>

            <p className="mt-6 text-lg font-semibold text-blue-100">
              Eduratnam: Your Gateway to Mastering Digital Marketing
            </p>

            <p className="mt-4 max-w-xl leading-8 text-blue-100/80">
              Unlock the power of digital marketing with Eduratnam.
              Explore a comprehensive learning experience designed to
              develop the knowledge, practical skills and confidence
              needed to thrive in the digital era.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-7 py-4 font-bold text-[#102e48] shadow-lg transition hover:-translate-y-1 hover:bg-amber-300"
              >
                Enroll Now <ArrowRight size={19} />
              </a>

              <a
                href="#courses"
                className="rounded-lg border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#102e48]"
              >
                Explore Courses
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm text-blue-100/80">
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Practical Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Flexible Learning
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-3xl border border-amber-300/30" />

            <img
              src={courseImage}
              alt="Eduratnam Digital Marketing Course"
              className="relative h-[340px] w-full rounded-2xl object-cover shadow-2xl sm:h-[450px]"
            />

            <div className="absolute -bottom-6 left-4 right-4 rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-100 p-3 text-[#173957]">
                  <GraduationCap size={30} />
                </div>
                <div>
                  <h3 className="font-bold text-[#173957]">
                    Master Digital Skills
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your digital journey starts here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Welcome to Eduratnam
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
            Your Gateway to Mastering Digital Marketing
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            In the ever-evolving landscape of online business and
            communication, staying ahead is not just an advantage;
            it is a necessity. Eduratnam's digital marketing course
            is designed to empower individuals and businesses with
            the knowledge and skills needed to succeed in the digital era.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam for Your Digital Marketing Journey?"
            description="Discover an engaging learning experience that combines expert guidance, practical knowledge and a supportive learning environment."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item, index) => (
              <IconCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* COURSES OFFERED */}
      <section id="courses" className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Digital Marketing Courses Offered"
            description="Develop essential digital marketing skills across important areas of online promotion and business growth."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-[#173957]">
                    {React.cloneElement(item.icon, { size: 27 })}
                  </div>
                  <span className="text-3xl font-black text-slate-100">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <a
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 font-bold text-amber-700 transition group-hover:gap-3"
                >
                  Learn More <ArrowRight size={17} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US AND MISSION */}
      <section className="bg-[#102e48] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-[#173957]">
              <Globe size={29} />
            </div>

            <span className="text-sm font-bold uppercase tracking-widest text-amber-300">
              About Us
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-white">
              Shaping Digital Success Stories
            </h2>

            <p className="mt-5 leading-8 text-blue-100/80">
              Welcome to Eduratnam, a learning platform focused on
              digital marketing education. Established with a vision
              to empower individuals and businesses, we aim to provide
              meaningful learning experiences that help learners
              understand and navigate the digital world.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-[#173957]">
              <Target size={29} />
            </div>

            <span className="text-sm font-bold uppercase tracking-widest text-amber-300">
              Our Mission
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-white">
              Bridging Ambition and Achievement
            </h2>

            <p className="mt-5 leading-8 text-blue-100/80">
              Our mission is to make digital knowledge accessible
              to individuals who aspire to thrive in the digital era.
              Through carefully designed courses, we aim to equip
              learners with skills, strategies and confidence to
              navigate the dynamic digital marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* ELEVATE YOUR DIGITAL JOURNEY */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              Education Meets Empowerment
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
              Elevate Your Digital Journey with Eduratnam
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Eduratnam stands for a learning approach that combines
              digital knowledge with practical understanding. We aim
              to bridge the gap between ambition and achievement by
              helping learners develop the skills and confidence needed
              in the online world.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you are a budding entrepreneur, a marketing
              professional or someone looking to explore digital
              opportunities, our learning experience is designed
              to support your growth.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#173957] px-7 py-4 font-bold text-white transition hover:bg-[#102e48]"
            >
              Begin Your Journey <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#173957] p-7 text-white">
              <Brain size={32} className="text-amber-300" />
              <h3 className="mt-5 text-xl font-bold">Knowledge</h3>
              <p className="mt-3 text-sm leading-7 text-blue-100/80">
                Build a strong foundation in digital marketing.
              </p>
            </div>

            <div className="mt-10 rounded-2xl bg-amber-400 p-7 text-[#173957]">
              <Lightbulb size={32} />
              <h3 className="mt-5 text-xl font-bold">Innovation</h3>
              <p className="mt-3 text-sm leading-7 text-[#173957]/80">
                Explore new ideas and marketing strategies.
              </p>
            </div>

            <div className="rounded-2xl bg-amber-100 p-7 text-[#173957]">
              <Target size={32} />
              <h3 className="mt-5 text-xl font-bold">Practical Skills</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Strengthen your understanding through application.
              </p>
            </div>

            <div className="mt-10 rounded-2xl bg-slate-100 p-7 text-[#173957]">
              <Rocket size={32} />
              <h3 className="mt-5 text-xl font-bold">Growth</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Move forward with confidence and purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDURATNAM ADVANTAGE */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What Makes Us Different"
            title="The Eduratnam Advantage"
            description="Our educational philosophy focuses on practical knowledge, continuous growth and a collaborative learning environment."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item, index) => (
              <IconCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS SECTION */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173957] text-amber-300">
            <Award size={32} />
          </div>

          <span className="mt-6 inline-block text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Your Success, Our Pride
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
            Your Success Story Begins with Eduratnam
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            At Eduratnam, we believe that every learner has the potential
            to achieve meaningful growth. Whether you are an aspiring
            entrepreneur, an experienced marketer or someone exploring
            a new career direction, we aim to be your learning partner
            throughout your digital journey.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-2 rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-[#173957]">
              <CheckCircle size={17} className="text-amber-600" />
              Skill Development
            </span>

            <span className="flex items-center gap-2 rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-[#173957]">
              <CheckCircle size={17} className="text-amber-600" />
              Practical Knowledge
            </span>

            <span className="flex items-center gap-2 rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-[#173957]">
              <CheckCircle size={17} className="text-amber-600" />
              Community Learning
            </span>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#102e48] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Nurturing Digital Excellence"
            title="Our Approach to Digital Marketing Education"
            description="Strategic guidance, practical wisdom and an immersive learning experience designed to help learners thrive in the dynamic world of online marketing."
            light
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {approaches.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <span className="text-4xl font-black text-amber-300">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="bg-amber-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Grow Together
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
              A Community of Digital Collaborators
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Eduratnam is more than an educational platform. It is
              a community where learners, mentors and professionals
              can share knowledge, collaborate on projects and learn
              from one another.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#173957] px-7 py-4 font-bold text-white transition hover:bg-[#102e48]"
            >
              Connect With Eduratnam <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: <Users />,
                title: "Connect",
                text: "Meet learners and professionals.",
              },
              {
                icon: <MessageCircle />,
                title: "Share Ideas",
                text: "Exchange insights and knowledge.",
              },
              {
                icon: <Handshake />,
                title: "Collaborate",
                text: "Work together on learning activities.",
              },
              {
                icon: <Compass />,
                title: "Explore",
                text: "Discover new digital possibilities.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-amber-100 bg-white p-7 shadow-sm"
              >
                <div className="text-amber-600">
                  {React.cloneElement(item.icon, { size: 29 })}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-amber-400 px-5 py-20 sm:px-8 lg:py-24">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/15" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173957] text-amber-300">
            <Rocket size={32} />
          </div>

          <span className="mt-7 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#173957]">
            Join the Revolution
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-[#102e48] sm:text-5xl">
            Unleash Your Digital Potential with Eduratnam
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#173957]/80">
            Don't let the digital revolution pass you by. Enroll in
            Eduratnam's digital marketing course and take the next
            step towards mastering the art and science of online promotion.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#102e48] px-9 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#173957]"
          >
            Enroll Today <ArrowRight size={20} />
          </a>

          <p className="mt-8 text-lg font-extrabold text-[#102e48]">
            Eduratnam - Where Education Meets Empowerment!
          </p>
        </div>
      </section>

    </main>
  );
}
