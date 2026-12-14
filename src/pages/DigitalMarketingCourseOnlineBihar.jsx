
import React from "react";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  Search,
  Share2,
  Mail,
  PenTool,
  MousePointerClick,
  BarChart3,
  Smartphone,
  Briefcase,
  Laptop,
  Target,
  CheckCircle2,
  Globe,
  Lightbulb,
  MessageCircle,
  Headphones,
  Clock,
  Rocket,
  Network,
  TrendingUp,
  BadgeCheck,
  Video,
  HeartHandshake,
  BookMarked,
  Sparkles,
} from "lucide-react";

const DigitalMarketingCourseOnlineBihar = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      desc: "Learn from industry professionals with practical experience and valuable insights into the digital marketing landscape.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      desc: "Explore SEO, social media marketing, content marketing, email marketing and other essential digital marketing topics.",
    },
    {
      icon: MessageCircle,
      title: "Interactive Learning Environment",
      desc: "Participate in live sessions, discussions and collaborative learning activities with fellow students.",
    },
    {
      icon: Target,
      title: "Industry-Relevant Projects",
      desc: "Apply your knowledge through practical assignments and projects inspired by real-world marketing challenges.",
    },
    {
      icon: Briefcase,
      title: "Placement Assistance",
      desc: "Receive career guidance and placement assistance to explore professional opportunities in digital marketing.",
    },
    {
      icon: Clock,
      title: "Flexibility and Convenience",
      desc: "Learn from home and access learning materials according to your schedule and learning pace.",
    },
  ];

  const modules = [
    {
      icon: Lightbulb,
      number: "01",
      title: "Introduction to Digital Marketing",
      desc: "Understand the fundamentals of digital marketing, its evolution, important terminology and the strategies that drive online success.",
      topics: ["Digital Marketing Basics", "Marketing Channels", "Online Strategies"],
    },
    {
      icon: Search,
      number: "02",
      title: "Search Engine Optimization (SEO)",
      desc: "Learn keyword research, on-page SEO, off-page optimization and techniques that help improve website visibility and organic traffic.",
      topics: ["Keyword Research", "On-Page SEO", "Off-Page SEO"],
    },
    {
      icon: Share2,
      number: "03",
      title: "Social Media Marketing (SMM)",
      desc: "Explore content creation, community management, brand awareness and social media advertising strategies.",
      topics: ["Content Creation", "Social Campaigns", "Audience Engagement"],
    },
    {
      icon: Mail,
      number: "04",
      title: "Email Marketing",
      desc: "Discover how to create effective email campaigns, improve conversions and build meaningful relationships with subscribers.",
      topics: ["Email Campaigns", "Email Content", "Subscriber Engagement"],
    },
    {
      icon: PenTool,
      number: "05",
      title: "Content Marketing",
      desc: "Develop content creation and distribution strategies through engaging blogs, articles and other digital formats.",
      topics: ["Content Strategy", "Blog Writing", "Content Distribution"],
    },
    {
      icon: MousePointerClick,
      number: "06",
      title: "Pay-Per-Click (PPC) Advertising",
      desc: "Understand paid advertising, campaign creation, strategic bidding and ad optimization across Google Ads and social platforms.",
      topics: ["Google Ads", "PPC Campaigns", "Ad Optimization"],
    },
    {
      icon: BarChart3,
      number: "07",
      title: "Analytics and Data Insights",
      desc: "Understand analytics tools, measure campaign performance and use data to make informed marketing decisions.",
      topics: ["Performance Tracking", "KPIs", "Data Analysis"],
    },
    {
      icon: Smartphone,
      number: "08",
      title: "Mobile Marketing",
      desc: "Explore mobile-friendly content and strategies for reaching, engaging and connecting with mobile audiences.",
      topics: ["Mobile Content", "Mobile Campaigns", "User Experience"],
    },
    {
      icon: Briefcase,
      number: "09",
      title: "Practical Assignments and Projects",
      desc: "Apply your knowledge through hands-on assignments and projects that simulate real-world digital marketing situations.",
      topics: ["Practical Exercises", "Live Projects", "Case Studies"],
    },
    {
      icon: Video,
      number: "10",
      title: "Interactive Learning Experience",
      desc: "Participate in live sessions, discussions and Q&A activities with instructors and fellow learners.",
      topics: ["Live Sessions", "Group Discussions", "Q&A"],
    },
    {
      icon: Award,
      number: "11",
      title: "Certification",
      desc: "Receive a course completion certificate from Eduratnam, subject to successful completion of the course requirements.",
      topics: ["Course Completion", "Skill Recognition", "Learning Achievement"],
    },
  ];

  const advantages = [
    {
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      desc: "Our curriculum combines theoretical knowledge with practical learning and is designed to reflect current digital marketing trends and practices.",
    },
    {
      icon: GraduationCap,
      title: "Expert Faculty with Real-World Experience",
      desc: "Learn from experienced professionals who share practical knowledge, industry insights and useful marketing techniques.",
    },
    {
      icon: Briefcase,
      title: "Practical Application through Real Projects",
      desc: "Work on practical projects that help you apply your knowledge and develop experience for your professional portfolio.",
    },
    {
      icon: Users,
      title: "Interactive Learning Environment",
      desc: "Participate in live sessions, group discussions and Q&A activities in a collaborative learning environment.",
    },
    {
      icon: HeartHandshake,
      title: "Personalized Attention and Support",
      desc: "Get learning assistance, guidance and support to help you understand concepts and complete practical assignments.",
    },
    {
      icon: Network,
      title: "Industry Connections and Placement Assistance",
      desc: "Explore career guidance and placement assistance to help you discover potential professional opportunities.",
    },
    {
      icon: Clock,
      title: "Flexibility and Convenience",
      desc: "Access available course materials and organize your learning according to your personal and professional schedule.",
    },
    {
      icon: BookMarked,
      title: "Continuous Learning and Alumni Community",
      desc: "Stay connected with the Eduratnam learning community and explore additional learning resources and networking opportunities.",
    },
  ];

  const outcomes = [
    "Understand digital marketing fundamentals",
    "Develop SEO and keyword research skills",
    "Create social media marketing strategies",
    "Understand paid advertising campaigns",
    "Build content and email marketing skills",
    "Analyze marketing performance data",
    "Work on practical digital marketing projects",
    "Explore professional career opportunities",
  ];

  return (
    <main className="min-h-screen bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-20 w-96 h-96 border-[55px] border-white/5 rounded-full" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 border-[55px] border-amber-400/10 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-amber-300 px-4 py-2 rounded-full text-sm font-bold mb-7">
              <GraduationCap size={18} />
              EDURATNAM ONLINE LEARNING
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing
              <span className="block text-amber-400">
                Course Online in Bihar
              </span>
            </h1>

            <p className="text-lg text-slate-200 leading-8 mb-8 max-w-xl">
              Welcome to Eduratnam – Your Gateway to Excellence in
              Digital Marketing! Build practical skills, explore
              industry-relevant strategies and prepare yourself for
              opportunities in the evolving digital world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Enroll Now <ArrowRight size={19} />
              </a>

              <a
                href="#course-overview"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Curriculum
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Practical Projects
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Online Learning
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 bg-amber-400/20 blur-3xl rounded-full" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online course"
              className="relative w-full h-[350px] sm:h-[460px] object-cover rounded-3xl shadow-2xl border-4 border-white/10"
            />

            <div className="absolute -bottom-6 left-5 sm:left-8 bg-white text-[#173957] p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <Laptop className="text-amber-600" size={27} />
                </div>
                <div>
                  <p className="font-extrabold text-lg">Learn Online</p>
                  <p className="text-sm text-slate-500">
                    Build Your Digital Future
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              About Eduratnam
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
              Empowering Your Digital Marketing Journey
            </h2>

            <p className="text-slate-600 leading-8 mb-5">
              At Eduratnam, we understand that the digital landscape
              is constantly evolving. To thrive in today's competitive
              market, individuals need to equip themselves with the
              latest skills and knowledge.
            </p>

            <p className="text-slate-600 leading-8 mb-5">
              As a destination for digital marketing course online in
              Bihar, we offer comprehensive and industry-relevant
              training designed to empower aspiring marketers and
              entrepreneurs.
            </p>

            <p className="text-slate-600 leading-8">
              With a commitment to excellence, our curriculum blends
              theory with practical applications, helping learners
              understand concepts and explore how to apply them in
              real-world scenarios.
            </p>
          </div>

          <div className="bg-[#f5f8fb] p-8 sm:p-10 rounded-3xl border border-slate-100">
            <div className="w-14 h-14 bg-[#173957] rounded-2xl flex items-center justify-center mb-6">
              <Target className="text-amber-400" size={28} />
            </div>

            <h3 className="text-2xl font-extrabold text-[#173957] mb-5">
              What Makes Our Learning Different?
            </h3>

            <div className="space-y-5">
              {[
                "Industry-expert faculty",
                "Comprehensive course curriculum",
                "Interactive online sessions",
                "Real-world practical projects",
                "Flexible learning experience",
                "Career and placement guidance",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-amber-600 shrink-0"
                  />
                  <span className="font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 text-[#173957] font-bold hover:text-amber-600 transition"
            >
              Connect With Us <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Why Choose Eduratnam
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              A Learning Experience Designed for Your Success
            </h2>

            <p className="text-slate-600 leading-7">
              Explore an engaging learning environment that combines
              expert instruction, practical experience and career-focused
              support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 bg-[#173957] rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="text-amber-400" size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSE OVERVIEW */}
      <section id="course-overview" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Complete Course Curriculum
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              Our Digital Marketing Course Online in Bihar
            </h2>

            <p className="text-slate-600 leading-8">
              Our comprehensive course includes multiple learning modules,
              each designed to equip you with the knowledge and skills
              required to understand and apply digital marketing
              strategies successfully.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <div
                  key={module.number}
                  className="group bg-white rounded-2xl p-7 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#173957] flex items-center justify-center">
                      <Icon className="text-amber-400" size={27} />
                    </div>

                    <div>
                      <span className="text-amber-600 font-extrabold text-sm">
                        MODULE {module.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#173957] mt-1">
                        {module.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-7 mb-6">
                    {module.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {module.topics.map((topic, index) => (
                      <span
                        key={index}
                        className="text-xs font-semibold bg-[#f1f5f9] text-[#173957] px-3 py-2 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-8 py-4 rounded-xl transition"
            >
              Enquire About Course <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* LEARNING OUTCOMES */}
      <section className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Skills You Can Develop
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
              Build Practical Skills for the Digital World
            </h2>

            <p className="text-slate-600 leading-8 mb-8">
              Explore essential digital marketing concepts and develop
              practical knowledge through structured modules, learning
              activities and project-based exercises.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {outcomes.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-amber-600 shrink-0 mt-1"
                  />
                  <span className="text-slate-700 font-medium leading-6">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#173957] text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full border-[35px] border-white/5" />

            <div className="relative">
              <div className="w-14 h-14 bg-amber-400 rounded-2xl flex items-center justify-center mb-7">
                <TrendingUp className="text-[#173957]" size={29} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold mb-5">
                Learn Today. Grow Tomorrow.
              </h3>

              <p className="text-slate-200 leading-8 mb-8">
                Build your understanding of online marketing, explore
                practical applications and prepare yourself to take
                the next step in your digital marketing journey.
              </p>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#173957] font-bold px-7 py-4 rounded-xl transition"
              >
                Start Your Journey <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              The Eduratnam Difference
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              What Sets Apart Eduratnam's Digital Marketing Course Online in Bihar?
            </h2>

            <p className="text-slate-600 leading-7">
              Our commitment to excellence, innovation and learner
              development goes beyond a traditional course curriculum.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-7 rounded-2xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-13 h-13 w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-5">
                    <Icon className="text-amber-600" size={26} />
                  </div>

                  <h3 className="text-lg font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLACEMENT AND SUPPORT */}
      <section className="py-20 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl p-9 sm:p-14 border border-slate-100 shadow-sm grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Career Development
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
              More Than a Course – A Step Towards Your Career
            </h2>

            <p className="text-slate-600 leading-8 mb-6">
              Eduratnam is committed to supporting learners beyond
              classroom education. Through placement assistance,
              career guidance and practical learning, we aim to help
              students explore opportunities in the digital marketing
              industry.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-7 py-4 rounded-xl transition"
            >
              Explore Opportunities <ArrowRight size={19} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              {
                icon: Briefcase,
                title: "Career Guidance",
                desc: "Explore professional career paths.",
              },
              {
                icon: Users,
                title: "Personal Support",
                desc: "Get learning assistance and guidance.",
              },
              {
                icon: Award,
                title: "Course Certificate",
                desc: "Showcase your course completion.",
              },
              {
                icon: Network,
                title: "Alumni Community",
                desc: "Connect and continue learning.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="bg-[#f5f8fb] p-6 rounded-2xl">
                  <Icon className="text-amber-600 mb-4" size={29} />
                  <h3 className="font-bold text-[#173957] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-6">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-[#102e48] text-white text-center py-24 px-6 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-7">
            <Sparkles className="text-[#102e48]" size={32} />
          </div>

          <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Start Your Success Story
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-6">
            Your Digital Marketing Journey Starts Here!
          </h2>

          <p className="text-slate-200 leading-8 mb-9">
            Embark on your digital marketing journey with Eduratnam,
            where knowledge meets innovation. Enroll now and take
            the next step towards developing skills that can make
            an impact in the digital world.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-9 py-4 rounded-xl transition"
          >
            Enroll Now <ArrowRight size={19} />
          </a>

          <p className="mt-7 text-slate-300 font-medium">
            Eduratnam – Where Excellence Meets Innovation!
          </p>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseOnlineBihar;
