
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Users,
  Target,
  Laptop,
  TrendingUp,
  Handshake,
  CalendarDays,
  Globe,
  MessageCircle,
  Network,
  Presentation,
  BadgeCheck,
  Building2,
  Sparkles,
  Clock,
  UserRoundCheck,
  BookMarked,
  ChartNoAxesCombined,
} from "lucide-react";

const DigitalMarketingCertificationCourseBihar = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description:
        "Learn from experienced digital marketing professionals through practical insights, industry knowledge and real-world case studies.",
    },
    {
      icon: Laptop,
      title: "Practical Learning Approach",
      description:
        "Develop practical skills through projects, simulations, workshops and activities based on real digital marketing scenarios.",
    },
    {
      icon: BookOpen,
      title: "Industry-Relevant Curriculum",
      description:
        "Explore SEO, social media marketing, analytics, content strategy and other important areas of digital marketing.",
    },
    {
      icon: Award,
      title: "Course Certification",
      description:
        "Receive an Eduratnam course-completion certificate after successfully completing the program.",
    },
    {
      icon: Building2,
      title: "Learning Infrastructure",
      description:
        "Learn in a supportive environment with access to modern learning resources and practical training facilities.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Job Placement Assistance",
      description:
        "Get career support through resume guidance, interview preparation and relevant employment opportunity guidance.",
    },
    {
      icon: Clock,
      title: "Flexible Learning Options",
      description:
        "Explore available learning schedules and formats designed to accommodate students and working professionals.",
    },
    {
      icon: Users,
      title: "Learning Community",
      description:
        "Connect with fellow learners, mentors and digital marketing enthusiasts to share knowledge and experiences.",
    },
  ];

  const approaches = [
    {
      number: "01",
      icon: BookOpen,
      title: "Structured Curriculum",
      description:
        "Learn digital marketing through a structured curriculum covering SEO fundamentals, social media strategies, content marketing and data analytics.",
    },
    {
      number: "02",
      icon: Laptop,
      title: "Hands-on Learning",
      description:
        "Apply theoretical concepts through practical assignments, live projects, case studies and simulated marketing activities.",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Industry Insights",
      description:
        "Understand current digital marketing practices and trends through the experience and guidance of industry professionals.",
    },
    {
      number: "04",
      icon: Presentation,
      title: "Interactive Workshops",
      description:
        "Participate in interactive workshops and seminars that encourage practical understanding and continuous learning.",
    },
    {
      number: "05",
      icon: Target,
      title: "Practical Application",
      description:
        "Work on practical assignments and projects that help you demonstrate your knowledge and develop a portfolio.",
    },
    {
      number: "06",
      icon: UserRoundCheck,
      title: "Personalized Mentorship",
      description:
        "Receive guidance, constructive feedback and career-related advice according to your learning progress and goals.",
    },
    {
      number: "07",
      icon: Network,
      title: "Networking Opportunities",
      description:
        "Build professional connections through collaborative activities, learning events and digital marketing community engagement.",
    },
    {
      number: "08",
      icon: Sparkles,
      title: "Continuous Updates",
      description:
        "Explore evolving digital marketing trends, tools and technologies through updated learning resources.",
    },
  ];

  const networking = [
    {
      icon: Users,
      title: "Networking Events",
      description:
        "Participate in networking opportunities with fellow learners, alumni and industry professionals to exchange ideas and experiences.",
    },
    {
      icon: Handshake,
      title: "Collaborative Projects",
      description:
        "Work with other learners on group activities and practical projects while developing teamwork and communication skills.",
    },
    {
      icon: GraduationCap,
      title: "Alumni Connections",
      description:
        "Connect with the Eduratnam learning community and benefit from shared experiences, guidance and professional insights.",
    },
    {
      icon: Presentation,
      title: "Industry Workshops",
      description:
        "Explore workshops and seminars that offer opportunities to learn from professionals and understand industry practices.",
    },
    {
      icon: MessageCircle,
      title: "Networking Assignments",
      description:
        "Develop professional outreach and communication skills by learning how to connect with people in the digital marketing field.",
    },
    {
      icon: Globe,
      title: "Community Engagement",
      description:
        "Explore online forums, social media communities and industry discussions to connect with digital marketing enthusiasts.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Career Guidance",
      description:
        "Understand career paths, job-market expectations and the skills required for different digital marketing roles.",
    },
    {
      icon: Lightbulb,
      title: "Industry Insights",
      description:
        "Build industry awareness by exploring digital marketing developments, professional discussions and current practices.",
    },
    {
      icon: Building2,
      title: "Industry Exposure",
      description:
        "Explore opportunities to learn from guest sessions, professional interactions and relevant industry activities.",
    },
    {
      icon: Globe,
      title: "Online Networking",
      description:
        "Use available online learning and communication platforms to exchange ideas and collaborate beyond the classroom.",
    },
  ];

  const highlights = [
    "SEO and search engine optimization",
    "Social media marketing",
    "Content marketing strategies",
    "Digital advertising fundamentals",
    "Web analytics and performance tracking",
    "Practical projects and assignments",
  ];

  return (
    <main className="min-h-screen bg-white text-slate-700 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full border-[40px] border-amber-400" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-400 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-white/10 px-4 py-2 text-sm text-amber-300 mb-7">
              <Award size={17} />
              Digital Marketing Certification Course
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing Certification Course{" "}
              <span className="text-amber-400">In Bihar</span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed max-w-3xl mb-9">
              Welcome to Eduratnam – Your Gateway to Digital Excellence!
              Develop practical digital marketing knowledge, explore modern
              strategies and prepare yourself for opportunities in the digital
              world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition shadow-lg"
              >
                Enroll Now <ArrowRight size={19} />
              </a>
              <a
                href="#course"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Course <BookOpen size={19} />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-14 pt-8 border-t border-white/20">
              {[
                ["Practical", "Learning Approach"],
                ["Industry", "Relevant Curriculum"],
                ["Career", "Focused Guidance"],
              ].map(([heading, sub]) => (
                <div key={heading}>
                  <div className="text-xl font-bold text-amber-400">
                    {heading}
                  </div>
                  <div className="text-sm text-blue-100 mt-1">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="course" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing learning"
              className="w-full h-[360px] sm:h-[460px] object-cover rounded-3xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-[#173957] text-white p-6 rounded-2xl shadow-xl max-w-[220px]">
              <GraduationCap className="text-amber-400 mb-2" size={32} />
              <h3 className="font-bold text-lg">Learn. Practice. Grow.</h3>
              <p className="text-sm text-blue-100 mt-1">
                Build your digital marketing skills with Eduratnam.
              </p>
            </div>
          </div>

          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              About Eduratnam
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-6 leading-tight">
              Your Partner in Digital Marketing Education
            </h2>
            <p className="leading-8 text-slate-600 mb-5">
              At Eduratnam, we believe in the transformative potential of
              education. Our mission is to bridge the gap between ambition and
              achievement through structured, practical and relevant learning.
            </p>
            <p className="leading-8 text-slate-600 mb-6">
              Our Digital Marketing Certification Course in Bihar is designed
              to help learners understand the digital landscape, develop
              essential marketing skills and gain confidence in applying their
              knowledge.
            </p>

            <div className="space-y-3">
              {[
                "Commitment to quality education",
                "Practical and industry-oriented learning",
                "Supportive learning environment",
                "Focus on skills and career development",
              ].map((item) => (
                <div key={item} className="flex gap-3 items-center">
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
              Explore a learning experience that combines expert guidance,
              practical exposure, relevant course content and career-focused
              support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#173957] flex items-center justify-center mb-5">
                    <Icon className="text-amber-400" size={27} />
                  </div>
                  <span className="text-amber-600 text-sm font-bold">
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

      {/* COURSE HIGHLIGHTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
                What You Can Explore
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
                Build Skills for the Digital World
              </h2>
              <p className="text-slate-600 leading-8 mb-7">
                Whether you are a student, working professional or
                entrepreneur, learning digital marketing can help you
                understand online business growth and digital communication.
                Explore essential concepts and practical marketing techniques
                through the Eduratnam learning experience.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl"
                  >
                    <CheckCircle2
                      className="text-amber-500 shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="font-medium text-sm text-[#173957]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#173957] text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border-[25px] border-white/5" />
              <div className="relative">
                <div className="w-16 h-16 bg-amber-400 rounded-2xl flex items-center justify-center mb-7">
                  <ChartNoAxesCombined
                    className="text-[#173957]"
                    size={34}
                  />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-5">
                  Your Future in Digital Marketing Starts Here
                </h3>
                <p className="text-blue-100 leading-8 mb-8">
                  Develop your understanding of online marketing, learn to
                  evaluate digital performance and discover how businesses
                  connect with audiences across digital platforms.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-amber-400 text-[#173957] hover:bg-amber-300 font-bold px-6 py-4 rounded-xl transition"
                >
                  Start Your Journey <ArrowRight size={19} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-20 bg-[#102e48] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              Nurturing Digital Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-5">
              Our Approach to Digital Marketing Education
            </h2>
            <p className="text-blue-100 leading-8">
              We combine theoretical knowledge, practical experience and
              industry awareness to help learners build a well-rounded
              understanding of digital marketing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approaches.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-400 flex items-center justify-center">
                      <Icon className="text-[#173957]" size={24} />
                    </div>
                    <span className="text-3xl font-extrabold text-white/20">
                      {item.number}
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
            <p className="text-blue-100 mb-6">
              Learn with purpose. Practice with confidence. Grow with knowledge.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-400 text-[#173957] font-bold px-7 py-4 rounded-xl hover:bg-amber-300 transition"
            >
              Connect With Eduratnam <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* NETWORKING SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Grow Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-3 mb-5">
              Build Your Network with Eduratnam
            </h2>
            <p className="text-slate-600 leading-8">
              In digital marketing, professional connections can be as
              valuable as technical skills. Explore opportunities to interact,
              collaborate and exchange knowledge with the learning community.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {networking.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl transition duration-300"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:bg-[#173957] transition">
                      <Icon
                        className="text-[#173957] group-hover:text-amber-400 transition"
                        size={24}
                      />
                    </div>
                    <span className="text-amber-600 font-bold text-sm">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-[#173957] mb-3">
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

      {/* COMMITMENT SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 sm:p-12">
            <div className="grid md:grid-cols-[auto_1fr] gap-7 items-start">
              <div className="w-16 h-16 rounded-2xl bg-[#173957] flex items-center justify-center">
                <BadgeCheck className="text-amber-400" size={34} />
              </div>
              <div>
                <span className="text-amber-700 uppercase tracking-widest font-bold text-sm">
                  Our Commitment
                </span>
                <h2 className="text-3xl font-extrabold text-[#173957] mt-3 mb-5">
                  More Than a Course, A Learning Community
                </h2>
                <p className="text-slate-600 leading-8 mb-4">
                  Eduratnam is committed to nurturing talent, encouraging
                  creativity and helping learners develop the knowledge needed
                  to participate in the digital marketing industry.
                </p>
                <p className="text-slate-600 leading-8">
                  Our focus is on meaningful learning, practical skill
                  development, mentorship and continuous improvement. We aim
                  to support learners as they work towards their individual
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
            Your Digital Journey Begins Here
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6">
            Ready to Build Your Future in{" "}
            <span className="text-amber-400">Digital Marketing?</span>
          </h2>
          <p className="text-blue-100 text-lg leading-8 mb-9 max-w-3xl mx-auto">
            Join Eduratnam's Digital Marketing Certification Course in Bihar
            and take the next step towards developing practical skills,
            expanding your professional network and exploring digital career
            opportunities.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold px-9 py-4 rounded-xl transition shadow-xl"
          >
            Enquire Now <ArrowRight size={20} />
          </a>
          <p className="text-sm text-blue-200 mt-6">
            Eduratnam – Empowering Your Digital Journey!
          </p>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCertificationCourseBihar;
