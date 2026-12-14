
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
  BrainCircuit,
  ShieldCheck,
  MessageCircle,
  Rocket,
  ChartNoAxesCombined,
} from "lucide-react";

const courseImage = "https://eduratnam.com/assets/images/course/1.jpg";

const courseFeatures = [
  {
    icon: BookOpen,
    title: "Expert-Led Curriculum",
    text: "Our courses are crafted by industry experts who bring real-world experience and insights into the learning environment. Stay abreast of the latest trends and best practices in digital marketing.",
  },
  {
    icon: Laptop,
    title: "Hands-On Learning",
    text: "Theory alone isn't enough. Our courses incorporate practical exercises and projects to ensure you can apply what you learn in real-world contexts.",
  },
  {
    icon: Target,
    title: "Customized Learning Paths",
    text: "Whether you're a beginner building a strong foundation or a professional aiming to upskill, our digital marketing certification course offers learning paths suited to your needs.",
  },
  {
    icon: Award,
    title: "Industry-Recognized Certification",
    text: "Earn a digital marketing certification that demonstrates your knowledge and helps you stand out in the competitive digital job market.",
  },
  {
    icon: MonitorPlay,
    title: "Flexible Learning",
    text: "Learn at your own pace and schedule with flexible course options designed to fit your daily commitments.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    text: "Join a community of learners and industry professionals. Engage in discussions, share insights and network with peers.",
  },
];

const certificationBenefits = [
  {
    number: "01",
    title: "Industry-Relevant Curriculum",
    text: "Explore SEO, social media marketing, content strategy, PPC advertising, analytics and more. Learn from experts who bring real-world insights into the classroom.",
  },
  {
    number: "02",
    title: "Hands-On Practical Experience",
    text: "Work on real-world projects, campaigns and simulations. Apply theoretical knowledge, strengthen your skills and build a practical portfolio.",
  },
  {
    number: "03",
    title: "Globally Recognized Certification",
    text: "Earn a Digital Marketing Certification that showcases your learning and helps demonstrate your proficiency in digital marketing techniques.",
  },
  {
    number: "04",
    title: "Flexible Learning Paths",
    text: "Choose learning paths that suit your goals, whether you're starting from scratch or looking to specialize in a particular area.",
  },
  {
    number: "05",
    title: "Industry-Approved Tools and Resources",
    text: "Gain practical experience with tools and resources used by professionals, helping you connect learning with workplace applications.",
  },
];

const advantages = [
  {
    icon: Lightbulb,
    title: "Cutting-Edge Curriculum",
    text: "Go beyond the basics and explore the latest trends, emerging technologies and innovative strategies curated by industry experts.",
  },
  {
    icon: Target,
    title: "Practical Application in Real Time",
    text: "Engage in live projects, case studies and simulations. Develop practical skills and a portfolio that demonstrates your learning.",
  },
  {
    icon: Users,
    title: "Expert Guidance, Anytime",
    text: "Learn from experienced professionals who provide personalized guidance, constructive feedback and industry insights.",
  },
  {
    icon: Globe2,
    title: "Global Recognition, Local Impact",
    text: "Develop digital marketing knowledge with an understanding of local market dynamics and opportunities beyond geographical boundaries.",
  },
  {
    icon: Laptop,
    title: "Flexible Learning for Busy Lives",
    text: "Tailor your learning path to fit your schedule, whether you're a student or a working professional.",
  },
];

