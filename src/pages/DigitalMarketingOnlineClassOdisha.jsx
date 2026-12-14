
import React from "react";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  Monitor,
  Award,
  BriefcaseBusiness,
  Laptop,
  Target,
  Globe,
  Lightbulb,
  Video,
  Brain,
  MessageCircle,
  CheckCircle2,
  Rocket,
  TrendingUp,
  RefreshCw,
  Handshake,
  Network,
  ChartNoAxesCombined,
  ClipboardCheck,
  ShieldCheck,
  BookMarked,
  CalendarDays,
  Sparkles,
  Star,
  BadgeCheck,
  Headphones,
} from "lucide-react";

const DigitalMarketingOnlineClassOdisha = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert-Led Courses",
      desc: "Learn from experienced digital marketing professionals who share industry insights, practical knowledge, and real-world strategies.",
    },
    {
      icon: Video,
      title: "Interactive Learning Environment",
      desc: "Experience engaging online learning through live sessions, case studies, discussions, and practical projects.",
    },
    {
      icon: BookOpen,
      title: "Tailored Curriculum",
      desc: "Explore a carefully structured curriculum covering essential digital marketing concepts for beginners and experienced learners.",
    },
    {
      icon: CalendarDays,
      title: "Flexible Learning Options",
      desc: "Manage your learning journey with flexible class schedules that help you balance professional and personal commitments.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Placement Assistance",
      desc: "Receive career guidance, resume preparation support, interview assistance, and help exploring professional opportunities.",
    },
    {
      icon: Users,
      title: "Community Support",
      desc: "Connect with fellow learners, exchange ideas, collaborate on projects, and grow through a supportive learning community.",
    },
  ];

  const uniqueFeatures = [
    {
      icon: MapPinIcon,
      title: "Local Expertise, Global Perspective",
      desc: "Understand local market requirements while learning digital marketing strategies that can be applied across different industries and geographical markets.",
    },
    {
      icon: Rocket,
      title: "Practical Insights for Real-World Impact",
      desc: "Build practical knowledge through hands-on assignments, real-world projects, case studies, and campaign simulations.",
    },
    {
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      desc: "Learn concepts and techniques aligned with current digital marketing practices, tools, platforms, and industry developments.",
    },
    {
      icon: Target,
      title: "Customized Learning Paths",
      desc: "Follow a learning journey according to your experience, interests, professional goals, and learning requirements.",
    },
    {
      icon: Laptop,
      title: "Technology Integration",
      desc: "Explore digital platforms, online learning tools, and practical technologies that support a modern educational experience.",
    },
    {
      icon: Handshake,
      title: "Personalized Mentorship",
      desc: "Get guidance, constructive feedback, and practical insights from instructors throughout your learning journey.",
    },
    {
      icon: Network,
      title: "Networking Opportunities",
      desc: "Build professional connections with learners, mentors, and other individuals interested in the digital marketing industry.",
    },
  ];

  const approaches = [
    {
      number: "01",
      icon: Laptop,
      title: "Hands-On Learning Experience",
      desc: "We emphasize practical learning so that theoretical knowledge becomes useful professional skills. Work with projects, case studies, and simulations to understand how digital marketing concepts work in real-world situations.",
    },
    {
      number: "02",
      icon: Target,
      title: "Customized Learning Paths",
      desc: "Every learner has different goals. Our learning approach supports beginners who want to understand the fundamentals as well as professionals seeking to strengthen their existing digital marketing knowledge.",
    },
    {
      number: "03",
      icon: BookOpen,
      title: "Industry-Relevant Curriculum",
      desc: "Explore a structured curriculum designed around digital marketing concepts, modern tools, emerging trends, and industry practices.",
    },
    {
      number: "04",
      icon: GraduationCap,
      title: "Expert-Led Instruction",
      desc: "Learn from experienced instructors who bring practical knowledge, professional insights, and guidance into the online learning environment.",
    },
    {
      number: "05",
      icon: Lightbulb,
      title: "Technology-Driven Innovation",
      desc: "Use technology-supported learning methods, online sessions, digital resources, and practical tools to make your learning experience engaging.",
    },
    {
      number: "06",
      icon: ClipboardCheck,
      title: "Continuous Assessment and Feedback",
      desc: "Track your learning progress through assignments, assessments, and constructive feedback that helps you identify areas for improvement.",
    },
    {
      number: "07",
      icon: Users,
      title: "Community Engagement",
      desc: "Connect with fellow learners and mentors, share knowledge, collaborate on projects, and build professional relationships.",
    },
    {
      number: "08",
      icon: BriefcaseBusiness,
      title: "Placement Assistance",
      desc: "Receive career guidance, interview preparation support, and assistance in exploring opportunities in the digital marketing field.",
    },
  ];

  const afterCourseBenefits = [
    {
      number: "01",
      icon: Award,
      title: "Certification of Excellence",
      desc: "Receive an Eduratnam course-completion certificate after successfully completing the applicable course requirements.",
    },
    {
      number: "02",
      icon: BookMarked,
      title: "Course Content Access",
      desc: "Revisit available learning materials and course resources after completion, subject to the access terms of the program.",
    },
    {
      number: "03",
      icon: Users,
      title: "Alumni Community",
      desc: "Stay connected with fellow learners and alumni to exchange ideas, share experiences, and explore networking opportunities.",
    },
    {
      number: "04",
      icon: RefreshCw,
      title: "Continuous Learning Resources",
      desc: "Continue developing your knowledge through available updated resources, learning materials, webinars, and workshops.",
    },
    {
      number: "05",
      icon: BriefcaseBusiness,
      title: "Job Placement Assistance",
      desc: "Get support in exploring career opportunities through available job resources, professional guidance, and industry connections.",
    },
    {
      number: "06",
      icon: MessageCircle,
      title: "Career Guidance and Mentorship",
      desc: "Receive career-related guidance and professional insights to help you plan your next steps in the digital marketing industry.",
    },
    {
      number: "07",
      icon: Star,
      title: "Advanced Learning Opportunities",
      desc: "Explore advanced courses and specialized learning programs to strengthen your expertise in selected areas of digital marketing.",
    },
    {
      number: "08",
      icon: Globe,
      title: "Industry Events and Networking",
      desc: "Explore opportunities to participate in relevant industry events, seminars, and professional networking activities when available.",
    },
  ];

  return (
    <main className="bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute -top-32 -right-20 w-96 h-96 border-[45px] border-white rounded-full" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 border-[45px] border-amber-400 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-amber-300 text-sm font-semibold mb-7">
              <Sparkles size={16} />
              Eduratnam Online Learning
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing
              <span className="block text-amber-400 mt-2">
                Online Class in Odisha
              </span>
            </h1>

            <p className="text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital
              Marketing! Develop valuable digital marketing skills through
              expert-led online learning, practical projects, and flexible
              learning opportunities.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Join Online Class <ArrowRight size={19} />
              </a>

              <a
                href="#learning"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 text-white font-semibold px-7 py-4 rounded-xl transition"
              >
                Explore Learning
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12">
              {[
                ["Expert", "Instruction"],
                ["Flexible", "Learning"],
                ["Career", "Guidance"],
              ].map(([title, subtitle]) => (
                <div key={title} className="border-l-2 border-amber-400 pl-3">
                  <p className="font-bold text-white">{title}</p>
                  <p className="text-sm text-slate-300">{subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 blur-2xl rounded-3xl" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative w-full h-[340px] sm:h-[440px] object-cover rounded-3xl shadow-2xl border border-white/20"
            />

            <div className="absolute -bottom-6 left-5 right-5 sm:left-8 sm:right-auto sm:max-w-xs bg-white text-[#173957] p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <Monitor className="text-amber-600" size={28} />
                </div>
                <div>
                  <p className="font-bold text-lg">Learn From Anywhere</p>
                  <p className="text-sm text-slate-500">
                    Build your digital skills online
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
            About Eduratnam
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Your Trusted Partner in Digital Learning
          </h2>

          <p className="text-lg text-slate-600 leading-8">
            At Eduratnam, we believe in empowering individuals with the
            knowledge and skills needed to thrive in the dynamic world
            of digital marketing. Our mission is to provide comprehensive
            digital marketing online classes in Odisha, helping students,
            professionals, and entrepreneurs understand and harness the
            potential of the digital landscape.
          </p>

          <p className="text-slate-600 leading-8 mt-4">
            We combine expert-led instruction, interactive learning,
            practical assignments, and flexible online education to
            create an engaging learning journey for individuals with
            different experience levels and professional aspirations.
          </p>
        </div>
      </section>

      {/* MAIN FEATURES */}
      <section id="learning" className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Why Choose Eduratnam
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              A Better Way to Learn Digital Marketing Online
            </h2>

            <p className="text-slate-600 leading-7">
              Discover the learning features that make your digital
              marketing education engaging, flexible, practical,
              and career-oriented.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 bg-[#173957] text-amber-400 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={27} />
                  </div>

                  <span className="text-xs font-bold text-amber-600">
                    FEATURE 0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold text-[#173957] mt-2 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 leading-7">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Our Difference
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              What Sets Apart Our Digital Marketing Online Class in Odisha?
            </h2>

            <p className="text-slate-600 leading-7">
              Discover the distinctive features of Eduratnam's online
              learning experience and understand how they support your
              journey toward digital marketing mastery.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {uniqueFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group p-8 rounded-2xl border border-slate-200 hover:bg-[#173957] hover:border-[#173957] hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center group-hover:bg-amber-400 group-hover:text-[#173957] transition">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100 group-hover:text-white/20 transition">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#173957] group-hover:text-white mb-3 transition">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 group-hover:text-slate-200 leading-7 transition">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-20 bg-[#102e48] text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
              Our Approach
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6">
              Nurturing Digital Mastery at Eduratnam
            </h2>

            <p className="text-slate-300 leading-8">
              At Eduratnam, we believe in fostering a holistic learning
              experience that goes beyond conventional education. Our
              approach combines practical experience, expert instruction,
              technology, and continuous guidance to help learners thrive
              in the ever-evolving digital marketing landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {approaches.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="flex gap-5 p-7 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/15 transition"
                >
                  <div className="shrink-0">
                    <div className="w-14 h-14 bg-amber-400 text-[#173957] rounded-xl flex items-center justify-center">
                      <Icon size={26} />
                    </div>

                    <p className="text-center text-xs text-amber-400 font-bold mt-2">
                      {item.number}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-300 leading-7">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Beyond the Classroom
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Unlocking After-Course Benefits
            </h2>

            <p className="text-slate-600 leading-7">
              Completing your online class is an important milestone.
              Continue your learning journey with available resources,
              career guidance, networking, and professional development
              opportunities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {afterCourseBenefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-amber-400 hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-[#173957] text-amber-400 rounded-xl flex items-center justify-center">
                      <Icon size={24} />
                    </div>

                    <span className="font-extrabold text-slate-200 text-2xl">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Your Growth Matters
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6">
              Learn Today, Build Your Digital Future Tomorrow
            </h2>

            <p className="text-slate-600 leading-8 mb-8">
              Whether you want to become a digital marketing professional,
              improve your business knowledge, or explore an entrepreneurial
              opportunity, Eduratnam provides a learning environment
              focused on developing practical knowledge and confidence.
            </p>

            <div className="space-y-5">
              {[
                "Learn from experienced digital marketing instructors.",
                "Develop practical skills through online learning.",
                "Explore industry-relevant concepts and tools.",
                "Get guidance on your learning and career progress.",
                "Connect with a community of digital learners.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="text-amber-500 shrink-0 mt-1"
                  />
                  <span className="font-medium text-[#173957]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-3xl p-8 sm:p-10">
            <div className="w-16 h-16 bg-[#173957] text-amber-400 rounded-2xl flex items-center justify-center mb-7">
              <ChartNoAxesCombined size={32} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173957] mb-5">
              Your Digital Journey Starts Here
            </h3>

            <p className="text-slate-600 leading-8 mb-7">
              Build your digital marketing knowledge through a learning
              experience that combines innovation, expertise, technology,
              and practical application.
            </p>

            <div className="space-y-4">
              {[
                ["Knowledge", "Understand digital marketing fundamentals."],
                ["Experience", "Apply your learning through practical work."],
                ["Growth", "Keep developing your professional skills."],
              ].map(([title, desc], index) => (
                <div key={title} className="bg-white p-4 rounded-xl flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    0{index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#173957]">{title}</h4>
                    <p className="text-sm text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-20 bg-amber-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#173957] text-amber-400 flex items-center justify-center mx-auto mb-7">
            <Users size={32} />
          </div>

          <span className="text-amber-700 uppercase tracking-widest font-bold text-sm">
            Join Eduratnam
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Where Knowledge Meets Innovation
          </h2>

          <p className="text-slate-600 text-lg leading-8 mb-8">
            Become part of a learning community where knowledge sharing,
            collaboration, practical learning, and professional growth
            come together. Connect with fellow learners and explore the
            possibilities of digital marketing.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white px-8 py-4 rounded-xl font-bold transition"
          >
            Connect With Us <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] text-white py-24 px-6">
        <div className="absolute -right-24 -top-24 w-80 h-80 border-[40px] border-white/5 rounded-full" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 bg-amber-400 text-[#173957] rounded-2xl flex items-center justify-center mx-auto mb-7">
            <Rocket size={33} />
          </div>

          <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Start Your Journey
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-7">
            Unlock Your Digital Potential with Eduratnam
          </h2>

          <p className="text-slate-300 text-lg leading-8 max-w-3xl mx-auto mb-10">
            Join Eduratnam's Digital Marketing Online Class in Odisha and
            take the next step toward your professional goals. Experience
            a learning journey where theoretical knowledge transforms
            into practical skills and digital excellence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-extrabold px-9 py-4 rounded-xl transition shadow-lg"
          >
            Enroll Now <ArrowRight size={20} />
          </a>

          <p className="text-slate-400 text-sm mt-7">
            Learn • Innovate • Practice • Succeed
          </p>
        </div>
      </section>

    </main>
  );
};

// Small location icon component
function MapPinIcon(props) {
  return <Globe {...props} />;
}

export default DigitalMarketingOnlineClassOdisha;
