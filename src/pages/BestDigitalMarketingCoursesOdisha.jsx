
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Laptop,
  Lightbulb,
  MessageCircle,
  Monitor,
  Rocket,
  Search,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Mail,
  ShoppingCart,
  Smartphone,
  Megaphone,
  Globe,
  PlayCircle,
  Star,
} from "lucide-react";

const imageUrl = "https://eduratnam.com/assets/images/course/1.jpg";

const reasons = [
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    text: "Learn the complete spectrum of digital marketing, from foundational concepts to advanced strategies and industry best practices.",
  },
  {
    icon: Target,
    title: "Industry-Relevant Skills",
    text: "Develop practical skills through projects and exercises designed around real-world digital marketing requirements.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    text: "Learn from experienced professionals who share practical knowledge, industry insights and guidance.",
  },
  {
    icon: GraduationCap,
    title: "Customized Learning Paths",
    text: "Choose a learning path suited to your current knowledge, interests and career aspirations.",
  },
  {
    icon: Laptop,
    title: "Practical Learning Approach",
    text: "Apply your knowledge through hands-on projects, case studies, campaign exercises and simulations.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Guidance and Support",
    text: "Get career guidance, resume-building support, mock interview preparation and networking opportunities.",
  },
  {
    icon: Monitor,
    title: "Learning Environment",
    text: "Experience a learning environment designed to encourage creativity, collaboration and innovation.",
  },
  {
    icon: Globe,
    title: "Flexible Learning Options",
    text: "Explore online learning and suitable schedules that help you balance education with other commitments.",
  },
  {
    icon: Award,
    title: "Learning Outcomes",
    text: "Build practical knowledge and work towards applying digital marketing concepts with confidence.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning and Updates",
    text: "Explore evolving digital marketing trends, tools and techniques to keep your knowledge relevant.",
  },
];

const courses = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Digital Marketing Fundamentals",
    text: "Build a strong foundation in digital marketing. Understand important channels, marketing strategies and industry best practices.",
    tags: ["Basics", "Marketing Strategy"],
  },
  {
    icon: Search,
    number: "02",
    title: "Search Engine Optimization (SEO) Mastery",
    text: "Learn website optimization, keyword research, SEO-friendly content and techniques to improve search visibility.",
    tags: ["SEO", "Keyword Research"],
  },
  {
    icon: Megaphone,
    number: "03",
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Understand paid advertising, campaign creation, budget optimization and performance measurement across advertising platforms.",
    tags: ["Google Ads", "PPC"],
  },
  {
    icon: Users,
    number: "04",
    title: "Social Media Marketing Strategies",
    text: "Explore major social platforms, content planning and data-driven campaigns that help businesses connect with audiences.",
    tags: ["Social Media", "Campaigns"],
  },
  {
    icon: BookOpen,
    number: "05",
    title: "Content Marketing Excellence",
    text: "Learn storytelling, content creation and strategies for producing useful and engaging content for your target audience.",
    tags: ["Content", "Storytelling"],
  },
  {
    icon: Mail,
    number: "06",
    title: "Email Marketing for Success",
    text: "Understand email campaign planning, engaging email creation, audience communication and campaign analytics.",
    tags: ["Email Campaigns", "Analytics"],
  },
  {
    icon: BarChart3,
    number: "07",
    title: "Analytics and Data Insights",
    text: "Learn to track campaign performance, interpret marketing data and make informed decisions to improve results.",
    tags: ["Analytics", "Reporting"],
  },
  {
    icon: ShoppingCart,
    number: "08",
    title: "E-Commerce Marketing Strategies",
    text: "Explore online selling strategies, product listings, customer journeys and conversion optimization.",
    tags: ["E-Commerce", "Conversions"],
  },
  {
    icon: Smartphone,
    number: "09",
    title: "Mobile Marketing Essentials",
    text: "Discover mobile-focused marketing, app promotion, location-based strategies and responsive experiences.",
    tags: ["Mobile", "App Marketing"],
  },
  {
    icon: Rocket,
    number: "10",
    title: "Advanced Digital Marketing Workshop",
    text: "Explore advanced strategies, emerging trends and practical approaches to strengthen your digital marketing knowledge.",
    tags: ["Advanced", "Workshop"],
  },
];

