
import React from "react";
import {
  GraduationCap,
  BookOpen,
  Target,
  Search,
  Share2,
  MousePointerClick,
  BarChart3,
  Users,
  Award,
  BriefcaseBusiness,
  Laptop,
  Clock,
  Building2,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  Rocket,
  MessageCircle,
  FileText,
  Handshake,
  TrendingUp,
  BadgeCheck,
  Network,
  BookMarked,
  Headphones,
  Sparkles,
} from "lucide-react";

const courseImage =
  "https://eduratnam.com/assets/images/course/1.jpg";

const courseHighlights = [
  {
    icon: <Search />,
    title: "Search Engine Optimization (SEO)",
    description:
      "Learn techniques to improve website visibility, rank higher in search results and attract organic traffic.",
  },
  {
    icon: <Share2 />,
    title: "Social Media Marketing",
    description:
      "Create engaging social media campaigns, build brand awareness and connect with your target audience.",
  },
  {
    icon: <MousePointerClick />,
    title: "Pay-Per-Click Advertising",
    description:
      "Understand paid advertising strategies to attract targeted visitors and improve campaign performance.",
  },
  {
    icon: <BookOpen />,
    title: "Content Marketing",
    description:
      "Create effective content strategies that connect with audiences and strengthen brand identity.",
  },
  {
    icon: <BarChart3 />,
    title: "Analytics and Reporting",
    description:
      "Measure campaign performance, understand audience behaviour and make data-driven decisions.",
  },
];

const reasons = [
  {
    icon: <Users />,
    title: "Industry Expertise",
    description:
      "Learn from experienced professionals and gain insights into real-world digital marketing practices.",
  },
  {
    icon: <Laptop />,
    title: "Practical Learning Environment",
    description:
      "Build practical skills through exercises, projects and hands-on learning activities.",
  },
  {
    icon: <BookOpen />,
    title: "Tailored Curriculum",
    description:
      "Explore SEO, SEM, social media marketing, content marketing, analytics and other essential subjects.",
  },
  {
    icon: <Building2 />,
    title: "Modern Learning Facilities",
    description:
      "Access a learning environment designed to support practical experimentation and skill development.",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Placement Assistance",
    description:
      "Get career guidance, resume support and assistance in exploring internship and job opportunities.",
  },
  {
    icon: <Clock />,
    title: "Flexible Learning Options",
    description:
      "Choose suitable learning options, including online classes and weekend batches where available.",
  },
  {
    icon: <Target />,
    title: "Comprehensive Skill Development",
    description:
      "Develop a well-rounded understanding of different digital marketing channels and tools.",
  },
  {
    icon: <Network />,
    title: "Networking Opportunities",
    description:
      "Connect with fellow learners and professionals through discussions, workshops and collaborations.",
  },
  {
    icon: <TrendingUp />,
    title: "Career Growth Focus",
    description:
      "Build practical knowledge and prepare yourself to explore different opportunities in digital marketing.",
  },
];

const learningApproach = [
  {
    number: "01",
    title: "Holistic Learning Experience",
    description:
      "Combine theoretical knowledge with hands-on practice, immersive exercises and real-world scenarios.",
  },
  {
    number: "02",
    title: "Practical Application",
    description:
      "Work on exercises, case studies and projects to apply digital marketing concepts in practical situations.",
  },
  {
    number: "03",
    title: "Industry-Relevant Curriculum",
    description:
      "Learn essential digital marketing topics aligned with current industry practices and emerging technologies.",
  },
  {
    number: "04",
    title: "Expert-Led Instruction",
    description:
      "Gain knowledge and practical insights from experienced digital marketing professionals.",
  },
  {
    number: "05",
    title: "Personalized Guidance",
    description:
      "Receive learning guidance and mentorship to help you understand concepts and progress confidently.",
  },
  {
    number: "06",
    title: "Project-Based Learning",
    description:
      "Work on practical projects that help develop your skills and create work samples for your portfolio.",
  },
  {
    number: "07",
    title: "Interactive Classrooms",
    description:
      "Participate in discussions, collaborative activities and interactive learning sessions.",
  },
  {
    number: "08",
    title: "Career Development Support",
    description:
      "Prepare for professional opportunities with resume guidance, interview preparation and career support.",
  },
];

