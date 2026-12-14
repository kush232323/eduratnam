
import React from "react";
import {
  BookOpen,
  Target,
  Users,
  Award,
  Monitor,
  Clock,
  Search,
  Share2,
  MousePointerClick,
  BarChart3,
  Lightbulb,
  CheckCircle,
  ArrowRight,
  GraduationCap,
  MessageCircle,
  BriefcaseBusiness,
  TrendingUp,
  Sparkles,
  Laptop,
  HeartHandshake,
  Rocket,
} from "lucide-react";

const imageUrl = "https://eduratnam.com/assets/images/course/1.jpg";

const benefits = [
  {
    icon: <BookOpen />,
    title: "Cutting-Edge Curriculum",
    text: "Learn the latest digital marketing insights and strategies through an industry-focused curriculum that evolves with the changing digital landscape.",
  },
  {
    icon: <Monitor />,
    title: "Interactive Learning",
    text: "Explore interactive modules, practical case studies and real-world projects that help you apply concepts confidently.",
  },
  {
    icon: <Users />,
    title: "Expert Instructors",
    text: "Learn from experienced digital marketing professionals and gain valuable insights beyond traditional textbooks.",
  },
  {
    icon: <Clock />,
    title: "Flexibility and Convenience",
    text: "Study at your own pace and from the comfort of your home. Our online learning experience fits around your schedule.",
  },
];

const courses = [
  {
    icon: <Target />,
    title: "Digital Marketing Fundamentals",
    text: "Build a strong foundation in digital marketing, covering SEO, social media marketing, email campaigns and analytics.",
  },
  {
    icon: <Search />,
    title: "Advanced Strategies in SEO",
    text: "Explore advanced search engine optimization techniques to improve website visibility and drive organic traffic.",
  },
  {
    icon: <Share2 />,
    title: "Social Media Mastery",
    text: "Discover strategies to build a strong online presence, engage audiences and grow businesses through social platforms.",
  },
  {
    icon: <MousePointerClick />,
    title: "Pay-Per-Click (PPC) Advertising",
    text: "Learn to create effective advertising campaigns and work with platforms such as Google Ads and Facebook Ads.",
  },
  {
    icon: <BarChart3 />,
    title: "Analytics and Data-driven Decision Making",
    text: "Understand campaign performance, track user behaviour and convert data into actionable marketing insights.",
  },
];

const approach = [
  {
    number: "01",
    title: "Innovative Learning Methodologies",
    text: "Interactive modules, gamified lessons and real-world simulations make learning dynamic and engaging.",
  },
  {
    number: "02",
    title: "Practical Application Over Theory",
    text: "Work with practical projects and case studies that simulate real digital marketing challenges.",
  },
  {
    number: "03",
    title: "Industry-Relevant Curriculum",
    text: "Learn from course content designed around current digital marketing trends and industry requirements.",
  },
  {
    number: "04",
    title: "Expert Instructors for Personalized Learning",
    text: "Gain guidance, practical tips and mentorship from experienced digital marketing professionals.",
  },
  {
    number: "05",
    title: "Community Collaboration",
    text: "Connect with learners and professionals, exchange ideas and participate in meaningful discussions.",
  },
  {
    number: "06",
    title: "Continuous Support and Feedback",
    text: "Receive ongoing support and constructive feedback to help you overcome challenges and improve.",
  },
];

const differentiators = [
  {
    icon: <Lightbulb />,
    title: "Innovative Learning Approach",
    text: "Engaging learning methods designed around real-world digital marketing scenarios.",
  },
  {
    icon: <Award />,
    title: "Industry-Expert Instructors",
    text: "Learn from professionals with practical experience in online promotion and marketing.",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Practical Application",
    text: "Develop skills that can be applied to professional projects and entrepreneurial activities.",
  },
  {
    icon: <Laptop />,
    title: "Flexibility and Accessibility",
    text: "Access online learning at your convenience and progress at your own pace.",
  },
];

