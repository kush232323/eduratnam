
import React from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Award,
  BriefcaseBusiness,
  Laptop,
  Lightbulb,
  Target,
  TrendingUp,
  Search,
  CheckCircle2,
  MessageCircle,
  Compass,
  Layers,
  Brain,
  Monitor,
  Rocket,
  ShieldCheck,
  ChartNoAxesCombined,
  Handshake,
  RefreshCw,
  Star,
} from "lucide-react";

const DigitalMarketingClassesOdisha = () => {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      desc: "Learn from experienced digital marketing professionals who share practical knowledge, industry insights, and proven strategies.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      desc: "Explore SEO, social media marketing, content marketing, email marketing, analytics, and other essential digital marketing skills.",
    },
    {
      icon: Laptop,
      title: "Hands-On Learning",
      desc: "Develop practical skills through live projects, case studies, campaign exercises, and real-world learning activities.",
    },
    {
      icon: Award,
      title: "Course Certification",
      desc: "Receive an Eduratnam course-completion certificate after successfully completing the course requirements.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Career Support",
      desc: "Get guidance with resume preparation, interview practice, career planning, and available placement assistance.",
    },
    {
      icon: Users,
      title: "Flexible Learning",
      desc: "Choose suitable learning options, including classroom sessions, online classes, or a blended learning format.",
    },
    {
      icon: Monitor,
      title: "Modern Learning Environment",
      desc: "Learn with practical digital marketing tools, updated resources, and an environment designed for skill development.",
    },
  ];

  const approach = [
    {
      number: "01",
      icon: Target,
      title: "Practical Application Over Theory",
      desc: "Learn by doing through real-world projects, case studies, campaign exercises, and practical assignments. Develop skills that you can apply in professional environments.",
    },
    {
      number: "02",
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      desc: "Study an updated curriculum covering modern digital marketing trends, tools, techniques, and best practices to prepare for industry requirements.",
    },
    {
      number: "03",
      icon: Compass,
      title: "Personalized Learning Paths",
      desc: "Follow a learning journey that matches your experience, interests, and career goals. Build your knowledge step by step, whether you are a beginner or a professional.",
    },
    {
      number: "04",
      icon: Handshake,
      title: "Mentorship and Guidance",
      desc: "Get guidance from experienced instructors on practical strategies, industry developments, professional growth, and career opportunities.",
    },
    {
      number: "05",
      icon: RefreshCw,
      title: "Continuous Learning Culture",
      desc: "Stay connected with updated learning resources, webinars, and knowledge-sharing opportunities to keep developing your digital marketing skills.",
    },
    {
      number: "06",
      icon: Layers,
      title: "Practical Tools and Resources",
      desc: "Get familiar with digital marketing platforms, SEO tools, social media resources, advertising dashboards, and analytics technologies.",
    },
    {
      number: "07",
      icon: ChartNoAxesCombined,
      title: "Outcome-Oriented Focus",
      desc: "Develop practical capabilities that support your career advancement, freelance opportunities, business growth, and professional goals.",
    },
  ];

  const uniqueFeatures = [
    {
      icon: BookOpen,
      title: "In-Depth Learning Modules",
      desc: "Build a strong foundation in SEO, content strategy, social media marketing, paid advertising, email marketing, and analytics.",
    },
    {
      icon: Rocket,
      title: "Hands-On Projects",
      desc: "Apply your knowledge to practical scenarios, create digital campaigns, analyze performance, and develop marketing strategies.",
    },
    {
      icon: Users,
      title: "Industry Insights",
      desc: "Learn from experienced instructors and understand the latest developments, professional practices, and digital marketing trends.",
    },
    {
      icon: Brain,
      title: "Personalized Learning",
      desc: "Explore learning options according to your experience level and professional aspirations.",
    },
    {
      icon: MessageCircle,
      title: "Mentorship Support",
      desc: "Receive guidance on learning progress, career development, and practical challenges throughout your journey.",
    },
    {
      icon: Star,
      title: "Continuous Development",
      desc: "Keep improving your knowledge with learning resources, updated content, and opportunities to connect with other learners.",
    },
  ];

  const visionPoints = [
    "Empower learners with practical digital marketing knowledge.",
    "Encourage innovation, creativity, and professional growth.",
    "Develop a community of confident digital professionals.",
    "Help individuals and businesses explore digital opportunities.",
  ];

  const highlights = [
    "Search Engine Optimization (SEO)",
    "Social Media Marketing",
    "Content Marketing",
    "Email Marketing",
    "Pay-Per-Click Advertising",
    "Digital Marketing Analytics",
    "Practical Projects and Campaigns",
  ];

  return (
    <main className="bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[40px] border-amber-400" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-amber-300 text-sm font-semibold mb-7">
              <Star size={16} />
              Eduratnam - Digital Learning Excellence
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing Classes
              <span className="block text-amber-400 mt-2">in Odisha</span>
            </h1>

            <p className="text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
              Unlock the power of digital marketing with Eduratnam.
              Develop practical skills, learn modern marketing strategies,
              and prepare yourself for opportunities in the digital world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Enroll Today <ArrowRight size={19} />
              </a>

              <a
                href="#course-benefits"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 text-white font-semibold px-7 py-4 rounded-xl transition"
              >
                Explore Course
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-12">
              {[
                ["Practical", "Learning"],
                ["Expert", "Guidance"],
                ["Career", "Support"],
              ].map(([a, b]) => (
                <div key={a} className="border-l-2 border-amber-400 pl-3">
                  <p className="font-bold text-white">{a}</p>
                  <p className="text-sm text-slate-300">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 rounded-3xl blur-2xl" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Classes"
              className="relative w-full h-[330px] sm:h-[440px] object-cover rounded-3xl shadow-2xl border border-white/20"
            />

            <div className="absolute -bottom-6 left-5 right-5 sm:left-8 sm:right-auto bg-white text-[#102e48] p-5 rounded-2xl shadow-xl sm:max-w-xs">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <GraduationCap className="text-amber-600" size={28} />
                </div>
                <div>
                  <p className="font-bold text-lg">Learn. Practice. Grow.</p>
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
          <span className="text-amber-600 uppercase tracking-widest text-sm font-bold">
            Welcome to Eduratnam
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Your Gateway to Digital Marketing Excellence
          </h2>
          <p className="text-lg leading-8 text-slate-600">
            Are you ready to propel your career forward and stay ahead in
            the dynamic world of digital marketing? Eduratnam offers
            comprehensive Digital Marketing classes in Odisha, designed to
            help learners develop the skills and knowledge needed to thrive
            in today's evolving digital landscape.
          </p>
          <p className="leading-8 text-slate-600 mt-4">
            Whether you are a marketing professional looking to upgrade
            your skills or a beginner interested in exploring the digital
            industry, our learning approach combines essential concepts,
            practical experience, and professional guidance.
          </p>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="course-benefits" className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Everything You Need to Build Digital Skills
            </h2>
            <p className="text-slate-600 leading-7">
              Discover a learning experience that combines expert
              instruction, practical projects, flexible learning, and
              career-oriented guidance.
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

      {/* COURSE HIGHLIGHTS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Comprehensive Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6">
              Explore the Essential Areas of Digital Marketing
            </h2>
            <p className="text-slate-600 leading-8 mb-8">
              Our digital marketing learning program introduces you to
              different areas of online marketing. Build an understanding
              of the tools, strategies, and techniques used to reach
              audiences and improve digital campaign performance.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex gap-3 items-start">
                  <CheckCircle2
                    className="text-amber-500 shrink-0 mt-1"
                    size={20}
                  />
                  <span className="font-medium text-[#173957]">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-9 bg-[#173957] hover:bg-[#102e48] text-white px-7 py-4 rounded-xl font-bold transition"
            >
              Start Your Journey <ArrowRight size={18} />
            </a>
          </div>

          <div className="bg-[#173957] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 border-[30px] border-white/5 rounded-full" />
            <div className="relative">
              <div className="w-16 h-16 bg-amber-400 text-[#173957] rounded-2xl flex items-center justify-center mb-7">
                <ChartNoAxesCombined size={32} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-5">
                Learn Skills That Matter
              </h3>
              <p className="text-slate-300 leading-8 mb-7">
                Understand how digital platforms, search engines, content,
                social media, and marketing analytics work together to
                create effective online marketing strategies.
              </p>
              <div className="space-y-4">
                {[
                  "Understand digital marketing fundamentals",
                  "Explore marketing channels and platforms",
                  "Practice campaign planning and execution",
                  "Analyze results and improve strategies",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2 className="text-amber-400 shrink-0" size={20} />
                    <span className="text-slate-200">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section className="py-20 bg-[#102e48] text-white px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
          <div>
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              About Eduratnam
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-6">
              Transforming Futures Through Digital Excellence
            </h2>
            <p className="text-slate-300 leading-8 mb-5">
              Welcome to Eduratnam, where we believe in empowering
              individuals to thrive in the digital age. Established with
              a passion for education and a commitment to excellence,
              Eduratnam provides learning opportunities for individuals
              seeking to understand and master the evolving world of
              digital marketing.
            </p>
            <p className="text-slate-300 leading-8">
              Our focus is on developing knowledge, encouraging practical
              learning, and helping learners build confidence to explore
              professional opportunities in the digital ecosystem.
            </p>
          </div>

          <div className="bg-white/10 border border-white/10 p-8 sm:p-10 rounded-3xl">
            <div className="w-14 h-14 rounded-xl bg-amber-400 text-[#173957] flex items-center justify-center mb-6">
              <Target size={29} />
            </div>
            <h3 className="text-2xl font-bold text-amber-400 mb-4">
              Our Vision
            </h3>
            <p className="text-slate-300 leading-8 mb-6">
              At Eduratnam, our vision is to be a catalyst for personal
              and professional growth in the digital realm. We aspire to
              nurture a community of forward-thinkers who use digital
              knowledge to create meaningful change in their careers
              and businesses.
            </p>

            <div className="space-y-4">
              {visionPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-amber-400 shrink-0 mt-1" />
                  <span className="text-slate-200">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY EDURATNAM */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              The Eduratnam Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Why Eduratnam?
            </h2>
            <p className="text-slate-600 leading-7">
              Our learning philosophy focuses on quality education,
              practical experience, and continuous professional development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Educational Excellence",
                desc: "Learn through structured lessons and guidance from experienced digital marketing professionals.",
                icon: GraduationCap,
              },
              {
                title: "Innovative Learning",
                desc: "Explore modern learning methods and updated course content that reflect digital industry developments.",
                icon: Lightbulb,
              },
              {
                title: "Holistic Approach",
                desc: "Understand the complete digital ecosystem through a broad range of marketing concepts and strategies.",
                icon: Layers,
              },
              {
                title: "Practical Application",
                desc: "Strengthen your understanding with hands-on exercises, projects, and real-world case studies.",
                icon: Laptop,
              },
              {
                title: "Career Development",
                desc: "Prepare for professional opportunities with resume guidance, interview preparation, and career support.",
                icon: BriefcaseBusiness,
              },
              {
                title: "Learning Flexibility",
                desc: "Explore suitable classroom, online, and blended learning options based on availability.",
                icon: RefreshCw,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-lg transition"
                >
                  <Icon size={30} className="text-amber-600 mb-5" />
                  <h3 className="text-xl font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-7">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Nurturing Digital Mastery Through Practical Wisdom
            </h2>
            <p className="text-slate-600 leading-7">
              Mastering digital marketing requires more than theoretical
              knowledge. Our approach brings together practical experience,
              strategic thinking, personalized learning, and ongoing guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {approach.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="flex gap-5 bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition"
                >
                  <div className="shrink-0">
                    <div className="w-14 h-14 bg-[#173957] text-amber-400 rounded-xl flex items-center justify-center">
                      <Icon size={26} />
                    </div>
                    <p className="text-center text-xs font-bold text-amber-600 mt-2">
                      {item.number}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#173957] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-7">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* UNIQUE APPROACH */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Navigating Success
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Our Unique Approach to Digital Marketing Mastery
            </h2>
            <p className="text-slate-600 leading-7">
              Discover the learning experiences that help you develop
              knowledge, practical skills, and confidence for the digital world.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {uniqueFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-white p-8 rounded-2xl border border-slate-200 hover:bg-[#173957] hover:border-[#173957] transition duration-300"
                >
                  <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-400 group-hover:text-[#173957] transition">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-xl font-bold text-[#173957] mb-3 group-hover:text-white transition">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-7 group-hover:text-slate-200 transition">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-20 bg-amber-50 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#173957] text-amber-400 flex items-center justify-center mx-auto mb-6">
            <Users size={32} />
          </div>
          <span className="text-amber-700 font-bold uppercase tracking-widest text-sm">
            Join the Eduratnam Community
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
            Your Digital Journey Begins Here
          </h2>
          <p className="text-slate-600 text-lg leading-8 mb-5">
            Eduratnam is more than a learning platform. It is a community
            of learners, mentors, and industry professionals who value
            knowledge sharing, collaboration, and continuous improvement.
          </p>
          <p className="text-slate-600 leading-8 mb-9">
            Whether you are a seasoned professional aiming to upskill or
            a newcomer eager to make your mark, begin your journey with
            the right learning foundation and practical guidance.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-8 py-4 rounded-xl transition"
          >
            Connect With Eduratnam <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#102e48] text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 border-[40px] border-white/5 rounded-full" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-[#173957] flex items-center justify-center mx-auto mb-7">
            <ShieldCheck size={34} />
          </div>

          <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Start Today
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-6">
            Unlock Your Digital Potential with Eduratnam
          </h2>
          <p className="text-slate-300 text-lg leading-8 max-w-3xl mx-auto mb-9">
            Are you ready to navigate success in the ever-evolving world
            of digital marketing? Join Eduratnam and experience a learning
            journey focused on practical knowledge, professional growth,
            and digital excellence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-extrabold px-9 py-4 rounded-xl transition shadow-lg"
          >
            Enroll Now <ArrowRight size={20} />
          </a>

          <p className="text-slate-400 text-sm mt-7">
            Learn • Practice • Grow • Succeed
          </p>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClassesOdisha;