const afterCourseBenefits = [
  {
    icon: <Award />,
    title: "Comprehensive Certification",
    description:
      "Receive a course completion certificate after successfully meeting the applicable course requirements.",
  },
  {
    icon: <BookMarked />,
    title: "Exclusive Learning Resources",
    description:
      "Access learning resources such as industry reports, e-books and webinars where available.",
  },
  {
    icon: <Users />,
    title: "Alumni Network",
    description:
      "Connect with fellow learners and alumni for knowledge sharing, mentorship and professional networking.",
  },
  {
    icon: <TrendingUp />,
    title: "Continued Learning Opportunities",
    description:
      "Explore workshops, refresher sessions and advanced learning opportunities to strengthen your skills.",
  },
  {
    icon: <MessageCircle />,
    title: "Career Counseling",
    description:
      "Get guidance on career paths, specializations and professional development opportunities.",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Job Placement Assistance",
    description:
      "Receive support with resume preparation, interview readiness and exploring relevant job opportunities.",
  },
  {
    icon: <Lightbulb />,
    title: "Entrepreneurial Support",
    description:
      "Explore guidance for launching your own digital marketing services or business venture.",
  },
  {
    icon: <Handshake />,
    title: "Alumni Events",
    description:
      "Stay connected through networking sessions, community activities and industry events where available.",
  },
  {
    icon: <BookOpen />,
    title: "Course Material Access",
    description:
      "Revisit course material according to the access terms and duration provided with your course.",
  },
];

