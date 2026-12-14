
import React from "react";

const DigitalMarketingOnlineClass = () => {
  const highlights = [
    "Search Engine Optimization (SEO)",
    "Social Media Marketing (SMM)",
    "Email Marketing",
    "Content Marketing",
    "Google Ads",
    "Analytics and Data Insights",
    "Mobile Marketing",
    "Influencer Marketing",
  ];

  const reasons = [
    {
      title: "Expert-Led Curriculum",
      text: "Our course is crafted by industry experts with years of hands-on experience in digital marketing. Stay ahead of the curve by learning the latest strategies, trends, and tools directly from professionals who have excelled in the field.",
    },
    {
      title: "Flexible Learning",
      text: "Life is busy, and we understand that. Eduratnam's Digital Marketing Online Class is designed to fit seamlessly into your schedule. Access the course content from anywhere, at any time, and learn at your own pace.",
    },
    {
      title: "Comprehensive Content",
      text: "From the fundamentals of digital marketing to advanced strategies, our course covers it all. Whether you're a beginner looking to build a strong foundation or an experienced marketer aiming to refine your skills, Eduratnam has the resources you need.",
    },
    {
      title: "Interactive Learning Experience",
      text: "Engage with the material through interactive lessons, practical exercises, and real-world case studies. Gain hands-on experience to reinforce your understanding of digital marketing concepts.",
    },
    {
      title: "Certification for Career Advancement",
      text: "Upon successful completion of the course, receive a prestigious Eduratnam Digital Marketing Certificate. Boost your resume, showcase your expertise, and open doors to exciting career opportunities.",
    },
    {
      title: "Networking Opportunities",
      text: "Connect with fellow learners, industry professionals, and our experienced instructors through our exclusive online community. Expand your network, share insights, and stay informed about the latest developments in the digital marketing landscape.",
    },
  ];

  const approach = [
    {
      title: "Industry-Relevant Curriculum",
      text: "Our approach begins with a carefully crafted curriculum that reflects the latest industry trends and best practices. Eduratnam's team of experienced instructors ensures that each module is meticulously designed to equip learners with the skills demanded by today's employers.",
    },
    {
      title: "Practical Learning through Real-World Applications",
      text: "Theory alone is insufficient in the ever-evolving field of digital marketing. Eduratnam emphasizes practical learning through hands-on exercises and real-world case studies. This approach ensures that our learners not only understand concepts but can also apply them in diverse scenarios.",
    },
    {
      title: "Flexibility for Every Learner",
      text: "Recognizing that each learner is unique, Eduratnam's approach is flexible to accommodate various learning styles and schedules. Whether you prefer to absorb information through video lectures, interactive assignments, or collaborative discussions, our platform is tailored to your preferences.",
    },
    {
      title: "Continuous Engagement and Support",
      text: "Learning is an ongoing process, and Eduratnam remains committed to your success beyond the completion of the course. Our community forums, live Q&A sessions, and continuous updates keep you engaged and connected, fostering an environment of perpetual learning.",
    },
    {
      title: "Industry-Experienced Instructors",
      text: "The strength of our approach lies in the expertise of our instructors. Eduratnam's faculty comprises seasoned professionals who have navigated the challenges of the digital marketing landscape. Benefit from their real-world insights, practical tips, and industry anecdotes that enrich your learning experience.",
    },
    {
      title: "Comprehensive Skill Development",
      text: "Digital marketing is a multifaceted field, and Eduratnam ensures that learners acquire a comprehensive skill set. From SEO to social media management, email marketing to data analytics, our course covers all aspects, making you a well-rounded digital marketing professional.",
    },
    {
      title: "Career-Focused Certification",
      text: "Eduratnam's certification is not just a testament to course completion; it's a mark of excellence that can elevate your career. Employers recognize the value of an Eduratnam certification, making you a standout candidate in a competitive job market.",
    },
    {
      title: "Continuous Updates to Stay Relevant",
      text: "In the dynamic world of digital marketing, staying current is crucial. Eduratnam's commitment to excellence is reflected in our continuous efforts to update course content, ensuring that you receive the latest knowledge and skills needed to succeed.",
    },
  ];

  const learningFeatures = [
    {
      title: "Flexibility Tailored to Your Schedule",
      text: "Life can be hectic, but your learning journey shouldn't be. Eduratnam's online platform allows you to access course materials anytime, anywhere. Whether you are a morning learner or a night owl, our flexible schedule adapts to your lifestyle, ensuring a seamless and stress-free learning experience.",
    },
    {
      title: "Master Every Facet of Digital Marketing",
      text: "From SEO to social media, email marketing to analytics – our comprehensive course covers it all. Whether you are a novice eager to build a strong foundation or a seasoned marketer looking to refine your skills, Eduratnam provides the resources and guidance you need to succeed.",
    },
    {
      title: "Engage with Real-World Applications",
      text: "Theory is important, but application is crucial. Our online class emphasizes interactive learning, featuring practical exercises and real-world case studies. Gain hands-on experience to reinforce your understanding of digital marketing concepts and prepare yourself for real-world challenges.",
    },
    {
      title: "Eduratnam Certification: Your Badge of Expertise",
      text: "Upon completion of the course, receive an esteemed Eduratnam Digital Marketing Certificate. Showcase your expertise, enhance your resume, and stand out in a competitive job market. Join the league of professionals who have honed their skills with Eduratnam.",
    },
    {
      title: "Build a Network of Like-Minded Professionals",
      text: "Connect with fellow learners, industry leaders, and our seasoned instructors through our exclusive online community. Expand your network, exchange valuable insights, and stay updated on the latest trends and developments in the ever-evolving world of digital marketing.",
    },
    {
      title: "Dive into Specialized Modules",
      text: "Our course delves deep into specialized modules, including SEO, Social Media Marketing, Email Marketing, Content Marketing, Google Ads, Analytics, Data Insights, and Influencer Marketing. Eduratnam ensures you're equipped with a diverse skill set to excel in any digital marketing role.",
    },
  ];

  const SectionHeading = ({ eyebrow, children }) => (
    <div className="mb-8">
      <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[3px] text-amber-600">
        {eyebrow}
      </span>
      <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#173957] sm:text-3xl md:text-[34px]">
        {children}
      </h2>
      <div className="mt-5 h-[3px] w-16 rounded-full bg-amber-500" />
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
        <p className="text-[15px] leading-[1.95] text-gray-600">
          {text}
        </p>
      </div>
    </div>
  );

  return (
    <main className="w-full overflow-hidden bg-white font-sans">

      {/* HERO BANNER */}
      <section
        className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center px-5 py-12 md:min-h-[210px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-[#071b2b]/80" />

        <div className="relative z-10 text-center">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[4px] text-amber-400">
            EDURATNAM EDUCATION
          </span>

          <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl md:text-4xl">
            DIGITAL MARKETING ONLINE CLASS
          </h1>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-amber-500" />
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
              Eduratnam: Your Gateway to Digital Marketing Excellence!
            </h2>

            <p className="text-[15px] leading-[2.1] text-gray-600 md:text-base">
              Unlock the power of the digital realm with{" "}
              <strong className="text-[#173957]">Eduratnam's</strong>{" "}
              comprehensive Digital Marketing Online Class. In today's
              fast-paced business landscape, mastering the art of digital
              marketing is essential for success. Eduratnam brings you a
              cutting-edge online course designed to equip you with the
              skills and knowledge needed to thrive in the dynamic world
              of digital marketing.
            </p>

            <div className="mt-8 h-[2px] w-20 bg-amber-500" />
          </div>

          {/* ONLY ONE IMAGE IN THE ENTIRE PAGE */}
          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-amber-400/60" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Online Class"
              className="relative z-10 max-h-[390px] w-full rounded-2xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-5 left-5 z-20 rounded-xl bg-[#173957] px-6 py-4 shadow-lg">
              <p className="text-sm font-semibold text-white">
                Eduratnam
              </p>
              <p className="mt-1 text-xs tracking-wide text-amber-400">
                Empowering Education
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT EDURATNAM */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="About Us">
            About Eduratnam: Empowering Digital Marketing Excellence
          </SectionHeading>

          <div className="space-y-5 text-[15px] leading-[2] text-gray-600 md:text-base">
            <p>
              Welcome to <strong className="text-[#173957]">Eduratnam</strong>,
              where we are committed to empowering individuals with the
              knowledge and skills to thrive in the ever-evolving realm
              of digital marketing. At Eduratnam, we believe in fostering
              a learning environment that goes beyond conventional
              education, providing a transformative experience that
              prepares you for success in the digital age.
            </p>

            <p>
              Eduratnam's mission is to bridge the gap between aspiring
              digital marketers and the skills demanded by the industry.
              We are dedicated to delivering a comprehensive and
              industry-relevant curriculum that equips learners with
              the practical expertise needed to excel in diverse
              digital marketing roles.
            </p>

            <p>
              At the heart of Eduratnam is a team of seasoned professionals
              and industry experts who bring a wealth of practical
              experience to the virtual classroom. Our instructors
              are not just educators; they are mentors, guiding you
              through the intricacies of digital marketing with insights
              gained from navigating the challenges of the industry.
            </p>

            <p>
              Eduratnam stands out with its innovative learning approach
              that combines theoretical knowledge with practical
              application. Our courses are designed to engage learners
              with hands-on exercises, real-world case studies, and
              interactive sessions, ensuring that you not only understand
              concepts but can apply them in real-life scenarios.
            </p>

            <p>
              Understanding the diverse lifestyles of our learners,
              Eduratnam offers a flexible and adaptable learning platform.
              Whether you are a working professional seeking career
              advancement or a student looking to build a strong
              foundation, our courses fit seamlessly into your schedule.
            </p>

            <p>
              Digital marketing is multifaceted, and Eduratnam ensures
              that learners acquire a comprehensive skill set. From
              search engine optimization (SEO) to social media marketing,
              email marketing, analytics, and more, our courses cover
              every facet of digital marketing to make you a well-rounded
              professional.
            </p>

            <p>
              Eduratnam is more than just an educational platform;
              it's a community. Connect with like-minded individuals,
              industry professionals, and our experienced instructors
              through our exclusive online community. Exchange ideas,
              share experiences, and stay updated on the latest trends
              in the digital marketing landscape.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Advantages">
            Why Choose Eduratnam's Digital Marketing Class?
          </SectionHeading>

          <div>
            {reasons.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          {/* COURSE HIGHLIGHTS */}
          <div className="mt-14 rounded-2xl bg-[#173957] p-7 text-white shadow-xl md:p-10">

            <span className="mb-3 block text-xs font-bold uppercase tracking-[3px] text-amber-400">
              What We Cover
            </span>

            <h2 className="mb-8 text-2xl font-bold md:text-3xl">
              Course Highlights
            </h2>

            <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">

              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 border-b border-white/15 pb-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-sm font-bold text-amber-400">
                    ✓
                  </span>

                  <span className="text-sm font-medium text-gray-100 md:text-base">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          <div className="mt-12">
            <h3 className="mb-4 text-xl font-bold text-[#173957] md:text-2xl">
              Enroll Today and Transform Your Digital Marketing Skills!
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600">
              Don't miss out on the chance to enhance your career and
              stay competitive in the digital age. Join Eduratnam's
              Digital Marketing Online Class and embark on a journey
              towards success.
            </p>
          </div>

        </div>
      </section>

      {/* DISCOVER YOUR POTENTIAL */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Your Future Starts Here">
            Discover Your Digital Marketing Potential with Eduratnam's Online Class
          </SectionHeading>

          <p className="mb-8 text-[15px] leading-[2] text-gray-600 md:text-base">
            Are you ready to dive into the dynamic world of digital
            marketing and unlock a wealth of opportunities? Eduratnam's
            Digital Marketing Class is your gateway to mastering the
            strategies that drive success in today's digital landscape.
          </p>

          <h3 className="mb-4 text-xl font-bold text-[#173957]">
            Why Eduratnam for Digital Marketing Learning?
          </h3>

          <p className="mb-10 text-[15px] leading-[2] text-gray-600 md:text-base">
            At Eduratnam, we believe in providing an unparalleled learning
            experience. Our online class is meticulously curated by
            industry experts, ensuring that you receive the latest insights
            and practical knowledge needed to thrive in the ever-evolving
            digital marketing landscape.
          </p>

          <div className="border-l-[3px] border-amber-500 pl-6 md:pl-9">

            {learningFeatures.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}

          </div>

          <p className="mt-10 text-[15px] leading-[2] text-gray-600 md:text-base">
            Ready to embark on a transformative learning journey?
            Enroll now to secure your spot in Eduratnam's Digital
            Marketing Online Class. Don't miss the chance to elevate
            your career, enhance your skills, and emerge as a digital
            marketing trailblazer.
          </p>

        </div>
      </section>

      {/* EDURATNAM APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Methodology">
            Eduratnam's Approach to Digital Marketing Excellence
          </SectionHeading>

          <p className="mb-9 text-[15px] leading-[2] text-gray-600 md:text-base">
            At Eduratnam, we pride ourselves on a holistic and
            results-driven approach to digital marketing education.
            Our methodology is designed to empower learners with
            not just theoretical knowledge but also the practical
            skills needed to thrive in the fast-paced digital landscape.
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

                  <h3 className="font-bold text-[#173957]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[14px] leading-[1.9] text-gray-600 md:text-[15px]">
                  {item.text}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative overflow-hidden bg-[#102e48] px-5 py-16 text-center md:py-20">

        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[4px] text-amber-400">
            Eduratnam
          </span>

          <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
            Empower Your Future with Digital Marketing
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-300 md:text-base">
            Enhance your knowledge, develop practical expertise and
            prepare yourself for opportunities in the evolving digital
            marketing industry with Eduratnam.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-amber-500 px-9 py-3.5 text-sm font-bold text-[#102e48] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-amber-400"
          >
            Contact Us
            <span className="ml-3 text-lg">→</span>
          </a>

        </div>
      </section>

    </main>
  );
};

export default DigitalMarketingOnlineClass;
