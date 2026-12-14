
import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Lightbulb,
  MonitorPlay,
  Users,
  Target,
  TrendingUp,
  Laptop,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const imageUrl = "https://eduratnam.com/assets/images/course/1.jpg";

const features = [
  {
    icon: GraduationCap,
    title: "Passionate Instructors",
    text: "Learn from seasoned digital marketing professionals with practical industry experience and valuable insights.",
  },
  {
    icon: MonitorPlay,
    title: "Innovative Learning Environment",
    text: "Experience dynamic and interactive learning powered by modern technology and practical education.",
  },
  {
    icon: Users,
    title: "Student-Centric Approach",
    text: "Our courses are designed to meet different learning needs, whether you are a beginner or an experienced marketer.",
  },
  {
    icon: Award,
    title: "Commitment to Excellence",
    text: "We maintain high standards in course design and delivery to help learners meet industry expectations.",
  },
  {
    icon: HeartHandshake,
    title: "Community and Collaboration",
    text: "Connect with like-minded learners, share experiences, collaborate and grow together.",
  },
  {
    icon: TrendingUp,
    title: "Beyond Education",
    text: "We help individuals develop skills that contribute to career growth and business advancement.",
  },
];

const reasons = [
  {
    icon: BookOpen,
    title: "Expert-Led Courses",
    text: "Benefit from experienced professionals who bring real-world digital marketing knowledge into the classroom.",
  },
  {
    icon: Target,
    title: "Comprehensive Curriculum",
    text: "Explore SEO, social media marketing, content marketing, email marketing and other important digital marketing areas.",
  },
  {
    icon: Laptop,
    title: "Flexible Learning",
    text: "Access learning opportunities at your own pace, anytime and on devices that suit your lifestyle.",
  },
  {
    icon: Users,
    title: "Interactive Learning",
    text: "Participate in live webinars, discussion forums and collaborative learning activities.",
  },
  {
    icon: Award,
    title: "Industry-Recognized Certification",
    text: "Validate your learning with certification upon successful course completion.",
  },
  {
    icon: TrendingUp,
    title: "Stay Updated",
    text: "Learn with course content that is regularly updated to reflect changing industry trends, tools and strategies.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Support",
    text: "Get support with resume building, interview preparation and job placement assistance.",
  },
];

const approach = [
  {
    title: "Innovation Unleashed",
    text: "Our courses embrace modern technology to create an immersive and dynamic learning experience.",
  },
  {
    title: "Beyond Boundaries",
    text: "Connect with a global community of learners, exchange ideas and collaborate across geographical boundaries.",
  },
  {
    title: "Tailored for You",
    text: "Explore learning opportunities suited to your skill level and professional background.",
  },
  {
    title: "Tech-Infused Learning",
    text: "Experience technology-driven learning that reflects the evolving digital marketing landscape.",
  },
  {
    title: "Global Collaboration",
    text: "Broaden your perspectives by connecting and engaging with learners from different backgrounds.",
  },
  {
    title: "Customized Paths",
    text: "Build your own learning journey as a beginner, experienced marketer or entrepreneur.",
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
    <div className="group bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-[#173957] text-amber-400 flex items-center justify-center mb-6 group-hover:bg-amber-400 group-hover:text-[#173957] transition-all">
        <Icon size={27} />
      </div>

      <div className="text-xs font-bold text-amber-500 mb-3">
        0{index + 1}
      </div>

      <h3 className="text-xl font-bold text-[#173957] mb-3">
        {item.title}
      </h3>

      <p className="text-slate-600 leading-7 text-sm">
        {item.text}
      </p>
    </div>
  );
};