const approach = [
  {
    title: "Practical Learning First",
    text: "Work on hands-on projects, real-world simulations and case studies to understand how marketing strategies are applied.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore relevant digital marketing concepts, tools, technologies and practices that evolve with the industry.",
  },
  {
    title: "Expert-Led Instruction",
    text: "Learn through guidance from experienced professionals and gain insights into practical marketing challenges.",
  },
  {
    title: "Customized Learning Paths",
    text: "Build your knowledge step by step, whether you are a beginner or an experienced professional looking to specialize.",
  },
  {
    title: "Continuous Evaluation and Feedback",
    text: "Use assessments, quizzes and feedback sessions to review your progress and improve your understanding.",
  },
  {
    title: "Interactive Learning Environment",
    text: "Participate in discussions, workshops and group activities that encourage collaboration and knowledge sharing.",
  },
  {
    title: "Career-Focused Support",
    text: "Prepare for professional opportunities with resume guidance, mock interviews and career-focused support.",
  },
  {
    title: "Flexible Learning Options",
    text: "Explore online and part-time learning options that can fit around your existing responsibilities.",
  },
  {
    title: "Community and Networking",
    text: "Connect with fellow learners, alumni and professionals to exchange ideas and build useful relationships.",
  },
  {
    title: "Adaptability and Innovation",
    text: "Develop an adaptable mindset and keep exploring new approaches as the digital marketing landscape changes.",
  },
];

const highlights = [
  "Understand important digital marketing channels and strategies.",
  "Learn SEO, PPC, social media and content marketing.",
  "Explore email marketing and campaign analytics.",
  "Understand e-commerce and mobile marketing.",
  "Apply concepts through practical projects and case studies.",
  "Develop campaign planning and performance analysis skills.",
  "Improve communication and problem-solving abilities.",
  "Explore career guidance and professional development support.",
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <span
        className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] ${
          light
            ? "border border-white/20 bg-white/10 text-amber-300"
            : "border border-amber-200 bg-amber-50 text-amber-700"
        }`}
      >
        <Star size={13} />
        {eyebrow}
      </span>
      <h2
        className={`text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#173957]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-amber-500" />
    </div>
  );
}