const approachItems = [
  {
    icon: MonitorPlay,
    title: "Immersive Learning Environment",
    text: "Step into an engaging digital learning environment where theoretical concepts blend with hands-on application. Our courses encourage creativity and critical thinking.",
  },
  {
    icon: BookOpen,
    title: "Industry-Driven Curriculum",
    text: "Learn through regularly updated content that reflects the latest trends, technologies and best practices in digital marketing.",
  },
  {
    icon: BarChart3,
    title: "Practical Application in Real Campaigns",
    text: "Work on live campaigns, analyze data and optimize strategies to develop practical skills ready for real-world application.",
  },
  {
    icon: GraduationCap,
    title: "Personalized Mentorship",
    text: "Receive guidance, constructive feedback and career advice from experienced industry professionals throughout your learning journey.",
  },
  {
    icon: Handshake,
    title: "Collaboration and Networking",
    text: "Engage with students, instructors and industry experts. Share ideas, participate in discussions and build valuable professional connections.",
  },
  {
    icon: Target,
    title: "Capstone Projects for Practical Mastery",
    text: "Apply what you've learned to solve real industry challenges. Build projects that demonstrate your understanding and add depth to your portfolio.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning Culture",
    text: "Stay connected with updated content, webinars and resources even after completing your certification.",
  },
  {
    icon: Globe2,
    title: "Industry Collaboration",
    text: "Gain real-world insights through guest lectures, workshops and collaborative projects with industry professionals.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data-Driven Decision-Making",
    text: "Learn to gather and analyze data and derive actionable insights to optimize digital marketing strategies and measure results.",
  },
  {
    icon: BrainCircuit,
    title: "Emerging Technologies",
    text: "Explore the impact of AI, machine learning and automation on digital marketing and understand how emerging technologies can support your work.",
  },
  {
    icon: MessageCircle,
    title: "Soft Skills Development",
    text: "Develop communication, teamwork and problem-solving skills that support effective collaboration in professional environments.",
  },
  {
    icon: Lightbulb,
    title: "Case Study Analysis",
    text: "Study real-world digital marketing campaigns, explore strategies and challenges, and develop a stronger strategic mindset.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical Digital Marketing Practices",
    text: "Understand responsible digital marketing, respect user privacy and learn the importance of maintaining ethical standards.",
  },
];

const SectionHeading = ({
  eyebrow,
  title,
  description,
  light = false,
}) => (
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
        FEATURE {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="text-xl font-bold text-[#173957] mt-3 mb-3">
        {item.title}
      </h3>

      <p className="text-slate-600 text-sm leading-7">{item.text}</p>
    </div>
  );
};

