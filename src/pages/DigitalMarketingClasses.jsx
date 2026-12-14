
import React from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  Target,
  Award,
  Search,
  Share2,
  MousePointerClick,
  PenTool,
  BarChart3,
  Lightbulb,
  Briefcase,
  Laptop,
  Clock,
  CheckCircle2,
  Globe,
  MessageCircle,
  TrendingUp,
  Video,
  HeartHandshake,
  Rocket,
  Sparkles,
  Network,
  RefreshCw,
  BookMarked,
  BadgeCheck,
} from "lucide-react";

const DigitalMarketingClasses = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Expert Instructors",
      desc: "Learn from industry experts and seasoned professionals who bring real-world experience and practical insights into every class.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      desc: "Explore SEO, social media marketing, content marketing, PPC advertising, analytics and other essential digital marketing topics.",
    },
    {
      icon: Target,
      title: "Hands-On Learning",
      desc: "Apply your knowledge through practical projects, exercises and real-world case studies.",
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      desc: "Choose learning options that fit your personal schedule, professional commitments and learning pace.",
    },
    {
      icon: Award,
      title: "Industry-Relevant Certifications",
      desc: "Build your professional profile with course completion credentials and demonstrate your learning achievements.",
    },
    {
      icon: Users,
      title: "Learning Community",
      desc: "Connect with fellow learners, participate in discussions and exchange knowledge in a collaborative environment.",
    },
  ];

  const differentiators = [
    {
      icon: TrendingUp,
      title: "Industry-Relevant Curriculum",
      desc: "Learn the latest digital marketing strategies, tools and technologies through a curriculum designed around current industry requirements.",
    },
    {
      icon: Briefcase,
      title: "Real-World Expertise",
      desc: "Gain practical insights from experienced professionals through industry examples, case studies and guided learning.",
    },
    {
      icon: Laptop,
      title: "Hands-On Projects",
      desc: "Work on practical assignments, campaign planning and website optimization exercises to develop applicable skills.",
    },
    {
      icon: Clock,
      title: "Flexible Learning Options",
      desc: "Explore structured and self-paced learning options designed to accommodate different lifestyles and schedules.",
    },
    {
      icon: MessageCircle,
      title: "Interactive Learning Community",
      desc: "Collaborate with learners, mentors and professionals through discussions, networking and knowledge sharing.",
    },
    {
      icon: BadgeCheck,
      title: "Career-Boosting Certifications",
      desc: "Strengthen your professional profile with course completion credentials that showcase your learning and dedication.",
    },
  ];

  const courses = [
    {
      number: "01",
      icon: Lightbulb,
      title: "Digital Marketing Fundamentals",
      tagline: "Unlock the Basics, Master the Essentials",
      desc: "Understand the core principles of digital marketing, including SEO, social media marketing, email marketing and content strategy. Ideal for beginners who want to build a strong foundation.",
      topics: ["SEO Basics", "Social Media", "Email Marketing", "Content Strategy"],
    },
    {
      number: "02",
      icon: Search,
      title: "Search Engine Optimization (SEO) Mastery",
      tagline: "Rise to the Top of Search Rankings",
      desc: "Explore keyword research, on-page SEO, off-page optimization and website improvement techniques to increase organic search visibility.",
      topics: ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO"],
    },
    {
      number: "03",
      icon: Share2,
      title: "Social Media Marketing Strategies",
      tagline: "Craft, Connect, Convert",
      desc: "Learn to create engaging content, build a recognizable brand presence and use social media platforms to support business growth.",
      topics: ["Social Content", "Brand Building", "Campaign Planning", "Engagement"],
    },
    {
      number: "04",
      icon: MousePointerClick,
      title: "Pay-Per-Click (PPC) Advertising",
      tagline: "Maximize ROI with Targeted Campaigns",
      desc: "Understand paid advertising, create compelling ad copies, manage campaign budgets and explore platforms such as Google Ads and social media advertising.",
      topics: ["Google Ads", "Ad Copywriting", "Campaign Setup", "Budget Management"],
    },
    {
      number: "05",
      icon: PenTool,
      title: "Content Marketing Excellence",
      tagline: "Tell Your Story, Captivate Your Audience",
      desc: "Discover how to create meaningful content, write compelling blog posts and develop content calendars that connect with your target audience.",
      topics: ["Content Creation", "Blog Writing", "Content Calendar", "Content Strategy"],
    },
    {
      number: "06",
      icon: BarChart3,
      title: "Analytics and Data-Driven Decision Making",
      tagline: "Transform Data into Actionable Insights",
      desc: "Learn to interpret analytics, monitor key performance indicators and make informed decisions to improve marketing performance.",
      topics: ["Analytics", "KPI Tracking", "Performance Reports", "Optimization"],
    },
    {
      number: "07",
      icon: Rocket,
      title: "Digital Marketing Masterclass",
      tagline: "Integrate, Innovate, Excel",
      desc: "Explore an integrated learning experience covering multiple areas of digital marketing to develop a comprehensive understanding of online marketing.",
      topics: ["SEO", "Social Media", "PPC Advertising", "Analytics"],
    },
  ];

  const approach = [
    {
      icon: Target,
      title: "Practical Learning for Real-World Application",
      desc: "Our courses prioritize hands-on experiences that simulate real-world scenarios. Learn campaign creation, website optimization and practical marketing techniques.",
    },
    {
      icon: Globe,
      title: "Industry-Backed Curriculum",
      desc: "Explore relevant learning content aligned with digital marketing trends, tools and technologies.",
    },
    {
      icon: BookOpen,
      title: "Personalized Learning Paths",
      desc: "Follow a learning journey that matches your experience, skill level, interests and professional goals.",
    },
    {
      icon: Video,
      title: "Engaging and Interactive Content",
      desc: "Learn through video lectures, quizzes, group discussions and hands-on projects in an engaging learning environment.",
    },
    {
      icon: HeartHandshake,
      title: "Instructor-Guided Mentorship",
      desc: "Benefit from instructor guidance, constructive feedback and practical insights throughout your learning journey.",
    },
    {
      icon: RefreshCw,
      title: "Continuous Learning and Updates",
      desc: "Stay informed with ongoing learning resources, industry updates and additional educational content.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-20 w-96 h-96 border-[55px] border-white/5 rounded-full" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 border-[55px] border-amber-400/10 rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-amber-300 px-4 py-2 rounded-full text-sm font-bold mb-7">
              <GraduationCap size={18} />
              EDURATNAM DIGITAL EDUCATION
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-7">
              Digital Marketing
              <span className="block text-amber-400">Classes</span>
            </h1>

            <p className="text-lg text-slate-200 leading-8 mb-8 max-w-xl">
              Eduratnam – Your Gateway to Excellence in Digital Marketing!
              Unlock the secrets of the ever-evolving digital landscape
              with comprehensive classes designed to help you learn,
              practice and grow.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
              >
                Enroll Today <ArrowRight size={19} />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
              >
                Explore Courses
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-amber-400" />
                Practical Learning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-amber-400" />
                Expert Guidance
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-amber-400" />
                Career Focused
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 bg-amber-400/20 blur-3xl rounded-full" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam digital marketing classes"
              className="relative w-full h-[350px] sm:h-[460px] object-cover rounded-3xl shadow-2xl border-4 border-white/10"
            />
            <div className="absolute -bottom-6 left-5 sm:left-8 bg-white text-[#173957] p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <BookOpen className="text-amber-600" size={27} />
                </div>
                <div>
                  <p className="font-extrabold text-lg">Learn & Grow</p>
                  <p className="text-sm text-slate-500">Build Digital Skills</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              About Eduratnam
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
              Your Partner in Digital Marketing Excellence
            </h2>
            <p className="text-slate-600 leading-8 mb-5">
              At Eduratnam, we understand that the digital world is
              constantly evolving, and staying ahead requires continuous
              learning. That is why we offer comprehensive classes designed
              to empower individuals with the knowledge and skills needed
              to thrive in the competitive online landscape.
            </p>
            <p className="text-slate-600 leading-8">
              We are not just an online learning platform; we are your
              partners in success, guiding you through the intricacies
              of digital marketing and helping you turn your potential
              into practical expertise.
            </p>
          </div>

          <div className="bg-[#f5f8fb] p-8 sm:p-10 rounded-3xl border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-[#173957] flex items-center justify-center mb-6">
              <Target className="text-amber-400" size={28} />
            </div>
            <h3 className="text-2xl font-extrabold text-[#173957] mb-5">
              Our Mission
            </h3>
            <p className="text-slate-600 leading-8">
              Our mission at Eduratnam is to empower individuals and
              businesses with the expertise to navigate the digital
              realm successfully. We aim to bridge the gap between
              theory and practical application, ensuring that our
              students can understand digital marketing principles
              and implement them effectively.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-7 font-bold text-[#173957] hover:text-amber-600 transition"
            >
              Start Learning <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* LEARNING HIGHLIGHTS */}
      <section className="py-24 bg-[#f5f8fb] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              The Eduratnam Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              A Complete Digital Marketing Learning Experience
            </h2>
            <p className="text-slate-600 leading-7">
              Discover an educational environment that combines
              comprehensive knowledge, practical training and
              professional development.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                  <div className="w-14 h-14 bg-[#173957] rounded-2xl flex items-center justify-center mb-6">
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

      {/* WHY EDURATNAM */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              What Sets Apart Eduratnam's Digital Marketing Classes?
            </h2>
            <p className="text-slate-600 leading-7">
              Discover what makes our learning experience different
              and why Eduratnam can be your partner in digital
              marketing education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-xl transition"
                >
                  <div className="w-13 h-13 w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-6 group-hover:bg-[#173957] transition">
                    <Icon className="text-amber-600 group-hover:text-amber-400" size={27} />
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

      {/* ENROLL CTA */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto bg-[#173957] rounded-3xl p-9 sm:p-14 text-white relative overflow-hidden">
          <div className="absolute -right-20 -top-24 w-80 h-80 rounded-full border-[45px] border-white/5" />
          <div className="relative max-w-3xl">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-sm">
              Enroll Today, Transform Tomorrow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-6">
              Turn Your Digital Marketing Potential into Proficiency
            </h2>
            <p className="text-slate-200 leading-8 mb-8">
              Join Eduratnam on a transformative learning journey where
              theory meets application. Develop valuable skills and
              position yourself to explore opportunities in the
              evolving digital marketing landscape.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-7 py-4 rounded-xl transition"
            >
              Enroll Now <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
                Explore Our Courses
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
                Explore Our Comprehensive Digital Marketing Courses
              </h2>
              <p className="text-slate-600 leading-8">
                At Eduratnam, we believe in providing a diverse and robust
                set of digital marketing courses to meet the unique needs
                and aspirations of our learners. Whether you are a beginner
                or an experienced professional, our courses support your
                digital marketing learning journey.
              </p>
            </div>
            <div>
              <img
                src="https://eduratnam.com/assets/images/course/1.jpg"
                alt="Eduratnam digital marketing course"
                className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <div
                  key={course.number}
                  className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl transition"
                >
                  <div className="flex items-start gap-5 mb-5">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#173957] flex items-center justify-center">
                      <Icon className="text-amber-400" size={27} />
                    </div>
                    <div>
                      <span className="text-amber-600 font-extrabold text-sm">
                        COURSE {course.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#173957] mt-1">
                        {course.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-amber-700 font-semibold mb-3">
                    {course.tagline}
                  </p>
                  <p className="text-slate-600 leading-7 mb-6">
                    {course.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic, index) => (
                      <span
                        key={index}
                        className="text-xs font-semibold bg-[#f1f5f9] text-[#173957] px-3 py-2 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-8 py-4 rounded-xl transition"
            >
              Explore Enrollment <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Our Teaching Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-5">
              Eduratnam's Approach to Digital Marketing Education
            </h2>
            <p className="text-slate-600 leading-7">
              We don't just teach digital marketing; we cultivate
              expertise, encourage innovation and empower individuals
              to thrive in the digital landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {approach.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex gap-5 bg-white border border-slate-100 rounded-2xl p-7 hover:shadow-lg transition"
                >
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-amber-100 flex items-center justify-center">
                    <Icon className="text-amber-600" size={26} />
                  </div>
                  <div>
                    <div className="text-amber-600 font-extrabold text-sm mb-2">
                      APPROACH {String(index + 1).padStart(2, "0")}
                    </div>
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

      {/* COMMUNITY */}
      <section className="py-24 px-6 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-amber-600 uppercase tracking-widest font-bold text-sm">
              Learn Together, Grow Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173957] mt-4 mb-6">
              Join the Eduratnam Community
            </h2>
            <p className="text-slate-600 leading-8 mb-5">
              Eduratnam is not just an educational platform; it is a
              community of like-minded individuals passionate about
              digital marketing. Connect with fellow learners, share
              experiences and network with industry professionals.
            </p>
            <p className="text-slate-600 leading-8 mb-8">
              Your journey with Eduratnam extends beyond the classroom,
              creating a supportive environment that encourages growth,
              collaboration and continuous learning.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#173957] hover:bg-[#102e48] text-white font-bold px-7 py-4 rounded-xl transition"
            >
              Become a Learner <ArrowRight size={19} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-[#173957] text-white p-7 rounded-3xl min-h-48 flex flex-col justify-between">
              <Users className="text-amber-400" size={34} />
              <div>
                <h3 className="font-bold text-lg">Community</h3>
                <p className="text-sm text-slate-300 mt-2">
                  Connect and collaborate
                </p>
              </div>
            </div>
            <div className="bg-amber-400 text-[#173957] p-7 rounded-3xl min-h-48 flex flex-col justify-between mt-10">
              <Lightbulb size={34} />
              <div>
                <h3 className="font-bold text-lg">Innovation</h3>
                <p className="text-sm text-[#173957]/80 mt-2">
                  Discover new ideas
                </p>
              </div>
            </div>
            <div className="bg-white border border-slate-200 p-7 rounded-3xl min-h-48 flex flex-col justify-between">
              <Network className="text-amber-600" size={34} />
              <div>
                <h3 className="font-bold text-lg text-[#173957]">Networking</h3>
                <p className="text-sm text-slate-500 mt-2">
                  Build meaningful connections
                </p>
              </div>
            </div>
            <div className="bg-[#e9f0f6] p-7 rounded-3xl min-h-48 flex flex-col justify-between mt-10">
              <Rocket className="text-[#173957]" size={34} />
              <div>
                <h3 className="font-bold text-lg text-[#173957]">Growth</h3>
                <p className="text-sm text-slate-600 mt-2">
                  Move towards your goals
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-[#102e48] text-white text-center py-24 px-6 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 flex items-center justify-center mx-auto mb-7">
            <Sparkles className="text-[#102e48]" size={32} />
          </div>

          <span className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Your Future Starts Here
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold mt-4 mb-6">
            Begin Your Digital Marketing Journey with Eduratnam
          </h2>

          <p className="text-slate-200 leading-8 mb-9">
            Explore our courses, develop practical skills and become
            part of a learning community that inspires growth.
            Enroll today and take your first step towards digital
            marketing excellence.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-9 py-4 rounded-xl transition"
          >
            Get Started Today <ArrowRight size={19} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingClasses;