const DigitalMarketingTraining = () => {
  return (
    <main className="bg-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#102e48] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[50px] border-amber-400" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[50px] border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/40 bg-white/5 text-amber-300 text-sm font-semibold mb-7">
              <Sparkles size={16} />
              Eduratnam Digital Learning
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Digital Marketing
              <span className="block text-amber-400">Training</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold mt-6 text-slate-200">
              Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="mt-6 text-slate-300 text-base md:text-lg leading-8 max-w-3xl">
              Unlock the limitless potential of the digital landscape with
              comprehensive Digital Marketing Training. Our cutting-edge
              courses are designed to empower individuals and businesses to
              thrive in the dynamic world of online marketing.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-9 bg-amber-400 hover:bg-amber-300 text-[#102e48] font-bold px-8 py-4 rounded-lg transition-all shadow-lg"
            >
              Start Your Journey
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-bold">
              About Eduratnam
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#173957] mt-4 leading-tight">
              Empowering People Through Digital Education
            </h2>

            <p className="mt-6 text-slate-600 leading-8">
              At Eduratnam, we believe in the transformative power of
              education to shape futures and bridge the gap between ambition
              and achievement. Established with a vision to empower
              individuals with the skills and knowledge needed to conquer
              the digital realm, Eduratnam stands as a beacon of innovation
              in the field of digital marketing.
            </p>

            <div className="mt-8 p-6 rounded-2xl bg-[#f5f8fb] border-l-4 border-amber-400">
              <h3 className="text-xl font-bold text-[#173957]">
                Our Mission: Empowering Success in the Digital Age
              </h3>
              <p className="text-slate-600 leading-7 mt-3">
                Our mission is clear - to empower individuals and businesses
                with the expertise to thrive in the digital age. We are
                committed to providing high-quality, industry-relevant
                digital marketing training that not only educates but
                inspires.
              </p>
            </div>
          </div>

          {/* SINGLE CONTENT IMAGE */}
          <div className="relative">
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-amber-400 rounded-2xl" />
            <img
              src={imageUrl}
              alt="Eduratnam Digital Marketing Training"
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
                    Your digital journey starts here
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-20 bg-[#f5f8fb]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Why We Stand Out"
            title="The Eduratnam Learning Experience"
            description="More than a training platform, Eduratnam is a place where knowledge, innovation and collaboration come together."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <FeatureCard item={item} index={index} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Your Success Matters"
            title="Why Eduratnam for Digital Marketing Training?"
            description="Discover a learning experience designed to develop your knowledge, strengthen your skills and support your professional growth."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((item, index) => (
              <FeatureCard item={item} index={index} key={item.title} />
            ))}
          </div>

          <div className="mt-12 bg-[#173957] rounded-2xl p-8 md:p-10 text-white">
            <div className="max-w-4xl">
              <h3 className="text-2xl md:text-3xl font-extrabold">
                Your Partner in Digital Marketing Success
              </h3>

              <p className="mt-4 text-slate-300 leading-8">
                Whether you're a marketing professional looking to upskill,
                an entrepreneur wanting to boost your business's online
                presence, or a beginner eager to dive into the world of
                digital marketing, Eduratnam is your partner in success.
              </p>

              <p className="mt-4 font-semibold text-amber-400">
                Don't just follow trends; set them. Join Eduratnam's Digital
                Marketing Training today and embark on a journey towards
                digital excellence!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DISTINCTIVE APPROACH */}
      <section className="py-20 bg-[#102e48]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Our Distinctive Approach"
            title="Pioneering Digital Mastery for a Connected Tomorrow"
            description="We're not just redefining education; we're shaping the future of digital expertise. Eduratnam offers cutting-edge Digital Marketing Training that propels individuals and businesses to new heights of success."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approach.map((item, index) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-400 text-[#173957] flex items-center justify-center font-extrabold mb-5">
                  {index + 1}
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-300 leading-7 text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <span className="text-amber-500 uppercase tracking-[0.2em] text-xs font-bold">
                Beyond Education
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-[#173957] mt-4 leading-tight">
                Eduratnam's Impact: Shaping Digital Prowess
              </h2>

              <p className="mt-6 text-slate-600 leading-8">
                Eduratnam's impact goes beyond classrooms and webinars. We
                measure success not just by the knowledge imparted but by
                the tangible transformations in the lives and careers of
                our learners. Join Eduratnam and experience the ripple
                effect of digital prowess in your professional journey.
              </p>

              <h3 className="text-xl font-bold text-[#173957] mt-8">
                Our Commitment to Excellence
              </h3>

              <p className="mt-3 text-slate-600 leading-8">
                Eduratnam is synonymous with excellence. From meticulously
                designed courses to passionate instructors, every element
                is curated to ensure that you receive the best-in-class
                digital marketing training.
              </p>
            </div>

            <div className="bg-[#f5f8fb] rounded-2xl p-8 md:p-10">
              <h3 className="text-2xl font-extrabold text-[#173957] mb-7">
                What Your Journey Can Bring
              </h3>

              {[
                "Develop your digital marketing knowledge.",
                "Strengthen your professional skill set.",
                "Explore new career opportunities.",
                "Enhance your business's online presence.",
                "Stay informed about evolving digital trends.",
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
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24 bg-[#173957] relative overflow-hidden">
        <div className="absolute -right-20 -top-28 w-80 h-80 border-[45px] border-white/5 rounded-full" />
        <div className="absolute -left-20 -bottom-28 w-80 h-80 border-[45px] border-amber-400/10 rounded-full" />

        <div className="relative max-w-5xl mx-auto px-5 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400 text-[#173957] mb-7">
            <Globe2 size={32} />
          </div>

          <span className="text-amber-400 text-xs uppercase tracking-[0.25em] font-bold">
            Your Future Starts Here
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-5 leading-tight">
            Embark on Your Digital Odyssey with Eduratnam
          </h2>

          <p className="text-slate-300 mt-6 leading-8 text-base md:text-lg max-w-3xl mx-auto">
            Your journey to digital excellence begins here. Whether you're
            seeking to upskill, innovate in your business, or carve a new
            career path, Eduratnam is your trusted guide. Join us as we
            navigate the ever-changing currents of the digital landscape
            together.
          </p>

          <p className="text-amber-400 font-bold text-lg mt-6">
            Enroll Now and Unlock Your Digital Potential with Eduratnam.
            The Future Awaits – Will You Seize It?
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 mt-9 px-9 py-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#173957] font-extrabold transition-all shadow-xl"
          >
            Enroll Now
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingTraining;