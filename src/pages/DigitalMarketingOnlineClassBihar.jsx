
import React from "react";
import {
  ArrowRight,
  BookOpen,
  Award,
  Users,
  Laptop,
  Briefcase,
  Target,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Globe,
  MessageCircle,
  TrendingUp,
  Clock,
  BadgeCheck,
  Headphones,
  Rocket,
  Network,
  Star,
  HeartHandshake,
  BookMarked,
  MonitorCheck,
} from "lucide-react";

const DigitalMarketingOnlineClassBihar = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert-Led Courses",
      desc: "Learn from experienced digital marketing professionals and gain practical industry insights.",
    },
    {
      icon: MessageCircle,
      title: "Interactive Learning",
      desc: "Participate in live sessions, case studies and hands-on projects.",
    },
    {
      icon: BookOpen,
      title: "Tailored Curriculum",
      desc: "A carefully designed curriculum for beginners and experienced learners.",
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      desc: "Flexible class schedules that fit your professional and personal commitments.",
    },
    {
      icon: Briefcase,
      title: "Placement Assistance",
      desc: "Get career guidance and placement assistance to explore professional opportunities.",
    },
    {
      icon: Users,
      title: "Community Support",
      desc: "Connect with learners, mentors and professionals in a collaborative environment.",
    },
  ];

  const differentiators = [
    {
      icon: Globe,
      title: "Local Expertise, Global Perspective",
      desc: "Learn from industry experts who understand local market requirements while developing skills applicable across global digital markets.",
    },
    {
      icon: Target,
      title: "Practical Insights for Real-World Impact",
      desc: "Work on hands-on projects, case studies and simulations to transform theoretical concepts into practical knowledge.",
    },
    {
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      desc: "Explore updated digital marketing trends, tools and technologies to build relevant professional skills.",
    },
    {
      icon: BookMarked,
      title: "Customized Learning Paths",
      desc: "Choose a learning journey that matches your current knowledge, goals and professional aspirations.",
    },
    {
      icon: Laptop,
      title: "Cutting-Edge Technology",
      desc: "Experience interactive online sessions and technology-enabled learning environments.",
    },
    {
      icon: HeartHandshake,
      title: "Personalized Mentorship",
      desc: "Receive guidance, feedback and practical insights from experienced instructors.",
    },
    {
      icon: Network,
      title: "Networking Opportunities",
      desc: "Build meaningful connections with learners, mentors and digital marketing professionals.",
    },
  ];

  const approach = [
    {
      title: "Hands-On Learning Experience",
      desc: "Apply theoretical knowledge through real-world projects, case studies and practical exercises.",
    },
    {
      title: "Customized Learning Paths",
      desc: "Learn according to your individual experience level, interests and career objectives.",
    },
    {
      title: "Industry-Relevant Curriculum",
      desc: "Stay updated with the latest digital marketing trends, tools and techniques.",
    },
    {
      title: "Expert-Led Instruction",
      desc: "Gain knowledge from experienced professionals with practical industry exposure.",
    },
    {
      title: "Technology-Driven Innovation",
      desc: "Explore virtual learning tools and interactive sessions for an engaging educational experience.",
    },
    {
      title: "Continuous Assessment and Feedback",
      desc: "Monitor your progress through assessments, constructive feedback and learning guidance.",
    },
    {
      title: "Community Engagement",
      desc: "Collaborate with fellow learners, industry professionals and mentors.",
    },
    {
      title: "Placement Assistance",
      desc: "Receive career guidance and assistance in exploring digital marketing opportunities.",
    },
  ];

  const benefits = [
    {
      icon: Award,
      title: "Certification of Excellence",
      desc: "Receive a course completion certificate from Eduratnam as recognition of your learning and acquired skills.",
    },
    {
      icon: BookOpen,
      title: "Lifetime Access to Course Content",
      desc: "Revisit available course materials and learning resources after completing your program.",
    },
    {
      icon: Users,
      title: "Exclusive Alumni Community",
      desc: "Connect with fellow learners and build a professional network through the alumni community.",
    },
    {
      icon: Lightbulb,
      title: "Continuous Learning Resources",
      desc: "Access available learning materials, webinars and workshops to continue developing your skills.",
    },
    {
      icon: Briefcase,
      title: "Job Placement Assistance",
      desc: "Get guidance in exploring job opportunities, career platforms and industry connections.",
    },
    {
      icon: HeartHandshake,
      title: "Career Guidance and Mentorship",
      desc: "Receive ongoing career advice and professional guidance from experienced mentors.",
    },
    {
      icon: Star,
      title: "Exclusive Discounts on Advanced Courses",
      desc: "Explore eligible discounts on advanced courses and specialized learning programs.",
    },
    {
      icon: Globe,
      title: "Access to Industry Events",
      desc: "Discover opportunities to participate in industry events, conferences and seminars.",
    },
  ];

  const highlights = [
    "Practical and project-based learning",
    "Expert guidance and mentorship",
    "Flexible online learning options",
    "Industry-focused course content",
    "Career and placement assistance",
    "Supportive learning community",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-700 overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#102e48] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-20 w-96 h-96 border-[50px] border-white rounded-full" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 border-[50px] border-amber-400 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-amber-300 text-sm font-semibold mb-7">
              <GraduationCap size={17} />
              EDURATNAM DIGITAL LEARNING
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Digital Marketing
              <span className="block text-amber-400">
                Online Class in Bihar
              </span>
            </h1>

            <p className="text-lg text-slate-200 leading-8 mb-8 max-w-xl">
              Welcome to Eduratnam – Your Gateway to Excellence in Digital
              Marketing! Develop practical skills, learn from experts and
              explore exciting opportunities in the digital world.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Enquire Now <ArrowRight size={19} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Course
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Practical Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-amber-400" size={18} />
                Career Support
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-amber-400/20 blur-3xl rounded-full" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing online class"
              className="relative w-full h-[350px] sm:h-[450px] object-cover rounded-3xl shadow-2xl border-4 border-white/10"
            />
            <div className="absolute -bottom-6 left-5 sm:left-8 bg-white text-[#173957] p-5 rounded-2xl shadow-xl max-w-[260px]">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <MonitorCheck className="text-amber-600" size={26} />
                </div>
                <div>
                  <p className="font-extrabold text-lg">Learn Online</p>
                  <p className="text-sm text-slate-500">Grow Your Digital Skills</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              About Eduratnam
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6 leading-tight">
              Empowering Your Future Through Digital Marketing Education
            </h2>
            <p className="leading-8 text-slate-600 mb-5">
              At Eduratnam, we believe in empowering individuals with the
              knowledge and skills needed to thrive in the dynamic world of
              digital marketing. Our mission is to provide a comprehensive
              and cutting-edge digital marketing online class in Bihar,
              ensuring that students, professionals and entrepreneurs can
              harness the full potential of the digital landscape.
            </p>
            <p className="leading-8 text-slate-600">
              Whether you are starting your journey or upgrading your
              existing skills, our learning environment helps you explore
              digital marketing through expert guidance and practical
              experiences.
            </p>
          </div>

          <div className="bg-[#f5f8fb] rounded-3xl p-7 sm:p-10 border border-slate-100">
            <h3 className="text-2xl font-extrabold text-[#173957] mb-7">
              Your Learning Journey
            </h3>
            <div className="space-y-5">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-amber-100 flex items-center justify-center">
                    <CheckCircle2 className="text-amber-600" size={20} />
                  </div>
                  <p className="font-semibold text-slate-700">{item}</p>
                </div>
              ))}
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-9 font-bold text-[#173957] hover:text-amber-600 transition"
            >
              Start Your Journey <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-[#f5f8fb] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Why Choose Eduratnam
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              A Better Way to Learn Digital Marketing
            </h2>
            <p className="text-slate-600 leading-7">
              We combine expert instruction, interactive learning and
              career-focused support to create a meaningful online learning
              experience.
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
                  <div className="w-14 h-14 rounded-2xl bg-[#173957] flex items-center justify-center mb-6">
                    <Icon className="text-amber-400" size={27} />
                  </div>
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

      {/* JOURNEY CTA */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-[#173957] rounded-3xl p-9 sm:p-14 text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full border-[35px] border-white/5" />
          <div className="relative max-w-3xl">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              Your Digital Future Starts Here
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6">
              Embark on a Journey of Digital Excellence with Eduratnam
            </h2>
            <p className="text-slate-200 leading-8 mb-8">
              Whether you aspire to become a digital marketing professional,
              enhance your business acumen or start a new entrepreneurial
              venture, Eduratnam is your learning partner in the pursuit of
              digital excellence.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
            >
              Join Eduratnam <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Our Difference
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              What Sets Apart Our Digital Marketing Online Class in Bihar?
            </h2>
            <p className="text-slate-600 leading-7">
              Discover the distinctive features that make learning at
              Eduratnam a transformative experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-100 mb-5">
                    <Icon className="text-amber-600" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-7">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <p className="text-center text-slate-600 leading-8 max-w-4xl mx-auto mt-12">
            Join Eduratnam and discover a learning environment where
            innovation meets expertise, preparing you for the challenges
            and opportunities of the digital era.
          </p>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              How We Teach
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              Our Approach: Nurturing Digital Mastery at Eduratnam
            </h2>
            <p className="text-slate-600 leading-7">
              Our approach goes beyond conventional education. We focus on
              practical knowledge, innovation and continuous improvement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {approach.map((item, index) => (
              <div
                key={index}
                className="flex gap-5 p-7 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center font-extrabold text-lg">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-7">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 leading-8 max-w-4xl mx-auto">
              At Eduratnam, theoretical knowledge transforms into practical
              skills through innovation, expert instruction and a supportive
              learning environment.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Beyond the Classroom
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              Unlocking After-Course Benefits
            </h2>
            <p className="text-slate-600 leading-7">
              Completing your online class is not just a milestone; it is
              the beginning of a journey with continued learning resources,
              career guidance and professional development opportunities.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-xl transition duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-5">
                    <Icon className="text-amber-600" size={25} />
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

          <p className="max-w-4xl mx-auto text-center text-slate-600 leading-8 mt-12">
            Your success is our priority. Eduratnam aims to support your
            continued growth with learning resources, mentorship and
            opportunities to explore the digital marketing industry.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-[#102e48] py-24 px-6 text-center text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 flex items-center justify-center mx-auto mb-7">
            <Rocket className="text-[#102e48]" size={32} />
          </div>
          <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
            Join Eduratnam
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-6">
            Where Knowledge Meets Innovation!
          </h2>
          <p className="text-slate-200 leading-8 mb-9">
            Take the first step towards a successful digital marketing
            journey. Learn, practice, connect and grow with Eduratnam.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-9 py-4 rounded-xl transition shadow-lg"
          >
            Contact Us Today <ArrowRight size={19} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketingOnlineClassBihar;
