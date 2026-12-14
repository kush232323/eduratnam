
import React from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Award,
  Users,
  Target,
  Lightbulb,
  Laptop,
  Search,
  Share2,
  BarChart3,
  PenTool,
  BriefcaseBusiness,
  Building2,
  FileText,
  MessageCircle,
  Handshake,
  Video,
  Clock,
  CheckCircle2,
  TrendingUp,
  Globe,
  Headphones,
  Network,
  Sparkles,
  MonitorPlay,
  ClipboardCheck,
  Rocket,
  ShieldCheck,
  ChartNoAxesCombined,
} from "lucide-react";

const BestOnlineDigitalMarketingCoursesBihar = () => {
  const reasons = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description:
        "Learn from experienced digital marketing professionals who share industry insights, practical knowledge and real-world marketing strategies.",
    },
    {
      icon: BookOpen,
      title: "Cutting-Edge Curriculum",
      description:
        "Explore SEO, social media marketing, content marketing, analytics and other essential topics through relevant learning modules.",
    },
    {
      icon: Video,
      title: "Interactive Learning",
      description:
        "Engage with online learning materials, video lessons, quizzes, discussions and practical learning activities.",
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description:
        "Learn at your own pace and explore online learning opportunities that fit your schedule and commitments.",
    },
    {
      icon: Award,
      title: "Course Certification",
      description:
        "Receive an Eduratnam course-completion certificate after successfully completing the applicable course requirements.",
    },
    {
      icon: Users,
      title: "Supportive Learning",
      description:
        "Get guidance and support throughout your learning journey, whether you are a beginner or an experienced professional.",
    },
  ];

  const courseTopics = [
    {
      icon: Search,
      title: "Search Engine Optimization",
      description:
        "Understand keyword research, on-page optimization, off-page SEO and strategies for improving organic search visibility.",
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description:
        "Learn to create social media strategies, engage audiences and develop effective promotional campaigns.",
    },
    {
      icon: PenTool,
      title: "Content Marketing",
      description:
        "Explore content planning, content creation and distribution techniques to attract and engage target audiences.",
    },
    {
      icon: BarChart3,
      title: "Analytics and Data Insights",
      description:
        "Understand website performance, campaign measurement and data-driven marketing decisions.",
    },
    {
      icon: Laptop,
      title: "Digital Marketing Fundamentals",
      description:
        "Build a foundation in digital marketing concepts, online channels, marketing terminology and business strategies.",
    },
    {
      icon: Target,
      title: "Practical Marketing Projects",
      description:
        "Apply your knowledge through assignments and practical projects based on digital marketing scenarios.",
    },
  ];

  const careerServices = [
    {
      icon: UserRoundCheckIcon,
      title: "Dedicated Career Guidance",
      description:
        "Explore career guidance and personalized support to understand job opportunities and professional development paths.",
    },
    {
      icon: Network,
      title: "Industry Connections",
      description:
        "Learn about relevant industry opportunities and professional networking through available connections and activities.",
    },
    {
      icon: FileText,
      title: "Resume Building",
      description:
        "Improve your professional profile with resume guidance and support in presenting your digital marketing skills.",
    },
    {
      icon: MessageCircle,
      title: "Interview Preparation",
      description:
        "Build interview confidence through preparation guidance, communication practice and common interview topics.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Job Opportunity Guidance",
      description:
        "Explore relevant digital marketing job openings and understand how to identify roles aligned with your skills.",
    },
    {
      icon: Rocket,
      title: "Internship Guidance",
      description:
        "Understand internship opportunities that can help you gain practical exposure and workplace experience.",
    },
    {
      icon: TrendingUp,
      title: "Ongoing Career Support",
      description:
        "Continue developing your professional skills with career guidance and relevant learning support after course completion.",
    },
  ];

  const approach = [
    {
      number: "01",
      icon: BookOpen,
      title: "Foundational Knowledge",
      subtitle: "Course Design Excellence",
      description:
        "Build a strong foundation in digital marketing, starting with fundamental principles and progressing towards advanced concepts.",
    },
    {
      number: "02",
      icon: Target,
      title: "Specialized Tracks",
      subtitle: "Customized Learning Paths",
      description:
        "Explore focused learning areas such as SEO, social media marketing and analytics according to your interests and goals.",
    },
    {
      number: "03",
      icon: MonitorPlay,
      title: "Interactive Learning",
      subtitle: "Engaging Multimedia Content",
      description:
        "Learn through engaging video lessons, interactive quizzes, case studies and online learning activities.",
    },
    {
      number: "04",
      icon: Laptop,
      title: "Practical Application",
      subtitle: "Hands-On Projects",
      description:
        "Apply theoretical concepts through practical assignments and projects inspired by real-world marketing scenarios.",
    },
    {
      number: "05",
      icon: TrendingUp,
      title: "Industry-Relevant Skills",
      subtitle: "Stay Current with Trends",
      description:
        "Explore changing digital marketing practices, tools and strategies through relevant learning resources.",
    },
    {
      number: "06",
      icon: GraduationCap,
      title: "Expert-Led Instruction",
      subtitle: "Learn from Professionals",
      description:
        "Develop your understanding with guidance and practical insights from experienced digital marketing professionals.",
    },
    {
      number: "07",
      icon: Clock,
      title: "Flexibility and Convenience",
      subtitle: "Learn at Your Own Pace",
      description:
        "Manage your learning journey with flexible online access and a schedule that suits your lifestyle.",
    },
    {
      number: "08",
      icon: Headphones,
      title: "Personalized Support",
      subtitle: "Guidance Every Step of the Way",
      description:
        "Get assistance with learning concepts, practical assignments and questions throughout your educational journey.",
    },
    {
      number: "09",
      icon: BriefcaseBusiness,
      title: "Placement Support",
      subtitle: "Transition to Professional Life",
      description:
        "Explore career guidance, resume-building support, interview preparation and available internship opportunities.",
    },
  ];

  function UserRoundCheckIcon(props) {
    return <Users {...props} />;
  }

  return (
    <main className="min-h-screen bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-28 -right-20 w-96 h-96 rounded-full border-[45px] border-amber-400" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-blue-400 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-white/10 px-4 py-2 text-sm text-amber-300 mb-7">
              <Sparkles size={17} />
              Online Digital Marketing Education
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Best Online Digital Marketing Courses{" "}
              <span className="text-amber-400">In Bihar</span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed max-w-3xl mb-9">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital
              Marketing! Discover online learning opportunities designed to
              develop practical skills, industry knowledge and confidence in
              the evolving digital world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition shadow-lg"
              >
                Explore Courses <ArrowRight size={19} />
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                View Course Topics <BookOpen size={19} />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/20">
              {[
                ["Online", "Learning Experience"],
                ["Practical", "Skill Development"],
                ["Career", "Focused Guidance"],
              ].map(([heading, sub]) => (
                <div key={heading}>
                  <h3 className="text-xl font-bold text-amber-400">{heading}</h3>
                  <p className="text-sm text-blue-100 mt-1">{sub}</p>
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
              alt="Eduratnam online digital marketing courses"
              className="w-full h-[350px] sm:h-[460px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-[#173957] text-white p-6 rounded-2xl shadow-xl max-w-[225px]">
              <GraduationCap className="text-amber-400 mb-3" size={34} />
              <h3 className="font-bold text-lg">Learn. Practice. Grow.</h3>
              <p className="text-sm text-blue-100 mt-2">
                Develop your digital marketing knowledge with Eduratnam.
              </p>
            </div>
          </div>

          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              About Eduratnam
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6 leading-tight">
              Empowering Bihar Through Digital Marketing Education
            </h2>

            <p className="text-slate-600 leading-8 mb-5">
              At Eduratnam, our mission is to equip aspiring digital marketers
              with the knowledge and skills needed to navigate the digital
              world successfully. We understand the importance of staying
              competitive in a rapidly changing online business environment.
            </p>

            <p className="text-slate-600 leading-8 mb-6">
              Our online digital marketing courses are designed to introduce
              learners to modern marketing strategies, emerging technologies
              and practical techniques that support professional development.
            </p>

            <div className="space-y-3">
              {[
                "Quality digital marketing education",
                "Updated and relevant learning content",
                "Practical and interactive activities",
                "Support for learners at different skill levels",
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
              Discover an online learning experience that combines professional
              guidance, interactive education, flexible access and practical
              skill development.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#173957] flex items-center justify-center mb-5">
                    <Icon className="text-amber-400" size={27} />
                  </div>

                  <span className="text-amber-600 font-bold text-sm">
                    0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-[#173957] mt-2 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION STATEMENT */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-[#173957] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
            <div className="absolute -right-16 -top-20 w-72 h-72 border-[35px] border-white/5 rounded-full" />

            <div className="relative grid md:grid-cols-[auto_1fr] gap-8 items-start">
              <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center">
                <Target className="text-[#173957]" size={34} />
              </div>

              <div>
                <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
                  Our Mission
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-5">
                  Making Digital Marketing Education Accessible
                </h2>

                <p className="text-blue-100 leading-8">
                  Eduratnam is committed to fostering a learning environment
                  that encourages excellence, innovation and growth. Whether
                  you are a marketing professional looking to upskill or a
                  newcomer exploring the digital industry, our learning
                  approach aims to support your educational journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE TOPICS */}
      <section id="courses" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Explore Digital Skills
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              What Will You Learn?
            </h2>

            <p className="text-slate-600 leading-8">
              Explore important areas of digital marketing and understand how
              different online channels work together to support business
              growth and customer engagement.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseTopics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-7 border border-slate-100 hover:border-amber-400 hover:shadow-xl transition"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center">
                      <Icon className="text-[#173957]" size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-7 py-4 rounded-xl transition"
            >
              Get Course Information <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* WHY THESE COURSES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Learn With Purpose
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6">
              Unleash Your Potential With Online Learning
            </h2>

            <p className="text-slate-600 leading-8 mb-7">
              Our learning approach focuses on building a strong understanding
              of digital marketing through relevant concepts, expert guidance
              and practical activities. Develop the confidence to explore
              digital marketing opportunities in different industries.
            </p>

            <div className="space-y-4">
              {[
                "Understand the fundamentals of online marketing.",
                "Explore SEO and social media marketing.",
                "Develop content and campaign planning skills.",
                "Understand analytics and performance measurement.",
                "Apply learning through practical projects.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={21} />
                  <span className="text-slate-700 leading-7">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-3xl border border-amber-100 p-8 sm:p-10">
            <div className="w-16 h-16 bg-[#173957] rounded-2xl flex items-center justify-center mb-7">
              <ChartNoAxesCombined className="text-amber-400" size={34} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173957] mb-5">
              Learn Skills That Matter in the Digital World
            </h3>

            <p className="text-slate-600 leading-8 mb-8">
              Explore different digital marketing channels, understand
              audience behavior and learn how businesses use online platforms
              to communicate, promote and grow.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] text-white font-bold px-7 py-4 rounded-xl hover:bg-[#102e48] transition"
            >
              Start Your Journey <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* PLACEMENT ASSISTANCE */}
      <section className="py-20 bg-[#102e48] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              Career Development
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-5">
              Unlock Career Opportunities With Eduratnam
            </h2>

            <p className="text-blue-100 leading-8">
              Learning digital marketing is an important step towards
              professional growth. Explore career-oriented guidance and
              support designed to help you prepare for the employment journey.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerServices.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition"
                >
                  <div className="flex justify-between items-center mb-5">
                    <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center">
                      <Icon className="text-[#173957]" size={25} />
                    </div>

                    <span className="text-2xl font-extrabold text-white/20">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg mb-3">{item.title}</h3>

                  <p className="text-sm text-blue-100 leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#173957] font-bold px-8 py-4 rounded-xl transition"
            >
              Explore Career Support <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* STRUCTURED APPROACH */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Our Learning Methodology
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Our Structured Approach to Learning
            </h2>

            <p className="text-slate-600 leading-8">
              Our structured methodology combines foundational knowledge,
              interactive education, practical learning and career development
              support to create a comprehensive learning experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-[#173957] rounded-2xl flex items-center justify-center">
                      <Icon className="text-amber-400" size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173957] mb-1">
                    {item.title}
                  </h3>

                  <p className="text-amber-600 text-sm font-semibold mb-3">
                    {item.subtitle}
                  </p>

                  <p className="text-sm text-slate-600 leading-7">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 sm:p-12">
            <div className="grid md:grid-cols-[auto_1fr] gap-7 items-start">
              <div className="w-16 h-16 rounded-2xl bg-[#173957] flex items-center justify-center">
                <ShieldCheck className="text-amber-400" size={34} />
              </div>

              <div>
                <span className="text-amber-700 uppercase tracking-widest font-bold text-sm">
                  Our Commitment
                </span>

                <h2 className="text-3xl font-extrabold text-[#173957] mt-3 mb-5">
                  Your Growth Is Our Priority
                </h2>

                <p className="text-slate-600 leading-8 mb-4">
                  Eduratnam is dedicated to creating a learning environment
                  that encourages knowledge, creativity, innovation and
                  continuous improvement. We aim to support learners at
                  different stages of their digital marketing journey.
                </p>

                <p className="text-slate-600 leading-8">
                  Join our learning community, develop your understanding of
                  digital marketing and take meaningful steps towards your
                  academic and professional goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#173957] py-20 text-white">
        <div className="absolute -right-20 -bottom-32 w-96 h-96 rounded-full border-[45px] border-white/5" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-amber-300 text-sm font-semibold mb-7">
            <Sparkles size={17} />
            Your Success Story Starts Here
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6">
            Become a Part of the{" "}
            <span className="text-amber-400">Digital Future</span>
          </h2>

          <p className="text-blue-100 text-lg leading-8 mb-9 max-w-3xl mx-auto">
            Choose Eduratnam's online digital marketing courses in Bihar and
            begin developing the skills, practical knowledge and confidence
            needed to explore the digital marketing industry.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold px-9 py-4 rounded-xl transition shadow-xl"
          >
            Enquire Now <ArrowRight size={20} />
          </a>

          <p className="text-sm text-blue-200 mt-6">
            Eduratnam – Where Innovation Meets Education!
          </p>
        </div>
      </section>
    </main>
  );
};

export default BestOnlineDigitalMarketingCoursesBihar;