const portfolio = [
  "Digital Marketing Fundamentals",
  "Advanced Strategies in SEO",
  "Social Media Mastery",
  "Pay-Per-Click (PPC) Advertising",
  "Analytics and Data-driven Decision Making",
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className={`mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] ${light ? "text-amber-300" : "text-amber-600"}`}>
        {eyebrow}
      </span>
      <h2 className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#173957]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-8 ${light ? "text-blue-100/80" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function BestOnlineDigitalMarketingCourses() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">

      {/* HERO */}
      <section className="relative isolate bg-[#102e48]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300">
              <Sparkles size={16} />
              Learn. Practice. Grow.
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Best Online
              <span className="block text-amber-300">Digital Marketing</span>
              Courses
            </h1>

            <p className="mt-6 text-lg font-semibold text-blue-100">
              Eduratnam - Empowering Your Digital Journey!
            </p>

            <p className="mt-4 max-w-xl leading-8 text-blue-100/80">
              Unlock the doors to success with Eduratnam's best online digital
              marketing courses. Develop the skills and knowledge needed to
              thrive in today's dynamic digital business landscape.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-7 py-4 font-bold text-[#102e48] shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-300"
              >
                Enroll Today <ArrowRight size={19} />
              </a>
              <a
                href="#courses"
                className="rounded-lg border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#102e48]"
              >
                Explore Courses
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-blue-100/80">
              <span className="flex items-center gap-2"><CheckCircle size={17} className="text-amber-300" /> Practical Learning</span>
              <span className="flex items-center gap-2"><CheckCircle size={17} className="text-amber-300" /> Expert Guidance</span>
              <span className="flex items-center gap-2"><CheckCircle size={17} className="text-amber-300" /> Flexible Learning</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-3xl border border-amber-300/30" />
            <img
              src={imageUrl}
              alt="Eduratnam digital marketing education"
              className="relative h-[330px] w-full rounded-2xl object-cover shadow-2xl sm:h-[440px]"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-xl border border-white/20 bg-white p-5 shadow-xl sm:left-8 sm:right-8">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                  <GraduationCap size={30} />
                </div>
                <div>
                  <h3 className="font-bold text-[#173957]">Build Your Digital Future</h3>
                  <p className="mt-1 text-sm text-slate-500">Learn skills for the digital era.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">Welcome to Eduratnam</span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
            Your Partner in Digital Marketing Education
          </h2>
          <p className="mx-auto mt-6 max-w-4xl text-base leading-8 text-slate-600">
            Welcome to Eduratnam, where innovation meets education in the
            ever-evolving realm of digital marketing. We are more than a
            learning platform; we are your partner on the journey to mastering
            the art and science of online promotion. We believe knowledge is
            the key to empowerment, and digital marketing proficiency is
            essential in today's digital age.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Eduratnam Advantage"
            title="Why Choose Eduratnam?"
            description="Discover a learning experience built around practical knowledge, industry insights and flexibility."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, index) => (
              <div key={item.title} className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#173957] text-amber-300 transition group-hover:bg-amber-400 group-hover:text-[#173957]">
                  {React.cloneElement(item.icon, { size: 27 })}
                </div>
                <span className="text-sm font-bold text-amber-600">0{index + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-[#173957]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore Our Learning Programs"
            title="Our Digital Marketing Courses"
            description="Build your knowledge across essential digital marketing disciplines with our comprehensive course portfolio."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <div key={course.title} className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-[#173957]">
                    {React.cloneElement(course.icon, { size: 27 })}
                  </div>
                  <span className="text-3xl font-black text-slate-100">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#173957]">{course.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{course.text}</p>
                <a href="/contact" className="mt-6 inline-flex items-center gap-2 font-bold text-amber-700 transition group-hover:gap-3">
                  Learn More <ArrowRight size={17} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & COMMITMENT */}
      <section className="bg-[#102e48] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-[#102e48]">
              <Rocket size={29} />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-amber-300">Our Vision</span>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Empowering Digital Possibilities</h2>
            <p className="mt-5 leading-8 text-blue-100/80">
              Eduratnam envisions a world where individuals and businesses
              harness the full potential of digital marketing to achieve
              unprecedented success. We aim to bridge the gap between ambition
              and accomplishment through meaningful online learning experiences.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-400 text-[#102e48]">
              <Award size={29} />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-amber-300">Our Commitment</span>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Committed to Excellence</h2>
            <p className="mt-5 leading-8 text-blue-100/80">
              Our courses are designed to deliver theoretical knowledge along
              with practical skills. We believe in the transformative power of
              education and its ability to help individuals move confidently
              towards their professional goals.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Discover Our Difference"
            title="What Sets Eduratnam Apart?"
            description="We combine expert guidance, practical learning and accessible education to create a meaningful learning journey."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {differentiators.map((item) => (
              <div key={item.title} className="flex gap-5 rounded-2xl bg-slate-50 p-7 transition hover:bg-amber-50">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#173957] text-amber-300">
                  {React.cloneElement(item.icon, { size: 26 })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#173957]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSE PORTFOLIO */}
      <section className="bg-amber-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">Learn With Confidence</span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#173957] sm:text-4xl">
              Eduratnam's Course Portfolio
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Explore digital marketing subjects designed to help you
              understand online promotion, search visibility, audience
              engagement, paid advertising and performance measurement.
            </p>
            <a href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#173957] px-7 py-4 font-bold text-white transition hover:bg-[#102e48]">
              Explore Learning Opportunities <ArrowRight size={18} />
            </a>
          </div>

          <div className="space-y-3">
            {portfolio.map((item, index) => (
              <div key={item} className="flex items-center gap-4 rounded-xl border border-amber-100 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-bold text-[#173957]">
                  0{index + 1}
                </span>
                <span className="font-semibold text-[#173957]">{item}</span>
                <CheckCircle className="ml-auto shrink-0 text-amber-600" size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR DISTINCT APPROACH */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Nurturing Digital Excellence"
            title="Our Distinct Approach to Learning"
            description="Our approach goes beyond delivering courses. We focus on nurturing digital excellence through a combination of knowledge, practical experience and continuous guidance."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {approach.map((item) => (
              <div key={item.number} className="rounded-2xl border border-slate-200 p-7 transition hover:border-amber-400 hover:shadow-lg">
                <span className="text-4xl font-black text-amber-400">{item.number}</span>
                <h3 className="mt-4 text-xl font-bold text-[#173957]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="bg-slate-50 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173957] text-amber-300">
            <HeartHandshake size={32} />
          </div>
          <span className="mt-6 inline-block text-sm font-bold uppercase tracking-[0.2em] text-amber-600">Grow Together</span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#173957] sm:text-4xl">
            Join the Eduratnam Community
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Eduratnam is more than an educational platform; it is a community
            of aspiring digital marketers, experienced professionals and
            industry experts. Connect with like-minded individuals, participate
            in discussions, exchange ideas and stay updated on the latest
            digital marketing trends.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#173957] shadow-sm"><Users size={17} /> Collaboration</span>
            <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#173957] shadow-sm"><MessageCircle size={17} /> Discussions</span>
            <span className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#173957] shadow-sm"><TrendingUp size={17} /> Continuous Growth</span>
          </div>
        </div>
      </section>

      {/* PROMISE */}
      <section className="bg-[#173957] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">Our Promise</span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Your Success Story Begins Here
          </h2>
          <p className="mt-6 leading-8 text-blue-100/80">
            As you embark on your digital marketing journey with Eduratnam,
            you are not just gaining skills; you are building knowledge and
            confidence to pursue opportunities in the digital era. Our
            commitment is to support your learning journey and help you
            develop a competitive advantage.
          </p>
          <p className="mt-5 font-semibold text-amber-300">
            Eduratnam - Empowering Your Digital Future!
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-amber-400 px-5 py-20 sm:px-8">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/15" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#173957]">
            Start Your Journey Today
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#102e48] sm:text-5xl">
            Enroll in the Best Online Digital Marketing Courses
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#173957]/80">
            Don't miss the opportunity to elevate your digital marketing
            skills. Join Eduratnam, explore new possibilities and take the
            first step towards your digital future.
          </p>
          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#102e48] px-9 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#173957]"
          >
            Enroll Today <ArrowRight size={20} />
          </a>
          <p className="mt-8 text-lg font-extrabold text-[#102e48]">
            Eduratnam - Where Your Digital Success Begins!
          </p>
        </div>
      </section>

    </main>
  );
}
