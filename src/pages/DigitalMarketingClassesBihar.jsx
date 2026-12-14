
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Laptop,
  Lightbulb,
  MonitorPlay,
  Target,
  TrendingUp,
  Users,
  Globe2,
  Handshake,
  BarChart3,
  Sparkles,
} from "lucide-react";

const courseImage = "https://eduratnam.com/assets/images/course/1.jpg";

const highlights = [
  {
    icon: GraduationCap,
    title: "Expert Faculty",
    text: "Learn from industry experts with hands-on experience in digital marketing. Our instructors share the latest insights and practical knowledge.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    text: "Explore SEO, social media marketing, content marketing, email marketing and more with a complete understanding of digital marketing strategies.",
  },
  {
    icon: Laptop,
    title: "Hands-On Learning",
    text: "Gain practical experience through live projects, case studies and simulations. Apply your knowledge in real-world scenarios.",
  },
  {
    icon: Award,
    title: "Industry-Relevant Certification",
    text: "Receive a recognized certification upon course completion that validates your digital marketing knowledge and skills.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Support",
    text: "Get assistance with resume building, interview preparation and job placement support to help you prepare for professional opportunities.",
  },
  {
    icon: MonitorPlay,
    title: "Flexible Learning Options",
    text: "Choose in-person Digital Marketing classes in Bihar, online sessions or a blended learning format that suits your schedule.",
  },
  {
    icon: Lightbulb,
    title: "Modern Infrastructure",
    text: "Learn in a conducive environment with modern classrooms and digital marketing tools that reflect real-world industry setups.",
  },
];

const whyChoose = [
  {
    title: "Educational Excellence",
    text: "We deliver quality education facilitated by industry experts and experienced professionals in digital marketing.",
  },
  {
    title: "Innovative Learning",
    text: "Experience modern teaching methodologies, hands-on learning and a curriculum that reflects the latest trends and technologies.",
  },
  {
    title: "Holistic Approach",
    text: "Build a comprehensive understanding of SEO, social media, content marketing, email marketing, analytics and the wider digital ecosystem.",
  },
  {
    title: "Practical Application",
    text: "Strengthen your understanding through real-world projects, case studies and practical simulations.",
  },
  {
    title: "Career Development",
    text: "Prepare for professional opportunities with career development support, resume building and interview preparation.",
  },
  {
    title: "Flexible Learning",
    text: "Choose from in-person Digital Marketing classes in Bihar and online sessions according to your learning preferences.",
  },
];

const learningApproach = [
  {
    number: "01",
    title: "Practical Application Over Theory",
    text: "We believe in learning by doing. Our courses provide hands-on experience through real-world projects, case studies and simulations. Apply your knowledge in practical settings and develop transferable professional skills.",
  },
  {
    number: "02",
    title: "Industry-Relevant Curriculum",
    text: "Learn through a curriculum crafted by industry experts and regularly updated to align with current trends, tools and best practices in digital marketing.",
  },
  {
    number: "03",
    title: "Personalized Learning Paths",
    text: "Every learner is unique. Explore courses and flexible learning formats to create an educational journey that aligns with your individual needs and aspirations.",
  },
  {
    number: "04",
    title: "Mentorship and Guidance",
    text: "Benefit from experienced mentors who provide insights into industry trends, career development and the complexities of digital marketing.",
  },
  {
    number: "05",
    title: "Continuous Learning Culture",
    text: "Stay connected with updated content, webinars and learning resources even after completing your course.",
  },
  {
    number: "06",
    title: "Practical Tools and Resources",
    text: "Familiarize yourself with practical tools, technologies and analytics resources used by digital marketing professionals.",
  },
  {
    number: "07",
    title: "Outcome-Oriented Focus",
    text: "Our goal is to prepare you for your professional journey, whether you want to advance your career or launch a new venture.",
  },
];

