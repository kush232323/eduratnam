
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CheckCircle2,
  GraduationCap,
  Laptop,
  Lightbulb,
  MessageCircle,
  Monitor,
  Network,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Video,
  Megaphone,
  FileText,
  BarChart3,
  Handshake,
  TrendingUp,
  Clock,
} from "lucide-react";

const DigitalMarketingCourseAndhraPradesh = () => {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert-Led Courses",
      text: "Learn from experienced digital marketing professionals. Understand industry trends, tools and strategies through expert-led instruction.",
    },
    {
      icon: Laptop,
      title: "Practical Learning",
      text: "Develop your skills through hands-on exercises, practical assignments, case studies and project-based learning.",
    },
    {
      icon: BookOpen,
      title: "Customized Curriculum",
      text: "Explore SEO, SEM, social media marketing, content marketing, analytics and other important areas of digital marketing.",
    },
    {
      icon: Monitor,
      title: "Modern Learning Infrastructure",
      text: "Learn in a supportive educational environment with access to relevant digital tools and technologies.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Placement Assistance",
      text: "Get career guidance, resume-building support, interview preparation and assistance in exploring internship and job opportunities.",
    },
    {
      icon: Clock,
      title: "Flexible Learning Options",
      text: "Choose suitable learning options, including online classes and weekend batches, depending on available schedules.",
    },
  ];

  const courseHighlights = [
    {
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      text: "Understand keyword research, on-page SEO, off-page SEO and technical SEO to improve website visibility and organic traffic.",
    },
    {
      icon: Megaphone,
      title: "Social Media Marketing",
      text: "Learn to create engaging campaigns, manage social media platforms and build a strong online brand presence.",
    },
    {
      icon: Target,
      title: "Pay-Per-Click (PPC) Advertising",
      text: "Explore paid advertising strategies, campaign creation, audience targeting and performance optimization.",
    },
    {
      icon: FileText,
      title: "Content Marketing",
      text: "Create useful content strategies that connect with target audiences, communicate brand value and improve engagement.",
    },
    {
      icon: BarChart3,
      title: "Analytics and Reporting",
      text: "Understand campaign data, measure marketing performance and use analytics to make informed decisions.",
    },
  ];

  const advantages = [
    {
      title: "Industry Expertise",
      text: "Our courses are designed around practical industry knowledge. Learn useful strategies, best practices and concepts from experienced professionals.",
    },
    {
      title: "Practical Learning Environment",
      text: "Go beyond theoretical concepts with practical exercises and assignments that help you understand how digital marketing works in real situations.",
    },
    {
      title: "Tailored Curriculum",
      text: "Explore a broad curriculum covering SEO, SEM, social media marketing, content marketing, analytics and other essential digital marketing skills.",
    },
    {
      title: "Modern Learning Facilities",
      text: "Access a supportive learning environment and relevant tools that help you experiment, practice and improve your digital marketing knowledge.",
    },
    {
      title: "Placement Assistance",
      text: "Receive career-oriented guidance, including resume preparation, interview support and assistance in exploring relevant job opportunities.",
    },
    {
      title: "Flexible Learning Options",
      text: "Balance your education with other commitments through suitable learning options, including online classes and weekend batches where available.",
    },
    {
      title: "Comprehensive Skill Development",
      text: "Develop a balanced skill set across SEO, social media, PPC advertising, content marketing and analytics for different digital marketing roles.",
    },
    {
      title: "Networking Opportunities",
      text: "Connect with fellow learners and digital marketing enthusiasts through learning activities, workshops and collaborative opportunities.",
    },
    {
      title: "Learning and Growth",
      text: "Build your knowledge through structured learning, practical exposure and continuous improvement as the digital marketing industry evolves.",
    },
  ];

  const approach = [
    {
      title: "Holistic Learning Experience",
      text: "Our approach combines theoretical knowledge with hands-on practice. Immersive exercises, assignments and real-world scenarios help you understand different aspects of digital marketing.",
    },
    {
      title: "Practical Application",
      text: "Apply your knowledge through hands-on exercises, case studies and live projects. Practical activities help bridge the gap between understanding a concept and using it effectively.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Explore important digital marketing topics and learn about changing trends, tools and technologies. The curriculum is designed to develop skills relevant to the modern digital environment.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Learn from experienced professionals who can share practical insights, useful techniques and industry knowledge to support your learning journey.",
    },
    {
      title: "Personalized Guidance",
      text: "Every learner has different goals and learning requirements. Guidance and mentorship help you understand concepts, address difficulties and progress with confidence.",
    },
    {
      title: "Project-Based Learning",
      text: "Work on practical projects that simulate digital marketing challenges. Develop your problem-solving abilities and create work samples that can support your professional portfolio.",
    },
    {
      title: "Interactive Classrooms",
      text: "Participate in discussions, collaborative activities and interactive learning sessions. Exchange ideas with instructors and fellow learners in a supportive environment.",
    },
    {
      title: "Career Development Support",
      text: "Prepare for professional opportunities with career guidance, resume-building assistance, interview preparation and support in exploring relevant roles.",
    },
  ];

  const afterBenefits = [
    {
      icon: Award,
      title: "Course Completion Certificate",
      text: "Receive an Eduratnam course-completion certificate after successfully meeting the course requirements. It can help document your learning and completed training.",
    },
    {
      icon: BookOpen,
      title: "Learning Resources",
      text: "Access available learning resources such as study materials, e-books and other educational content to strengthen your understanding of digital marketing.",
    },
    {
      icon: Users,
      title: "Alumni and Learning Community",
      text: "Stay connected with fellow learners and alumni. Share knowledge, exchange experiences and explore opportunities for professional collaboration.",
    },
    {
      icon: TrendingUp,
      title: "Continued Learning",
      text: "Continue improving your skills through available workshops, refresher sessions and advanced learning opportunities.",
    },
    {
      icon: MessageCircle,
      title: "Career Counseling",
      text: "Get guidance on digital marketing career paths, specialization options and professional development based on your interests and goals.",
    },
    {
      icon: Handshake,
      title: "Job Placement Assistance",
      text: "Get support with resume preparation, interview readiness and exploring relevant internship and employment opportunities.",
    },
    {
      icon: Rocket,
      title: "Entrepreneurial Guidance",
      text: "Explore how digital marketing can support your business ideas, personal brand or freelance services with practical learning and guidance.",
    },
    {
      icon: Network,
      title: "Networking Opportunities",
      text: "Participate in available learning events and networking activities to connect with other learners and professionals.",
    },
    {
      icon: ShieldCheck,
      title: "Course Material Access",
      text: "Revisit course concepts using learning materials made available under the applicable course access terms.",
    },
  ];

  const SectionHeading = ({ eyebrow, children, center = false }) => (
    <div className={`mb-9 ${center ? "text-center" : ""}`}>
      <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[3px] text-amber-600">
        {eyebrow}
      </span>
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {children}
      </h2>
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-amber-500 ${
          center ? "mx-auto" : ""
        }`}
      />
    </div>
  );

  const ContentItem = ({ title, text, number }) => (
    <div className="group flex gap-5 border-b border-gray-200/80 py-6 last:border-0">
      {number && (
        <span className="shrink-0 pt-1 text-sm font-bold tracking-widest text-amber-600">
          {number}
        </span>
      )}
      <div>
        <h3 className="mb-2 text-lg font-bold text-[#173957] transition-colors group-hover:text-amber-600">
          {title}
        </h3>
        <p className="text-[15px] leading-[1.95] text-gray-600">{text}</p>
      </div>
    </div>
  );

  return (
    <main className="w-full overflow-hidden bg-white font-sans">
      {/* HERO BANNER */}
      <section
        className="relative flex min-h-[220px] items-center justify-center bg-cover bg-center px-5 py-14 md:min-h-[270px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/85" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </span>
          <h1 className="text-2xl font-bold leading-tight tracking-wide text-white sm:text-3xl md:text-5xl">
            Digital Marketing Course in Andhra Pradesh
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-200 md:text-base">
            Learn practical digital marketing skills and take the next step
            towards your digital career with Eduratnam.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-amber-500" />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-[3px] text-amber-600">
              Learn. Grow. Succeed.
            </span>
            <h2 className="mb-6 text-2xl font-bold leading-snug text-[#173957] md:text-[32px]">
              Welcome to Eduratnam - Your Gateway to Digital Success!
            </h2>
            <p className="text-[15px] leading-[2.1] text-gray-600 md:text-base">
              Unlock the doors to a thriving career with our comprehensive{" "}
              <strong className="text-[#173957]">
                Digital Marketing course in Andhra Pradesh
              </strong>
              . At Eduratnam, we understand the dynamic landscape of the
              digital world and are committed to empowering you with the
              knowledge and skills needed to excel in the field of digital
              marketing.
            </p>
            <div className="mt-8 h-[2px] w-20 bg-amber-500" />
          </div>

          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-amber-400/60" />
            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course"
              className="relative z-10 max-h-[390px] w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-5 left-5 z-20 rounded-xl bg-[#173957] px-6 py-4 shadow-lg">
              <p className="text-sm font-semibold text-white">Eduratnam</p>
              <p className="mt-1 text-xs tracking-wide text-amber-400">
                Empowering Education
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE FEATURES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="Learning Experience">
            Build Your Digital Marketing Skills with Eduratnam
          </SectionHeading>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-[#173957] group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.9] text-gray-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COURSE HIGHLIGHTS */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="Course Highlights">
            Explore What You Will Learn
          </SectionHeading>

          <p className="mb-8 max-w-3xl text-[15px] leading-[2] text-gray-600">
            Our Digital Marketing course covers essential concepts and
            practical skills to help you understand how businesses build,
            manage and grow their online presence.
          </p>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {courseHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-gray-200 bg-white p-7 transition duration-300 hover:border-amber-400 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#173957] text-amber-400">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-[#173957]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.9] text-gray-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl bg-[#173957] p-8 text-white shadow-xl md:p-10">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Start Your Journey
            </span>
            <h3 className="mb-4 text-2xl font-bold">
              Turn Your Passion into Digital Marketing Skills
            </h3>
            <p className="max-w-3xl text-[15px] leading-[2] text-gray-200">
              Enroll in our Digital Marketing course in Andhra Pradesh and
              embark on a journey towards a rewarding career in the digital
              realm. Join Eduratnam and develop the knowledge and practical
              skills needed to move forward with confidence.
            </p>
            <a
              href="/contact"
              className="mt-7 inline-flex items-center gap-3 rounded-lg bg-amber-500 px-7 py-3.5 text-sm font-bold text-[#102e48] transition hover:-translate-y-1 hover:bg-amber-400"
            >
              Take the First Step - Enroll Now <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="Why Choose Eduratnam">
            Why Choose Us for Your Digital Marketing Journey?
          </SectionHeading>

          <p className="mb-6 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we focus on providing a learning experience that
            combines industry knowledge, practical exposure and career-oriented
            guidance. Here are the reasons to consider us for your digital
            marketing education.
          </p>

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {advantages.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-white px-6 py-7 shadow-sm md:px-9">
            <p className="text-[15px] leading-[2] text-gray-700">
              Choose Eduratnam as your learning partner and develop the skills
              needed to navigate the ever-evolving world of digital marketing.
              Explore the course and take a positive step towards your
              professional goals.
            </p>
            <h3 className="mt-5 font-bold text-[#173957]">
              Take the first step towards success - Enroll with Eduratnam!
            </h3>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="Our Methodology">
            Our Approach to Digital Marketing Excellence in Andhra Pradesh
          </SectionHeading>

          <p className="mb-8 text-[15px] leading-[2] text-gray-600">
            At Eduratnam, we take pride in our unique approach to delivering
            a Digital Marketing course in Andhra Pradesh that goes beyond
            traditional education. Our methodology is designed to empower you
            with practical skills, industry insights and the confidence to
            navigate the competitive digital landscape.
          </p>

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {approach.map((item, index) => (
              <div
                key={index}
                className="border-t border-gray-200 py-7"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-bold text-[#173957]">{item.title}</h3>
                </div>
                <p className="text-[14px] leading-[1.9] text-gray-600 md:text-[15px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] px-6 py-7 md:px-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join Eduratnam's Digital Learning Journey
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Experience a learning approach where knowledge meets practical
              application. Join our Digital Marketing course in Andhra Pradesh
              and take a step towards a future filled with learning and
              professional possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* AFTER COURSE BENEFITS */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">
          <SectionHeading eyebrow="Beyond the Classroom">
            After-Course Benefits: Elevate Your Digital Marketing Career with
            Eduratnam
          </SectionHeading>

          <p className="mb-9 max-w-4xl text-[15px] leading-[2] text-gray-600">
            Completing our Digital Marketing course in Andhra Pradesh is the
            beginning of your continued learning journey. Explore the available
            resources, guidance and career-oriented support that can help you
            continue developing your skills after the course.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {afterBenefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#173957] text-amber-400">
                      <Icon size={23} />
                    </div>
                    <span className="text-sm font-bold tracking-widest text-amber-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-[#173957] transition group-hover:text-amber-600">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.9] text-gray-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Continue Growing with Eduratnam
            </h3>
            <p className="text-[15px] leading-[2] text-gray-600">
              Eduratnam aims to support learners beyond classroom education
              through available learning resources, career guidance and
              professional development opportunities. Build your knowledge,
              strengthen your skills and keep moving forward in the digital
              marketing landscape.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[4px] text-amber-400">
            EDURATNAM
          </span>
          <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
            Start Your Digital Marketing Journey Today!
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-300 md:text-base">
            Discover your potential, develop practical digital marketing
            skills and build your professional future with Eduratnam.
            Your journey towards digital excellence starts here.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-amber-500 px-9 py-3.5 text-sm font-bold text-[#102e48] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-amber-400"
          >
            Contact Us <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default DigitalMarketingCourseAndhraPradesh;