function SectionTitle({ tag, title, description, light = false }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span
        className={`text-sm font-bold uppercase tracking-[0.2em] ${
          light ? "text-amber-300" : "text-amber-600"
        }`}
      >
        {tag}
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

function FeatureCard({ item, index }) {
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

export default function DigitalMarketingCourseBihar() {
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
              Build Skills. Build Your Future.
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Digital Marketing
              <span className="block text-amber-300">Course in Bihar</span>
            </h1>

            <p className="mt-6 text-lg font-semibold text-blue-100">
              Welcome to Eduratnam - Your Gateway to Digital Success!
            </p>

            <p className="mt-4 max-w-xl leading-8 text-blue-100/80">
              Unlock the doors to a thriving career with our comprehensive
              Digital Marketing course in Bihar. Learn essential digital
              marketing skills and develop the knowledge to navigate the
              ever-changing digital landscape.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-7 py-4 font-bold text-[#102e48] shadow-lg transition hover:-translate-y-1 hover:bg-amber-300"
              >
                Enroll Now <ArrowRight size={19} />
              </a>

              <a
                href="#course-highlights"
                className="rounded-lg border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#102e48]"
              >
                Explore Course
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-5 text-sm text-blue-100/80">
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Practical Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle size={17} className="text-amber-300" />
                Career Support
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
                    Start Your Digital Journey
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Learn. Practice. Grow with Eduratnam.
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
            Your Gateway to Digital Success
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            At Eduratnam, we understand the dynamic landscape of the digital
            world. Our Digital Marketing course in Bihar is designed to help
            learners develop the knowledge and practical skills required to
            explore opportunities in online marketing. From search engine
            optimization to social media campaigns and analytics, discover
            the essential elements of modern digital marketing.
          </p>
        </div>
      </section>

      {/* COURSE HIGHLIGHTS */}
      <section
        id="course-highlights"
        className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            tag="What You Will Learn"
            title="Digital Marketing Course Highlights"
            description="Explore important digital marketing disciplines and develop a foundation for practical marketing work."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courseHighlights.map((item, index) => (
              <FeatureCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* COURSE BENEFITS */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              Learn With Confidence
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
              Learn Digital Marketing Through Practical Experience
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Our learning experience combines expert instruction, practical
              exercises and industry-focused topics. Develop an understanding
              of digital marketing concepts while learning how they are used
              in real business environments.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Expert-led course instruction",
                "Hands-on practical learning",
                "SEO, SEM and social media marketing",
                "Flexible learning options",
                "Career and placement assistance",
              ].map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <CheckCircle
                    className="shrink-0 text-amber-600"
                    size={21}
                  />
                  <span className="font-medium text-[#173957]">{text}</span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#173957] px-7 py-4 font-bold text-white transition hover:bg-[#102e48]"
            >
              Start Learning <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#173957] p-7 text-white">
              <Target size={32} className="text-amber-300" />
              <h3 className="mt-5 text-xl font-bold">Practical Skills</h3>
              <p className="mt-3 text-sm leading-7 text-blue-100/80">
                Focus on applying digital marketing concepts through practical
                activities.
              </p>
            </div>

            <div className="mt-10 rounded-2xl bg-amber-400 p-7 text-[#173957]">
              <GraduationCap size={32} />
              <h3 className="mt-5 text-xl font-bold">Expert Guidance</h3>
              <p className="mt-3 text-sm leading-7 text-[#173957]/80">
                Learn with guidance from experienced instructors.
              </p>
            </div>

            <div className="rounded-2xl bg-amber-100 p-7 text-[#173957]">
              <Laptop size={32} />
              <h3 className="mt-5 text-xl font-bold">Flexible Learning</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Explore learning options that fit your schedule.
              </p>
            </div>

            <div className="mt-10 rounded-2xl bg-slate-100 p-7 text-[#173957]">
              <BriefcaseBusiness size={32} />
              <h3 className="mt-5 text-xl font-bold">Career Support</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Prepare for professional opportunities with career guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="bg-[#102e48] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            tag="The Eduratnam Advantage"
            title="Why Choose Us for Your Digital Marketing Journey?"
            description="Discover the benefits of learning with an approach focused on knowledge, practical experience and professional development."
            light
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-amber-400 p-3 text-[#173957]">
                  {React.cloneElement(item.icon, { size: 25 })}
                </div>

                <span className="mt-5 block text-sm font-bold text-amber-300">
                  BENEFIT {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-2 text-xl font-bold text-white">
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

      {/* OUR APPROACH */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            tag="Our Teaching Methodology"
            title="Our Approach to Digital Marketing Excellence in Bihar"
            description="Our methodology goes beyond traditional education. We combine practical skills, industry insights and personalized guidance to help you navigate the digital marketing landscape."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {learningApproach.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-amber-400 hover:shadow-lg"
              >
                <span className="text-4xl font-black text-amber-400">
                  {item.number}
                </span>

                <h3 className="mt-5 text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER SUPPORT */}
      <section className="bg-amber-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
                Beyond the Classroom
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
                Build Skills for Your Digital Marketing Career
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Your learning journey does not end with classroom sessions.
                Eduratnam aims to support your professional development through
                career guidance, interview preparation, networking and
                continued learning opportunities.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Resume Building",
                  "Interview Preparation",
                  "Career Guidance",
                  "Networking",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-semibold text-[#173957]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#173957] p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-[#173957]">
                <Rocket size={30} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Your Future Starts With Learning
              </h3>

              <p className="mt-4 leading-8 text-blue-100/80">
                Develop your understanding of digital marketing, work on
                practical assignments and prepare to explore opportunities
                across the digital industry.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-4 font-bold text-[#173957] transition hover:bg-amber-300"
              >
                Connect With Us <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            tag="Your Growth Continues"
            title="After-Course Benefits"
            description="Completing the Digital Marketing course is the beginning of your professional journey. Explore the additional learning and career support opportunities available through Eduratnam."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {afterCourseBenefits.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-[#173957]">
                  {React.cloneElement(item.icon, { size: 26 })}
                </div>

                <span className="mt-5 block text-sm font-bold text-amber-600">
                  BENEFIT {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-2 text-xl font-bold text-[#173957]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-20 sm:px-8 lg:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[35px] border-white/5" />
        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400 text-[#173957]">
            <GraduationCap size={34} />
          </div>

          <span className="mt-7 inline-block text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Take the First Step
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
            Start Your Digital Marketing Journey in Bihar
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100/80">
            Transform your passion into practical expertise. Join Eduratnam
            and take the next step towards exploring opportunities in the
            digital marketing industry.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-amber-400 px-9 py-4 font-bold text-[#102e48] shadow-xl transition hover:-translate-y-1 hover:bg-amber-300"
          >
            Enroll Now <ArrowRight size={20} />
          </a>

          <p className="mt-8 text-lg font-bold text-white">
            Eduratnam - Your Gateway to Digital Success!
          </p>
        </div>
      </section>

    </main>
  );
}
