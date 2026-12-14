
import React from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Search,
  Share2,
  Mail,
  PenTool,
  MousePointerClick,
  BarChart3,
  Smartphone,
  Laptop,
  Users,
  Award,
  BriefcaseBusiness,
  Clock,
  CheckCircle2,
  Target,
  Lightbulb,
  Headphones,
  Globe,
  TrendingUp,
  MessageCircle,
  MonitorPlay,
  FolderKanban,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  Zap,
} from "lucide-react";

const DigitalMarketingCourseOnlineOdisha = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description:
        "Learn from experienced professionals who share practical knowledge, industry insights and real-world digital marketing strategies.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description:
        "Explore SEO, social media marketing, content marketing, email marketing, paid advertising and other essential digital marketing topics.",
    },
    {
      icon: MonitorPlay,
      title: "Interactive Online Learning",
      description:
        "Experience an engaging online learning environment through available live sessions, discussions and practical assignments.",
    },
    {
      icon: FolderKanban,
      title: "Industry-Relevant Projects",
      description:
        "Apply your learning through practical assignments and projects inspired by real-world digital marketing challenges.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Career and Placement Assistance",
      description:
        "Get career-oriented guidance, resume support and interview preparation to help you explore employment opportunities.",
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description:
        "Learn online from your preferred location and explore available learning schedules that fit your routine.",
    },
  ];

  const modules = [
    {
      number: "01",
      icon: Lightbulb,
      title: "Introduction to Digital Marketing",
      description:
        "Understand the fundamentals, evolution, key terminology and strategies that shape the digital marketing industry.",
      topics: ["Digital marketing fundamentals", "Online marketing channels", "Marketing strategies"],
    },
    {
      number: "02",
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      description:
        "Learn how to improve website visibility, understand search intent and attract relevant organic traffic.",
      topics: ["Keyword research", "On-page SEO", "Off-page SEO"],
    },
    {
      number: "03",
      icon: Share2,
      title: "Social Media Marketing",
      description:
        "Understand how social media platforms help businesses build awareness, engage audiences and promote products.",
      topics: ["Social media strategy", "Content planning", "Audience engagement"],
    },
    {
      number: "04",
      icon: Mail,
      title: "Email Marketing",
      description:
        "Explore targeted email communication, campaign planning and methods for building meaningful customer relationships.",
      topics: ["Email campaign planning", "Subscriber management", "Campaign optimization"],
    },
    {
      number: "05",
      icon: PenTool,
      title: "Content Marketing",
      description:
        "Develop skills to create valuable content that attracts audiences and supports business marketing objectives.",
      topics: ["Content strategy", "Content creation", "Content distribution"],
    },
    {
      number: "06",
      icon: MousePointerClick,
      title: "Pay-Per-Click Advertising",
      description:
        "Understand paid advertising campaigns, audience targeting and techniques for improving advertising performance.",
      topics: ["PPC fundamentals", "Google Ads concepts", "Campaign optimization"],
    },
    {
      number: "07",
      icon: BarChart3,
      title: "Analytics and Data Insights",
      description:
        "Learn to measure campaign performance, interpret marketing data and make informed decisions.",
      topics: ["Performance tracking", "Analytics fundamentals", "Data-driven decisions"],
    },
    {
      number: "08",
      icon: Smartphone,
      title: "Mobile Marketing",
      description:
        "Explore mobile-first marketing strategies and ways to connect with audiences using mobile devices.",
      topics: ["Mobile-friendly content", "Mobile audience targeting", "Mobile campaigns"],
    },
    {
      number: "09",
      icon: FolderKanban,
      title: "Practical Assignments and Projects",
      description:
        "Apply your knowledge through practical activities that simulate real digital marketing situations.",
      topics: ["Practical assignments", "Marketing projects", "Portfolio development"],
    },
    {
      number: "10",
      icon: MessageCircle,
      title: "Interactive Learning Experience",
      description:
        "Strengthen your understanding through discussions, learning activities and available question-and-answer sessions.",
      topics: ["Interactive discussions", "Expert guidance", "Collaborative learning"],
    },
  ];

  const advantages = [
    {
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      description:
        "Explore a curriculum designed around important digital marketing concepts, current practices and practical learning.",
    },
    {
      icon: GraduationCap,
      title: "Experienced Faculty",
      description:
        "Gain insights and guidance from professionals with experience in digital marketing and online business.",
    },
    {
      icon: Laptop,
      title: "Real-World Projects",
      description:
        "Strengthen your skills through practical projects and assignments that help you understand marketing applications.",
    },
    {
      icon: Users,
      title: "Interactive Learning",
      description:
        "Participate in collaborative learning activities, discussions and interactive sessions.",
    },
    {
      icon: Headphones,
      title: "Personalized Support",
      description:
        "Get learning guidance and assistance to help you understand concepts and improve your practical work.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Career Assistance",
      description:
        "Explore career guidance, resume-building support and interview preparation opportunities.",
    },
    {
      icon: Clock,
      title: "Flexible Online Learning",
      description:
        "Access online learning opportunities from your preferred location and manage your learning routine.",
    },
    {
      icon: Globe,
      title: "Continuous Learning Community",
      description:
        "Stay connected with fellow learners and explore opportunities for knowledge sharing and professional networking.",
    },
  ];

  const benefits = [
    "Learn digital marketing concepts from the fundamentals.",
    "Understand SEO and organic search visibility.",
    "Explore social media and content marketing strategies.",
    "Gain knowledge of online advertising and campaign planning.",
    "Understand marketing analytics and performance measurement.",
    "Develop practical experience through projects and assignments.",
  ];

  return (
    <main className="min-h-screen bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-20 w-96 h-96 border-[45px] border-amber-400 rounded-full" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-amber-400/40 text-amber-300 text-sm font-semibold mb-7">
              <Sparkles size={17} />
              Online Digital Marketing Education
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing Course Online{" "}
              <span className="text-amber-400">In Odisha</span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed max-w-3xl mb-9">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital
              Marketing! Develop modern digital marketing skills through
              comprehensive online learning, practical assignments and
              industry-relevant knowledge.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition shadow-lg"
              >
                Enroll Now <ArrowRight size={19} />
              </a>

              <a
                href="#course-modules"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Course <BookOpen size={19} />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/20">
              {[
                ["Online", "Learning Experience"],
                ["Practical", "Course Activities"],
                ["Career", "Focused Learning"],
              ].map(([title, subtitle]) => (
                <div key={title}>
                  <h3 className="text-xl font-bold text-amber-400">{title}</h3>
                  <p className="text-sm text-blue-100 mt-1">{subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam online digital marketing course"
              className="w-full h-[350px] sm:h-[460px] object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-[#173957] text-white p-6 rounded-2xl shadow-xl max-w-[225px]">
              <Laptop className="text-amber-400 mb-3" size={34} />
              <h3 className="font-bold text-lg">Learn From Anywhere</h3>
              <p className="text-sm text-blue-100 mt-2">
                Explore digital marketing through online learning.
              </p>
            </div>
          </div>

          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              About Eduratnam
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6 leading-tight">
              Empowering Learners Through Digital Education
            </h2>

            <p className="text-slate-600 leading-8 mb-5">
              At Eduratnam, we are passionate about nurturing talent and
              driving success in the dynamic world of digital marketing. We
              understand that the digital landscape is constantly evolving,
              and learners need relevant knowledge and practical skills to
              stay competitive.
            </p>

            <p className="text-slate-600 leading-8 mb-6">
              Our online digital marketing course combines theoretical
              concepts with practical applications to help students,
              professionals and entrepreneurs understand how digital
              marketing works in real-world situations.
            </p>

            <div className="space-y-3">
              {[
                "Comprehensive online learning",
                "Practical and industry-relevant curriculum",
                "Interactive learning opportunities",
                "Focus on professional skill development",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-amber-500 shrink-0" size={21} />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              The Eduratnam Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Why Choose Eduratnam?
            </h2>
            <p className="text-slate-600 leading-7">
              Discover a flexible online learning experience that combines
              expert guidance, practical knowledge and career-oriented support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 bg-[#173957] rounded-2xl flex items-center justify-center mb-5">
                    <Icon className="text-amber-400" size={27} />
                  </div>

                  <span className="text-amber-600 font-bold text-sm">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-[#173957] mt-2 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSE INTRODUCTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Unlock Your Full Potential
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Our Digital Marketing Course Online In Odisha
            </h2>

            <p className="text-slate-600 leading-8">
              Explore a comprehensive learning journey covering essential
              digital marketing modules, practical assignments and interactive
              activities designed to help you understand the online marketing
              ecosystem.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="course-modules">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.number}
                  className="group bg-white rounded-2xl border border-slate-200 p-7 hover:border-amber-400 hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center group-hover:bg-[#173957] transition">
                      <Icon
                        className="text-[#173957] group-hover:text-amber-400 transition"
                        size={27}
                      />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      {module.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173957] mb-3">
                    {module.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-7 mb-5">
                    {module.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    {module.topics.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-amber-500 shrink-0"
                        />
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONLINE LEARNING CTA */}
      <section className="py-20 bg-[#102e48] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              Learn Without Boundaries
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-6 leading-tight">
              Build Your Digital Skills From Anywhere
            </h2>

            <p className="text-blue-100 leading-8 mb-7">
              Online learning gives you the opportunity to explore digital
              marketing concepts from your preferred location. Develop your
              knowledge through course materials, practical activities and
              available interactive sessions.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-400 text-[#173957] font-bold px-7 py-4 rounded-xl hover:bg-amber-300 transition"
            >
              Get Course Details <ArrowRight size={19} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: Laptop, title: "Online Access" },
              { icon: Clock, title: "Flexible Learning" },
              { icon: Users, title: "Interactive Sessions" },
              { icon: FolderKanban, title: "Practical Projects" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-7 text-center hover:bg-white/10 transition"
                >
                  <Icon className="text-amber-400 mx-auto mb-4" size={34} />
                  <h3 className="font-bold">{item.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Experience The Difference
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              What Sets Eduratnam Apart?
            </h2>

            <p className="text-slate-600 leading-8">
              Our approach goes beyond traditional learning. We focus on
              practical understanding, learner support and relevant digital
              marketing knowledge.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-lg transition"
                >
                  <div className="w-13 h-13 w-14 h-14 rounded-xl bg-[#173957] flex items-center justify-center mb-5">
                    <Icon className="text-amber-400" size={26} />
                  </div>

                  <span className="text-amber-600 font-bold text-sm">
                    0{index + 1}
                  </span>

                  <h3 className="font-bold text-[#173957] text-lg mt-2 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING OUTCOMES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Learning Outcomes
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6">
              Develop Knowledge That Moves You Forward
            </h2>

            <p className="text-slate-600 leading-8 mb-7">
              Through structured course modules and practical learning
              activities, you can build a stronger understanding of digital
              marketing and its role in modern business growth.
            </p>

            <div className="space-y-4">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-amber-500 shrink-0 mt-1"
                    size={21}
                  />
                  <span className="text-slate-700 leading-7">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 sm:p-10">
            <div className="w-16 h-16 bg-[#173957] rounded-2xl flex items-center justify-center mb-7">
              <Target className="text-amber-400" size={34} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173957] mb-5">
              Turn Your Learning Into Practical Skills
            </h3>

            <p className="text-slate-600 leading-8 mb-7">
              Understand how different digital marketing channels work
              together. Explore strategies, analyze campaign performance and
              apply your knowledge through practical activities.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] text-white font-bold px-7 py-4 rounded-xl hover:bg-[#102e48] transition"
            >
              Start Learning <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* CERTIFICATION SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sm:p-12 grid md:grid-cols-[auto_1fr] gap-8 items-center">
            <div className="w-20 h-20 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Award className="text-[#173957]" size={42} />
            </div>

            <div>
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
                Recognition of Learning
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173957] mt-3 mb-4">
                Complete Your Course With Confidence
              </h2>

              <p className="text-slate-600 leading-8">
                Upon successful completion, learners can receive an Eduratnam
                course-completion certificate, subject to the course
                requirements. Use your learning experience and practical work
                to demonstrate your developing digital marketing knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#173957] py-20 text-white">
        <div className="absolute -right-20 -bottom-32 w-96 h-96 rounded-full border-[45px] border-white/5" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-amber-300 text-sm font-semibold mb-7">
            <Zap size={17} />
            Your Digital Journey Starts Here
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6">
            Shape Your Future With{" "}
            <span className="text-amber-400">Digital Marketing</span>
          </h2>

          <p className="text-blue-100 text-lg leading-8 mb-9 max-w-3xl mx-auto">
            Join Eduratnam's Digital Marketing Course Online in Odisha and
            explore a learning experience built around practical knowledge,
            digital skills and professional development.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold px-9 py-4 rounded-xl transition shadow-xl"
          >
            Enquire Now <ArrowRight size={20} />
          </a>

          <p className="text-sm text-blue-200 mt-6">
            Eduratnam – Where Excellence Meets Innovation!
          </p>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineOdisha;
