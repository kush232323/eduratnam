
import React from "react";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  Users,
  Target,
  Award,
  BriefcaseBusiness,
  Laptop,
  Search,
  Share2,
  MousePointerClick,
  Mail,
  FileText,
  BarChart3,
  CheckCircle2,
  Lightbulb,
  MapPin,
  MessageCircle,
  Globe,
  TrendingUp,
  Handshake,
  RefreshCw,
  Rocket,
  Building2,
  ChartNoAxesCombined,
  Sparkles,
} from "lucide-react";

const DigitalMarketingTrainingBihar = () => {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      desc: "Learn from experienced industry professionals who share practical knowledge, real-world insights, and modern digital marketing strategies.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      desc: "Explore SEO, social media marketing, PPC advertising, email marketing, content marketing, analytics, and other essential topics.",
    },
    {
      icon: Target,
      title: "Personalized Learning",
      desc: "Follow a learning experience designed to accommodate different learning styles, experience levels, interests, and career goals.",
    },
    {
      icon: Laptop,
      title: "Modern Learning Facilities",
      desc: "Experience a learning environment supported by modern technology, practical resources, and engaging online learning options.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Placement Assistance",
      desc: "Receive career guidance, resume-building support, interview preparation, and assistance in exploring relevant job opportunities.",
    },
  ];

  const courses = [
    {
      number: "01",
      icon: Lightbulb,
      title: "Digital Marketing Fundamentals",
      desc: "Build a strong foundation in digital marketing. Understand the core principles of SEO, social media, email marketing, online advertising, and content creation.",
      tags: ["Digital Basics", "Marketing Strategy"],
    },
    {
      number: "02",
      icon: Search,
      title: "Search Engine Optimization (SEO) Mastery",
      desc: "Understand how search engines work and explore keyword research, on-page optimization, off-page SEO, technical SEO, and SEO tools.",
      tags: ["Keyword Research", "Organic Growth"],
    },
    {
      number: "03",
      icon: Share2,
      title: "Social Media Marketing Strategies",
      desc: "Learn to create social media campaigns, build an online presence, engage audiences, and develop marketing strategies for platforms such as Facebook, Instagram, and LinkedIn.",
      tags: ["Social Campaigns", "Audience Growth"],
    },
    {
      number: "04",
      icon: MousePointerClick,
      title: "PPC Advertising Excellence",
      desc: "Explore paid advertising platforms such as Google Ads and learn campaign planning, keyword selection, ad copywriting, budget management, and performance optimization.",
      tags: ["Google Ads", "Paid Campaigns"],
    },
    {
      number: "05",
      icon: Mail,
      title: "Email Marketing Strategies",
      desc: "Understand email list building, audience segmentation, personalized messaging, campaign creation, and performance analytics.",
      tags: ["Email Campaigns", "Lead Nurturing"],
    },
    {
      number: "06",
      icon: FileText,
      title: "Content Marketing for Impact",
      desc: "Discover how to create meaningful content through blogs, articles, infographics, videos, and storytelling to connect with target audiences.",
      tags: ["Content Strategy", "Brand Building"],
    },
    {
      number: "07",
      icon: BarChart3,
      title: "Analytics and Data-Driven Decisions",
      desc: "Learn web analytics, data interpretation, reporting, user behavior analysis, and campaign measurement to make informed marketing decisions.",
      tags: ["Analytics", "Performance Tracking"],
    },
  ];

  const approach = [
    {
      icon: MapPin,
      title: "Tailored Curriculum for Bihar's Market",
      desc: "Understand the needs of Bihar's business environment through learning activities that explore local businesses, emerging startups, customer behavior, and digital opportunities.",
    },
    {
      icon: MessageCircle,
      title: "Interactive Learning Experience",
      desc: "Participate in discussions, collaborative activities, interactive sessions, and practical exercises that make learning engaging and effective.",
    },
    {
      icon: Building2,
      title: "Industry-Relevant Case Studies",
      desc: "Explore real-world marketing examples and business challenges. Understand how digital strategies can be applied to different industries and business situations.",
    },
    {
      icon: Globe,
      title: "Local Experts, Global Perspectives",
      desc: "Develop an understanding of local market requirements while learning digital marketing strategies and practices used across the global digital ecosystem.",
    },
    {
      icon: Rocket,
      title: "Practical Application of Knowledge",
      desc: "Apply your learning through marketing plans, practical assignments, campaign exercises, and project-based activities.",
    },
    {
      icon: RefreshCw,
      title: "Continuous Learning and Updates",
      desc: "Stay informed about digital marketing trends, new tools, emerging technologies, and changing online marketing practices.",
    },
    {
      icon: Handshake,
      title: "Community Support and Networking",
      desc: "Connect with fellow learners, mentors, and professionals through knowledge-sharing, networking, and collaboration opportunities.",
    },
  ];

  return (
    <main className="bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[45px] border-white" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[45px] border-amber-400" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-amber-300 text-sm font-semibold mb-7">
              <Sparkles size={16} />
              Eduratnam Digital Learning
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing
              <span className="block text-amber-400 mt-2">
                Training in Bihar
              </span>
            </h1>

            <p className="text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
              Unlock the power of digital marketing with Eduratnam.
              Develop practical skills, understand modern marketing
              strategies, and prepare yourself to explore opportunities
              in the ever-evolving digital world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Join Eduratnam <ArrowRight size={19} />
              </a>

              <a
                href="#courses"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 text-white font-semibold px-7 py-4 rounded-xl transition"
              >
                Explore Courses
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-12">
              {[
                ["Expert", "Guidance"],
                ["Practical", "Learning"],
                ["Career", "Support"],
              ].map(([first, second]) => (
                <div key={first} className="border-l-2 border-amber-400 pl-3">
                  <p className="font-bold text-white">{first}</p>
                  <p className="text-sm text-slate-300">{second}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 blur-2xl rounded-3xl" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Digital Marketing Training at Eduratnam"
              className="relative w-full h-[340px] sm:h-[440px] object-cover rounded-3xl shadow-2xl border border-white/20"
            />

            <div className="absolute -bottom-6 left-5 right-5 sm:left-8 sm:right-auto sm:max-w-xs bg-white text-[#173957] p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <GraduationCap className="text-amber-600" size={28} />
                </div>
                <div>
                  <p className="font-bold text-lg">Learn and Grow</p>
                  <p className="text-sm text-slate-500">
                    Build your digital future
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
            Welcome to Eduratnam
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Your Gateway to Excellence in Digital Marketing
          </h2>

          <p className="text-lg text-slate-600 leading-8">
            Unlock the power of digital marketing with Eduratnam, a
            destination for comprehensive and practical digital marketing
            training in Bihar. Our mission is to empower individuals with
            the skills and knowledge needed to thrive in the dynamic world
            of online marketing.
          </p>

          <p className="text-slate-600 leading-8 mt-4">
            In an era where online presence plays an important role for
            businesses and professionals, understanding digital marketing
            has become a valuable professional skill. Eduratnam focuses on
            helping learners understand the art and science of digital
            marketing through structured learning and practical exposure.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              The Eduratnam Advantage
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Why Choose Eduratnam?
            </h2>

            <p className="text-slate-600 leading-7">
              Discover a learning experience built around industry
              knowledge, practical skills, personalized guidance,
              and professional development.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {benefits.map((item, index) => {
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
                    BENEFIT 0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold text-[#173957] mt-2 mb-3">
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

      {/* COURSES SECTION */}
      <section id="courses" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Explore Our Courses
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Digital Marketing Courses at Eduratnam
            </h2>

            <p className="text-slate-600 leading-7">
              Master the art of online excellence with courses designed
              to help beginners and experienced professionals understand
              the latest digital marketing strategies, tools, and techniques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((course) => {
              const Icon = course.icon;

              return (
                <div
                  key={course.number}
                  className="group bg-white border border-slate-200 rounded-2xl p-7 hover:border-amber-400 hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-[#173957] transition">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100 group-hover:text-amber-100 transition">
                      {course.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#173957] mb-4">
                    {course.title}
                  </h3>

                  <p className="text-slate-600 leading-7 mb-6">
                    {course.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold bg-amber-50 text-amber-700 px-3 py-2 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[#173957] font-bold hover:text-amber-600 transition"
                  >
                    Enquire Now <ArrowRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-8 py-4 rounded-xl transition"
            >
              Enroll Today <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* BIHAR FOCUSED APPROACH */}
      <section className="py-20 bg-[#102e48] text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
              Our Training Philosophy
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6">
              Eduratnam's Approach to Digital Marketing Training in Bihar
            </h2>

            <p className="text-slate-300 leading-8">
              At Eduratnam, our commitment goes beyond imparting knowledge.
              We aim to cultivate a learning environment that encourages
              creativity, innovation, practical skills, and professional
              confidence. Our approach connects digital marketing concepts
              with relevant business challenges and opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {approach.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 p-7 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/15 transition"
                >
                  <div className="shrink-0">
                    <div className="w-14 h-14 bg-amber-400 text-[#173957] rounded-xl flex items-center justify-center">
                      <Icon size={26} />
                    </div>

                    <p className="text-center text-xs text-amber-400 font-bold mt-2">
                      0{index + 1}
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

      {/* LEARNING BENEFITS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Your Learning Journey
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6">
              From Digital Marketing Beginner to Confident Professional
            </h2>

            <p className="text-slate-600 leading-8 mb-8">
              Our training approach combines foundational concepts,
              interactive learning, practical exercises, and industry
              insights. Build your understanding step by step and explore
              how digital marketing skills can support your professional
              journey.
            </p>

            <div className="space-y-5">
              {[
                "Understand essential digital marketing concepts.",
                "Explore SEO, social media, PPC, and content strategies.",
                "Develop practical campaign planning skills.",
                "Learn to interpret marketing data and performance.",
                "Build confidence through project-based learning.",
                "Receive guidance for professional development.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="text-amber-500 shrink-0 mt-1"
                  />
                  <span className="text-[#173957] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-3xl p-8 sm:p-10">
            <div className="bg-[#173957] w-16 h-16 rounded-2xl flex items-center justify-center text-amber-400 mb-7">
              <ChartNoAxesCombined size={32} />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173957] mb-5">
              Learn. Apply. Improve.
            </h3>

            <p className="text-slate-600 leading-8 mb-7">
              Digital marketing is a combination of creativity, technology,
              communication, and analytical thinking. Develop an understanding
              of how these elements work together to create meaningful
              online experiences and business results.
            </p>

            <div className="space-y-4">
              {[
                ["Learn", "Understand concepts and strategies."],
                ["Apply", "Practice with projects and activities."],
                ["Improve", "Analyze outcomes and refine your skills."],
              ].map(([title, desc], index) => (
                <div
                  key={title}
                  className="flex gap-4 items-center bg-white p-4 rounded-xl"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold">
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

      {/* COMMUNITY SECTION */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#173957] text-amber-400 flex items-center justify-center mx-auto mb-7">
            <Users size={32} />
          </div>

          <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
            Grow Together
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Join the Eduratnam Learning Community
          </h2>

          <p className="text-slate-600 text-lg leading-8 mb-6">
            Connect with a community of learners, mentors, and professionals
            who share an interest in digital marketing. Discover opportunities
            for networking, collaboration, knowledge-sharing, and continuous
            learning.
          </p>

          <p className="text-slate-600 leading-8 mb-9">
            Whether you want to enhance your existing skills or begin a
            new professional journey, Eduratnam provides a learning
            environment focused on knowledge, practical experience,
            and personal development.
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
            Your Future Starts Here
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-7">
            Start Your Digital Marketing Journey with Eduratnam
          </h2>

          <p className="text-slate-300 text-lg leading-8 max-w-3xl mx-auto mb-10">
            Don't just follow trends - learn how to understand and use them.
            Choose Eduratnam for digital marketing training that focuses
            on practical knowledge, professional growth, and future-ready
            skills. Your success in the digital realm begins here!
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-extrabold px-9 py-4 rounded-xl transition shadow-lg"
          >
            Enroll Now <ArrowRight size={20} />
          </a>

          <p className="text-slate-400 text-sm mt-7">
            Learn • Practice • Innovate • Succeed
          </p>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingTrainingBihar;