const DigitalMarketingCertificationCourse = () => {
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
              Eduratnam Professional Certification
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Digital Marketing
              <span className="block text-amber-400">
                Certification Course
              </span>
            </h1>

            <p className="mt-6 text-slate-300 text-base md:text-lg leading-8 max-w-3xl">
              Welcome to Eduratnam, where we empower individuals with the
              skills and knowledge needed to thrive in the dynamic world
              of digital marketing. Discover a comprehensive learning
              experience designed to support your professional growth.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-8 py-4 rounded-lg transition-all shadow-lg"
              >
                Enroll Now
                <ArrowRight size={19} />
              </a>

              <a
                href="#course-benefits"
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg transition-all"
              >
                Explore Course
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-bold">
              Learn With Eduratnam
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173957] mt-4 leading-tight">
              Your Gateway to Digital Marketing Excellence
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              At Eduratnam, we understand that the digital landscape is
              constantly evolving, and staying ahead of the curve is
              essential. Our digital marketing certification course is
              designed to equip you with the latest tools, strategies
              and techniques to navigate the ever-changing digital
              terrain successfully.
            </p>

            <p className="mt-5 text-slate-600 leading-8">
              Whether you're looking to begin your career or strengthen
              your existing professional skills, our learning experience
              is designed to help you turn your ambitions into action.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Learn from industry experts.",
                "Gain practical experience through projects.",
                "Follow customized learning paths.",
                "Develop knowledge for professional growth.",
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

          {/* SINGLE CONTENT IMAGE */}
          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-amber-400 rounded-2xl" />

            <img
              src={courseImage}
              alt="Eduratnam Digital Marketing Certification Course"
              className="relative w-full h-[350px] md:h-[480px] object-cover rounded-2xl shadow-2xl"
            />

            <div className="absolute -bottom-6 -left-5 md:-left-8 bg-white rounded-xl shadow-xl p-5 md:p-6 max-w-[270px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#173957] flex items-center justify-center text-amber-400">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#173957]">
                    Learn & Achieve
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

      {/* COURSE FEATURES */}
      <section id="course-benefits" className="py-20 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="The Learning Experience"
            title="What Makes Our Certification Course Different?"
            description="Discover a learning experience that combines expert knowledge, practical skills, flexible learning and professional community support."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courseFeatures.map((item, index) => (
              <FeatureCard item={item} index={index} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      {/* YOUR JOURNEY */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="bg-[#173957] rounded-3xl p-8 md:p-12 lg:p-14 text-white relative overflow-hidden">
            <div className="absolute -right-20 -top-28 w-80 h-80 border-[45px] border-white/5 rounded-full" />

            <div className="relative max-w-4xl">
              <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-bold">
                Your Journey Starts Here
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold mt-4">
                Turn Your Digital Marketing Ambitions into Reality
              </h2>

              <p className="text-slate-300 leading-8 mt-5">
                Embark on your digital marketing journey with Eduratnam
                and unlock a world of opportunities. Whether you aspire
                to become a digital marketing strategist, social media
                expert or SEO specialist, our courses provide the
                knowledge and skills to support your ambitions.
              </p>

              <p className="text-amber-400 font-semibold mt-5">
                Invest in your future, and let Eduratnam be your trusted
                partner in the pursuit of digital excellence.
              </p>

              <a
                href="/contact"
                className="inline-flex items-center gap-3 mt-8 bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold px-8 py-4 rounded-lg transition-all"
              >
                Start Your Journey
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE CERTIFICATION COURSE */}
      <section className="py-20 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Unlock Your Potential"
            title="Why Choose Our Certification Course?"
            description="Our comprehensive Digital Marketing Course is designed to help you develop the knowledge and practical skills needed in the digital landscape."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationBenefits.map((item) => (
              <div
                key={item.number}
                className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all"
              >
                <span className="text-amber-500 text-sm font-extrabold tracking-widest">
                  {item.number}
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
        </div>
      </section>

      {/* SUCCESS MISSION */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-bold">
              Your Success, Our Mission
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173957] mt-4 leading-tight">
              Transform Knowledge into Actionable Skills
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              At Eduratnam, your success is our mission. Our course is
              not just about acquiring knowledge; it's about transforming
              that knowledge into actionable skills that set you apart
              in the competitive digital marketing landscape.
            </p>

            <h3 className="text-xl font-bold text-[#173957] mt-8">
              Ready to Elevate Your Career?
            </h3>

            <p className="mt-3 text-slate-600 leading-8">
              Join Eduratnam today and embark on a transformative journey
              towards digital marketing excellence. Whether you're taking
              your first step or looking to level up, our course is your
              roadmap to professional growth.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-7 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-8 py-4 rounded-lg transition-all"
            >
              Enroll Now
              <ArrowRight size={19} />
            </a>
          </div>

          <div className="bg-[#f5f8fb] rounded-2xl p-8 md:p-10">
            <h3 className="text-2xl font-extrabold text-[#173957] mb-7">
              Your Learning Goals
            </h3>

            {[
              "Build a strong digital marketing foundation.",
              "Understand current tools and strategies.",
              "Gain practical project experience.",
              "Develop your professional portfolio.",
              "Strengthen your career opportunities.",
              "Continue learning as the industry evolves.",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3 mb-5">
                <CheckCircle2
                  className="text-amber-500 shrink-0 mt-1"
                  size={21}
                />
                <p className="text-slate-700 leading-7">{point}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EDURATNAM ADVANTAGE */}
      <section className="py-20 bg-[#102e48]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Unparalleled Learning for Unmatched Success"
            description="Our certification course is designed to help you keep up with the digital world and develop the confidence to move forward."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((item, index) => {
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
                    ADVANTAGE 0{index + 1}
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

      {/* APPROACH SECTION */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="Elevating Digital Mastery at Eduratnam"
            description="Our commitment goes beyond merely imparting knowledge. We cultivate a mindset of innovation, adaptability and excellence in every student."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {approachItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex gap-5 p-6 md:p-7 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center group-hover:bg-amber-400 group-hover:text-[#173957] transition-all">
                    <Icon size={25} />
                  </div>

                  <div>
                    <span className="text-amber-500 text-xs font-bold tracking-widest">
                      APPROACH {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-lg md:text-xl font-bold text-[#173957] mt-2 mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-7">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 bg-[#173957] relative overflow-hidden">
        <div className="absolute -right-20 -top-28 w-80 h-80 border-[45px] border-white/5 rounded-full" />
        <div className="absolute -left-20 -bottom-28 w-80 h-80 border-[45px] border-amber-400/10 rounded-full" />

        <div className="relative max-w-5xl mx-auto px-5 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400 text-[#173957] mb-7">
            <Rocket size={32} />
          </div>

          <span className="text-amber-400 text-xs uppercase tracking-[0.25em] font-bold">
            Transform Aspirations into Achievements
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-5 leading-tight">
            Ready to Propel Your Career?
          </h2>

          <p className="text-slate-300 mt-6 leading-8 text-base md:text-lg max-w-3xl mx-auto">
            Eduratnam invites you to embark on a transformative journey
            where knowledge meets action and potential transforms into
            proficiency. Our Digital Marketing Certification Course
            is designed to support your success in the dynamic world
            of digital marketing.
          </p>

          <p className="text-amber-400 font-bold text-lg mt-6">
            Enroll Now and Unleash Your Digital Potential!
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 px-9 py-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold transition-all shadow-xl"
          >
            Get Started Today
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingCertificationCourse;