const masteryFeatures = [
  {
    icon: BarChart3,
    title: "In-Depth Modules for Holistic Skill Development",
    text: "Explore the core pillars of digital marketing, from Search Engine Optimization (SEO) to content strategies and social media marketing.",
  },
  {
    icon: Target,
    title: "Hands-On Projects: Bridging Theory and Practice",
    text: "Apply your knowledge to real-world scenarios, develop digital campaigns, analyze data and build strategies designed to deliver measurable results.",
  },
  {
    icon: Users,
    title: "Industry Insights from Seasoned Experts",
    text: "Learn from experienced practitioners, understand industry trends and gain practical knowledge for a competitive professional environment.",
  },
  {
    icon: GraduationCap,
    title: "Personalized Learning Paths",
    text: "Choose learning opportunities that align with your career goals, experience level and individual requirements.",
  },
  {
    icon: Handshake,
    title: "Mentorship for Guided Success",
    text: "Receive guidance on career development, industry best practices and navigating the changing digital landscape.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning for Future-Ready Professionals",
    text: "Access updated content, webinars and resources while staying connected with a community of learners and industry experts.",
  },
];

const SectionHeading = ({ eyebrow, title, description, light = false }) => (
  <div className="max-w-3xl mx-auto text-center mb-12">
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-500 mb-4">
      <span className="w-7 h-px bg-amber-500" />
      {eyebrow}
      <span className="w-7 h-px bg-amber-500" />
    </span>

    <h2
      className={`text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight ${
        light ? "text-white" : "text-[#173957]"
      }`}
    >
      {title}
    </h2>

    {description && (
      <p
        className={`mt-5 text-base md:text-lg leading-8 ${
          light ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

const FeatureCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <div className="group bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center mb-6 group-hover:bg-amber-400 group-hover:text-[#173957] transition-all">
        <Icon size={27} />
      </div>

      <span className="text-xs font-bold tracking-widest text-amber-500">
        FEATURE 0{index + 1}
      </span>

      <h3 className="text-xl font-bold text-[#173957] mt-3 mb-3">
        {item.title}
      </h3>

      <p className="text-slate-600 text-sm leading-7">{item.text}</p>
    </div>
  );
};

const DigitalMarketingClassesBihar = () => {
  return (
    <main className="bg-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[50px] border-amber-400/10" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[50px] border-white/5" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/40 bg-white/5 text-amber-300 text-sm font-semibold mb-7">
              <Sparkles size={16} />
              Eduratnam Digital Learning
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Digital Marketing
              <span className="block text-amber-400">
                Classes in Bihar
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold mt-6 text-slate-200">
              Welcome to Eduratnam: Your Gateway to Digital Marketing
              Excellence!
            </h2>

            <p className="mt-6 text-slate-300 text-base md:text-lg leading-8 max-w-3xl">
              Unlock the Power of Digital Marketing with Our Comprehensive
              Digital Marketing classes in Bihar. Gain the skills and
              knowledge needed to thrive in the dynamic digital landscape.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-8 py-4 rounded-lg transition-all shadow-lg"
              >
                Enroll Today
                <ArrowRight size={19} />
              </a>

              <a
                href="#about-eduratnam"
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg transition-all"
              >
                Explore More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION + SINGLE IMAGE */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-bold">
              Learn Digital Marketing
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173957] mt-4 leading-tight">
              Unlock the Power of Digital Marketing with Eduratnam
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              Are you ready to propel your career forward and stay ahead in
              the dynamic world of digital marketing? Look no further!
              Eduratnam brings you cutting-edge Digital Marketing classes
              in Bihar, designed to equip you with the skills and knowledge
              needed to thrive in the digital landscape.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Learn from experienced digital marketing professionals.",
                "Gain practical knowledge through projects and case studies.",
                "Explore flexible in-person, online and blended learning.",
                "Build skills for your professional digital journey.",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="text-amber-500 shrink-0 mt-1"
                  />
                  <p className="text-slate-700 leading-7">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-amber-400 rounded-2xl" />

            <img
              src={courseImage}
              alt="Digital Marketing Classes at Eduratnam"
              className="relative w-full h-[350px] md:h-[480px] object-cover rounded-2xl shadow-2xl"
            />

            <div className="absolute -bottom-6 -left-5 md:-left-8 bg-white rounded-xl shadow-xl p-5 md:p-6 max-w-[260px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#173957] flex items-center justify-center text-amber-400">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#173957]">
                    Learn & Grow
                  </h4>
                  <p className="text-xs text-slate-500">
                    Build your digital future
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* COURSE HIGHLIGHTS */}
      <section className="py-20 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Learning Benefits"
            title="Why Choose Our Digital Marketing Classes in Bihar?"
            description="Discover the learning opportunities and support designed to help you develop digital marketing skills."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <FeatureCard item={item} index={index} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      {/* ENROLL CTA */}
      <section className="py-16 bg-[#173957]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-bold">
              Take the Next Step
            </span>

            <h2 className="text-3xl md:text-4xl text-white font-extrabold mt-3">
              Enroll Today and Transform Your Future!
            </h2>

            <p className="text-slate-300 mt-4 leading-8">
              Whether you're a marketing professional looking to upskill
              or a beginner eager to enter the world of digital marketing,
              Eduratnam is your key to success.
            </p>
          </div>

          <a
            href="/contact"
            className="shrink-0 inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold px-8 py-4 rounded-lg transition-all"
          >
            Enroll Now
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section id="about-eduratnam" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="About Eduratnam"
            title="Transforming Futures Through Digital Excellence"
            description="Welcome to Eduratnam, where we believe in empowering individuals to thrive in the digital age."
          />

          <div className="max-w-4xl mx-auto text-center">
            <p className="text-slate-600 leading-8">
              Established with a passion for education and a commitment
              to excellence, Eduratnam is a destination for those seeking
              to master the intricacies of digital marketing.
            </p>

            <div className="mt-9 p-8 bg-[#f5f8fb] rounded-2xl border-l-4 border-amber-400 text-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center">
                  <Globe2 size={25} />
                </div>

                <h3 className="text-2xl font-extrabold text-[#173957]">
                  Our Vision
                </h3>
              </div>

              <p className="text-slate-600 leading-8">
                At Eduratnam, our vision is to be the catalyst for personal
                and professional growth in the digital realm. We aspire
                to nurture a community of forward-thinkers who harness
                the power of digital marketing to create impactful change
                in their careers and businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY EDURATNAM */}
      <section className="py-20 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Eduratnam?"
            description="Explore the values and learning principles that shape our approach to digital marketing education."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item, index) => (
              <div
                key={item.title}
                className="bg-white p-7 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all"
              >
                <span className="text-amber-500 text-sm font-extrabold">
                  0{index + 1}
                </span>

                <h3 className="text-xl font-bold text-[#173957] mt-3 mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 text-sm leading-7">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-[#173957] text-white p-8 md:p-10 rounded-2xl">
            <h3 className="text-2xl md:text-3xl font-extrabold">
              Join the Eduratnam Community
            </h3>

            <p className="text-slate-300 leading-8 mt-4 max-w-4xl">
              Eduratnam is more than just a learning platform; it's a
              community of learners, mentors and industry experts.
              Collaborate with like-minded individuals, expand your network
              and stay connected with the latest industry trends.
            </p>

            <p className="text-amber-400 font-semibold mt-5">
              Your Digital Journey Begins Here!
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="Nurturing Digital Mastery Through Practical Wisdom"
            description="Mastering digital marketing goes beyond theory. Our approach combines practical wisdom and strategic thinking to prepare you for the changing digital landscape."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {learningApproach.map((item) => (
              <div
                key={item.number}
                className="flex gap-5 p-7 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition-all"
              >
                <div className="shrink-0 w-14 h-14 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center font-extrabold text-lg">
                  {item.number}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#173957] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-7">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUE APPROACH */}
      <section className="py-20 bg-[#102e48]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Navigating Success"
            title="Our Unique Approach to Digital Marketing Mastery"
            description="Experience a transformative learning journey that connects knowledge, practical experience and professional guidance."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {masteryFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-amber-400 text-[#173957] flex items-center justify-center mb-6">
                    <Icon size={27} />
                  </div>

                  <span className="text-amber-400 text-xs font-bold tracking-widest">
                    APPROACH 0{index + 1}
                  </span>

                  <h3 className="text-xl font-bold text-white mt-3 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-7">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#173957] text-amber-400 mb-7">
            <Sparkles size={30} />
          </div>

          <span className="text-amber-500 text-xs uppercase tracking-[0.25em] font-bold">
            Start Your Digital Journey
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-[#173957] mt-5 leading-tight">
            Unlock Your Digital Potential with Eduratnam
          </h2>

          <p className="text-slate-600 mt-6 leading-8 text-base md:text-lg max-w-3xl mx-auto">
            Are you ready to unlock your digital potential and navigate
            success in the ever-evolving world of digital marketing? Join
            Eduratnam and experience a transformative learning journey
            that goes beyond education.
          </p>

          <p className="text-[#173957] font-bold text-lg mt-6">
            Your digital success story begins here!
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 px-9 py-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold transition-all shadow-lg"
          >
            Join Eduratnam Today
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingClassesBihar;