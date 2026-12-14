
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Laptop,
  Lightbulb,
  MessageCircle,
  Monitor,
  Rocket,
  Search,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Mail,
  Megaphone,
  Globe,
  PlayCircle,
  Star,
  Brain,
  ChartNoAxesCombined,
  Handshake,
  Sparkles,
} from "lucide-react";

const courseImage =
  "https://eduratnam.com/assets/images/course/1.jpg";

const learningFeatures = [
  {
    icon: Users,
    title: "Expert Faculty",
    text: "Learn from experienced digital marketing professionals who share practical insights, industry knowledge and guidance.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    text: "Explore SEO, social media marketing, content marketing, email marketing, analytics and other important digital marketing areas.",
  },
  {
    icon: Laptop,
    title: "Hands-On Learning",
    text: "Strengthen your understanding through practical projects, case studies, campaign exercises and simulations.",
  },
  {
    icon: Award,
    title: "Course Completion Recognition",
    text: "Work towards completing your course and receive an Eduratnam course-completion certificate, subject to course requirements.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Support",
    text: "Explore resume guidance, interview preparation and career-oriented support to help prepare for professional opportunities.",
  },
  {
    icon: Monitor,
    title: "Flexible Learning Options",
    text: "Explore available online, in-person and blended learning formats according to your learning needs and schedule.",
  },
  {
    icon: Target,
    title: "Industry-Relevant Skills",
    text: "Develop an understanding of practical marketing strategies, tools and techniques used in the digital environment.",
  },
  {
    icon: TrendingUp,
    title: "Growth-Oriented Learning",
    text: "Build knowledge and confidence to explore digital marketing opportunities for your career or business.",
  },
];

const reasons = [
  {
    icon: GraduationCap,
    title: "Educational Excellence",
    text: "Learn through structured courses supported by practical knowledge and guidance from experienced faculty.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Learning",
    text: "Explore updated concepts, interactive teaching methods and practical activities relevant to digital marketing.",
  },
  {
    icon: Globe,
    title: "Holistic Approach",
    text: "Understand the digital ecosystem through SEO, social media, content, email marketing and analytics.",
  },
  {
    icon: Laptop,
    title: "Practical Application",
    text: "Connect theory with practice through projects, case studies and realistic marketing exercises.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Development",
    text: "Prepare for professional opportunities with resume guidance, interview preparation and career support.",
  },
  {
    icon: Monitor,
    title: "Learning Flexibility",
    text: "Choose from available learning formats that can accommodate different schedules and preferences.",
  },
  {
    icon: Users,
    title: "Eduratnam Community",
    text: "Connect with fellow learners, mentors and professionals to exchange knowledge and ideas.",
  },
];

const approachItems = [
  {
    title: "Practical Application Over Theory",
    text: "Learn by doing through real-world projects, case studies and simulations. Apply digital marketing concepts in practical situations.",
  },
  {
    title: "Industry-Relevant Curriculum",
    text: "Explore relevant trends, tools and best practices through learning content designed around the changing digital landscape.",
  },
  {
    title: "Personalized Learning Paths",
    text: "Choose suitable courses and learning formats according to your current knowledge, interests and professional goals.",
  },
  {
    title: "Mentorship and Guidance",
    text: "Get guidance from experienced professionals on marketing concepts, industry trends and career development.",
  },
  {
    title: "Continuous Learning Culture",
    text: "Develop the habit of continuous learning through updated learning resources, webinars and knowledge-sharing opportunities.",
  },
  {
    title: "Practical Tools and Resources",
    text: "Become familiar with digital marketing tools, platforms and analytics resources through practical learning activities.",
  },
  {
    title: "Outcome-Oriented Focus",
    text: "Build knowledge, confidence and practical understanding that can support your career development or business goals.",
  },
];

const uniqueApproach = [
  {
    icon: Search,
    title: "In-Depth Learning Modules",
    text: "Explore the core pillars of digital marketing, from search engine optimization to content creation and social media strategies.",
  },
  {
    icon: Target,
    title: "Hands-On Projects",
    text: "Apply concepts to practical marketing scenarios, campaign planning, data analysis and strategy development.",
  },
  {
    icon: Users,
    title: "Industry Insights",
    text: "Learn from experienced instructors and explore practical perspectives on digital marketing trends and challenges.",
  },
  {
    icon: Brain,
    title: "Personalized Learning",
    text: "Follow a learning path that suits your experience level and professional interests, whether you are a beginner or an experienced marketer.",
  },
  {
    icon: Handshake,
    title: "Mentorship for Success",
    text: "Receive guidance on learning progress, professional development and understanding the digital marketing industry.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Continuous Development",
    text: "Keep building your knowledge with updated resources and opportunities to connect with the learning community.",
  },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <span
        className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] ${
          light
            ? "border border-white/20 bg-white/10 text-amber-300"
            : "border border-amber-200 bg-amber-50 text-amber-700"
        }`}
      >
        <Sparkles size={14} />
        {eyebrow}
      </span>

      <h2
        className={`text-3xl font-extrabold leading-tight md:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#173957]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}

      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-amber-500" />
    </div>
  );
}

export default function DigitalMarketingClassesAndhraPradesh() {
  return (
    <main className="overflow-hidden bg-white text-slate-700">
      {/* HERO SECTION */}
      <section className="relative isolate bg-[#102e48]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.18),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(56,189,248,0.12),transparent_30%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300">
              <GraduationCap size={18} />
              Eduratnam Digital Learning
            </div>

            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              Digital Marketing Classes
              <span className="mt-2 block text-amber-400">
                in Andhra Pradesh
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Unlock the power of digital marketing with comprehensive
              learning, practical experience and expert guidance from
              Eduratnam. Develop the knowledge and skills to explore
              opportunities in the digital world.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-4 font-bold text-[#102e48] shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-400"
              >
                Enroll Today <ArrowRight size={19} />
              </a>

              <a
                href="#learning"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Learning <ChevronRight size={19} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-amber-400" />
                Practical Projects
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-amber-400" />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-amber-400" />
                Career Support
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] border border-amber-400/30" />

            <img
              src={courseImage}
              alt="Eduratnam digital marketing classes"
              className="relative h-[330px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[430px]"
            />

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/50 bg-white p-5 shadow-xl sm:left-10 sm:right-10">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                  <TrendingUp size={27} />
                </div>
                <div>
                  <h3 className="font-bold text-[#173957]">
                    Learn. Practice. Grow.
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Build your digital marketing knowledge with Eduratnam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING FEATURES */}
      <section id="learning" className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Your Learning Experience"
            title="Unlock the Power of Digital Marketing"
            description="Our digital marketing classes are designed to help beginners and professionals develop practical knowledge and understand the latest digital marketing concepts."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-xl"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="rounded-xl bg-[#173957] p-3 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-[#173957]">
                      <Icon size={25} />
                    </div>
                    <span className="text-2xl font-black text-slate-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src={courseImage}
              alt="Eduratnam digital education"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[460px]"
            />

            <div className="absolute -bottom-6 -right-3 rounded-2xl bg-[#173957] p-6 text-white shadow-xl sm:-right-6">
              <p className="text-3xl font-black text-amber-400">
                Eduratnam
              </p>
              <p className="mt-1 text-sm text-slate-200">
                Your Digital Learning Partner
              </p>
            </div>
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              About Us
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#173957] md:text-4xl">
              Transforming Futures Through Digital Excellence
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Welcome to Eduratnam, where we believe in empowering
              individuals to thrive in the digital age. Established with
              a passion for education and a commitment to learning
              excellence, Eduratnam aims to help learners understand the
              changing world of digital marketing.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our courses bring together important digital marketing
              disciplines, practical activities and guidance to create
              a meaningful learning experience for students with
              different backgrounds and career aspirations.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you are a beginner entering the industry or a
              professional looking to improve your skills, our learning
              approach is designed to help you take the next step.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#173957] transition hover:text-amber-600"
            >
              Connect With Eduratnam <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="bg-[#173957] px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">
              Our Vision
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Inspiring Growth Through Digital Knowledge
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              At Eduratnam, our vision is to encourage personal and
              professional growth in the digital world. We aspire to
              nurture a community of forward-thinking learners who
              understand the power of digital marketing and use their
              knowledge to create meaningful opportunities in their
              careers and businesses.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
            <div className="mb-6 inline-flex rounded-2xl bg-amber-500 p-4 text-[#173957]">
              <Lightbulb size={34} />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Empowering Digital Thinkers
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              We believe that practical knowledge, creative thinking and
              continuous learning can help individuals adapt to a rapidly
              evolving digital environment.
            </p>
          </div>
        </div>
      </section>

      {/* WHY EDURATNAM */}
      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Eduratnam"
            title="A Holistic Approach to Digital Learning"
            description="Discover the learning principles that shape the Eduratnam experience and help students build a strong foundation in digital marketing."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-[#173957]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-slate-50 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Learning Method"
            title="Nurturing Digital Mastery Through Practical Wisdom"
            description="We believe that mastering digital marketing requires more than theory. Our approach combines practical learning, strategic thinking and continuous development."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approachItems.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-amber-400 hover:shadow-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#173957] text-lg font-black text-amber-400 transition group-hover:bg-amber-500 group-hover:text-[#173957]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-lg font-bold text-[#173957]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUE APPROACH */}
      <section className="bg-[#102e48] px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Eduratnam Experience"
            title="Navigating Success Through Digital Marketing Mastery"
            description="Explore how our learning approach brings together essential digital marketing concepts, practical projects and professional guidance."
            light
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {uniqueApproach.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:border-amber-400/60 hover:bg-white/10"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-amber-500 p-3 text-[#102e48]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-24 text-center md:px-8">
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-amber-200" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-amber-200" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Rocket size={32} />
          </div>

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-amber-700">
            Your Digital Journey Begins Here
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight text-[#173957] md:text-5xl">
            Unlock Your Digital Potential with Eduratnam
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            Are you ready to explore the world of digital marketing?
            Join Eduratnam and experience a learning journey focused on
            practical knowledge, confidence and continuous improvement.
            Your digital success story begins here!
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#173957] px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#234d70]"
            >
              Enroll Now <ArrowRight size={19} />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#173957]/20 px-8 py-4 font-bold text-[#173957] transition hover:border-amber-500 hover:bg-amber-50"
            >
              Contact Us <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}