export default function BestDigitalMarketingCoursesOdisha() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO */}
      <section className="relative isolate bg-[#102e48]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.18),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(56,189,248,0.12),transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300">
              <GraduationCap size={18} />
              Eduratnam Digital Learning
            </div>

            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Best Digital Marketing Courses
              <span className="mt-2 block text-amber-400">in Odisha</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Unlock your potential in the digital world with practical
              learning, industry-relevant knowledge and career-focused
              guidance from Eduratnam.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-bold text-[#102e48] shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-400"
              >
                Explore Courses <ArrowRight size={19} />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                View Curriculum <ChevronRight size={19} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={17} />
                Practical Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={17} />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={17} />
                Career Support
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] border border-amber-400/30" />
            <img
              src={imageUrl}
              alt="Eduratnam digital marketing courses"
              className="relative h-[330px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[430px]"
            />
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/50 bg-white p-5 shadow-xl sm:left-10 sm:right-10">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                  <TrendingUp size={27} />
                </div>
                <div>
                  <h3 className="font-bold text-[#173957]">
                    Build Your Digital Skills
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Learn, practice and grow with Eduratnam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src={imageUrl}
              alt="Digital marketing education at Eduratnam"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[460px]"
            />
            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#173957] p-6 text-white shadow-xl sm:-right-6">
              <p className="text-3xl font-black text-amber-400">Learn</p>
              <p className="mt-1 text-sm text-slate-200">With practical focus</p>
            </div>
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              About Eduratnam
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Your Gateway to Excellence in Digital Marketing
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              At Eduratnam, we aim to empower individuals and businesses with
              useful digital marketing knowledge and practical skills. Our
              courses are designed for learners with different experience
              levels, from beginners to professionals looking to improve
              their existing skills.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Our learning approach combines concepts with practical
              activities, projects, case studies and simulations. Students
              can explore important areas such as SEO, SEM, social media
              marketing, content marketing and analytics.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Whether you are an entrepreneur who wants to strengthen your
              online presence or a professional exploring a career change,
              Eduratnam provides a learning environment to help you move
              forward.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#173957] transition hover:text-amber-600"
            >
              Start Your Learning Journey <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
            description="Explore a learning experience built around practical knowledge, expert guidance and your professional development."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="rounded-xl bg-[#173957] p-3 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-[#173957]">
                      <Icon size={25} />
                    </div>
                    <span className="text-3xl font-black text-slate-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore Our Programs"
            title="Our Best Digital Marketing Courses in Odisha"
            description="Explore different areas of digital marketing and develop skills that can support your learning and career goals."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <div
                  key={course.number}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-amber-50 p-3 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
                      <Icon size={26} />
                    </div>
                    <span className="text-3xl font-black text-slate-100">
                      {course.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-[#173957]">
                    {course.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {course.text}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-bold text-[#173957] transition hover:text-amber-600"
                  >
                    Enquire About Course <ArrowRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING OUTCOMES */}
      <section className="bg-[#102e48] px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Your Learning Journey"
              title="Skills You Can Work Towards Developing"
              description="Build a foundation in digital marketing and explore how different channels and tools work together."
              light
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-amber-400"
                  />
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={imageUrl}
              alt="Digital marketing skills and practical learning"
              className="h-[350px] w-full rounded-3xl object-cover shadow-2xl md:h-[470px]"
            />
            <div className="absolute -bottom-5 -left-4 max-w-xs rounded-2xl bg-amber-500 p-6 text-[#102e48] shadow-xl sm:-left-7">
              <PlayCircle size={30} />
              <h3 className="mt-3 text-xl font-extrabold">
                Learn by Doing
              </h3>
              <p className="mt-2 text-sm leading-6">
                Strengthen your understanding through practical activities
                and projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Teach"
            title="Our Approach to Digital Marketing Education"
            description="Our approach goes beyond traditional classroom learning. We focus on practical activities, continuous improvement and an engaging learning experience."
          />

          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((item, index) => (
              <div
                key={item.title}
                className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-amber-400 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173957] text-lg font-black text-amber-400">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER SUPPORT */}
      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2rem] bg-amber-50 p-8 md:p-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
              Beyond the Classroom
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Guidance for Your Professional Journey
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Learning digital marketing is an important step towards
              developing your professional skills. Eduratnam aims to support
              learners beyond course topics through career-oriented
              guidance and learning opportunities.
            </p>
            <div className="mt-7 space-y-4">
              {[
                "Resume-building guidance",
                "Mock interview preparation",
                "Career direction and guidance",
                "Networking and knowledge sharing",
                "Practical project experience",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="shrink-0 text-amber-600" size={20} />
                  <span className="font-medium text-[#173957]">{item}</span>
                </div>
              ))}
            </div>
            <a
              href="/contact"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#173957] px-7 py-4 font-bold text-white transition hover:bg-[#234d70]"
            >
              Connect With Us <ArrowRight size={18} />
            </a>
          </div>

          <div className="rounded-3xl bg-[#173957] p-8 text-white shadow-xl md:p-10">
            <div className="mb-7 inline-flex rounded-2xl bg-amber-500 p-4 text-[#173957]">
              <BriefcaseBusiness size={34} />
            </div>
            <h3 className="text-2xl font-extrabold">
              Learn Skills. Build Confidence. Explore Opportunities.
            </h3>
            <p className="mt-5 leading-8 text-slate-300">
              Whether you want to work in digital marketing, grow a business
              or improve your existing professional skills, a structured
              learning journey can help you take the next step.
            </p>
            <div className="mt-8 border-t border-white/15 pt-6">
              <div className="flex items-center gap-3">
                <MessageCircle className="text-amber-400" size={23} />
                <p className="font-semibold">
                  Get in touch with the Eduratnam team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-24 text-center md:px-8">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-amber-400/20" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500 text-[#102e48]">
            <Rocket size={32} />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
            Start Today
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight text-white md:text-5xl">
            Take the First Step Towards Your Digital Future
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Don't just adapt to the digital world. Learn, experiment and
            prepare to grow with it. Explore the best digital marketing
            courses in Odisha with Eduratnam and begin your learning journey.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-4 font-bold text-[#102e48] transition hover:-translate-y-1 hover:bg-amber-400"
            >
              Enquire Now <ArrowRight size={19} />
            </a>
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Explore Courses <ChevronRight size={19} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
