
import React from "react";

const DigitalMarketingCourseOnline = () => {
  const advantages = [
    {
      title: "Expertise",
      text: "Our courses are crafted by industry experts with years of hands-on experience. Eduratnam's curriculum is designed to reflect the latest trends, ensuring that our students stay ahead of the curve.",
    },
    {
      title: "Interactive Learning",
      text: "Engage with our cutting-edge, user-friendly online platform. We believe in learning by doing, and our courses incorporate practical exercises and real-world projects to reinforce theoretical concepts.",
    },
    {
      title: "Flexibility",
      text: "Life is busy, and we understand that. Our Digital Marketing Course Online is flexible, allowing you to learn at your own pace. Whether you're a working professional or a student, Eduratnam adapts to your schedule.",
    },
    {
      title: "Community",
      text: "Join a vibrant community of like-minded individuals and industry professionals. Our forums and networking opportunities enable you to connect, share insights, and collaborate with peers from around the globe.",
    },
    {
      title: "Comprehensive Curriculum",
      text: "Gain expertise in the full spectrum of digital marketing, from SEO and content marketing to social media and analytics.",
    },
    {
      title: "Industry-Relevant Skills",
      text: "Acquire practical skills that are directly applicable to the real-world challenges faced by digital marketers today.",
    },
    {
      title: "Certification",
      text: "Receive a recognized certification upon completion, validating your proficiency and enhancing your credibility in the job market.",
    },
    {
      title: "Career Support",
      text: "Benefit from our career support services, including resume building, interview preparation, and job placement assistance.",
    },
  ];

  const reasons = [
    {
      title: "Industry Expertise",
      text: "Our courses are meticulously curated by industry experts and seasoned professionals who possess a wealth of practical experience in the dynamic field of digital marketing. Benefit from their insights, gain valuable perspectives, and stay current with the latest trends and best practices.",
    },
    {
      title: "Cutting-Edge Curriculum",
      text: "Eduratnam's Digital Marketing Course Online is designed to be at the forefront of industry standards. Our comprehensive curriculum covers every facet of digital marketing, ensuring that you acquire the skills and knowledge needed to excel in today's competitive landscape.",
    },
    {
      title: "Hands-On Learning",
      text: "At Eduratnam, we believe in learning by doing. Our courses incorporate hands-on projects and practical exercises to reinforce theoretical concepts. Gain real-world experience that empowers you to apply your skills confidently in professional settings.",
    },
    {
      title: "Flexibility and Convenience",
      text: "Life is busy, and we understand the importance of flexibility. Eduratnam's online platform allows you to learn at your own pace, on your own schedule. Whether you're a working professional, a student, or someone with a hectic lifestyle, our courses adapt to meet your needs.",
    },
    {
      title: "Global Community",
      text: "Join a vibrant and diverse community of learners and industry professionals. Engage in discussions, share insights, and collaborate with peers from around the world. Eduratnam fosters a sense of community that extends beyond the virtual classroom, providing networking opportunities that can last a lifetime.",
    },
    {
      title: "Certification for Career Advancement",
      text: "Upon successful completion of our digital marketing course online, you'll receive a recognized certification that validates your expertise. This certification not only showcases your dedication to professional development but also enhances your credibility in the job market, opening doors to exciting career opportunities.",
    },
    {
      title: "Continuous Support",
      text: "Eduratnam is committed to your success. Beyond the classroom, benefit from our comprehensive support services, including career guidance, resume building, interview preparation, and job placement assistance. Our commitment to your success extends well beyond the completion of your course.",
    },
    {
      title: "Proven Track Record",
      text: "Eduratnam boasts a track record of success stories from individuals who have gone on to achieve remarkable feats in the digital marketing landscape. Join a community of Eduratnam alumni who have transformed their careers and made significant contributions to the field.",
    },
  ];

  const approach = [
    {
      title: "Interactive Learning Modules",
      text: "Dive into the world of digital marketing through our interactive learning modules. Our online courses are designed to be engaging, incorporating multimedia elements, real-world case studies, and interactive quizzes to enhance your understanding and retention of key concepts.",
    },
    {
      title: "Real-World Applications",
      text: "Theory comes to life with Eduratnam's emphasis on real-world applications. Through hands-on projects and practical exercises, you'll have the opportunity to apply your knowledge to scenarios commonly encountered in digital marketing roles. This experiential learning approach ensures that you graduate with the confidence to tackle real industry challenges.",
    },
    {
      title: "Personalized Learning Paths",
      text: "We recognize that each learner has a unique background and career goal. Eduratnam's digital marketing course online offers personalized learning paths, allowing you to focus on specific areas of interest within the broader digital marketing landscape. Tailor your education to align with your career aspirations and deepen your expertise in niche areas.",
    },
    {
      title: "Expert-Led Instruction",
      text: "Benefit from the wealth of experience our industry experts bring to the virtual classroom. Our instructors are seasoned professionals with a proven track record in the digital marketing field. Receive guidance, insights, and feedback from experts who are passionate about sharing their knowledge and helping you succeed.",
    },
    {
      title: "Continuous Assessment and Feedback",
      text: "Stay on track with your learning goals through our continuous assessment and feedback system. Receive constructive feedback on your projects, track your progress, and address areas for improvement. This iterative approach ensures that you are constantly evolving and honing your skills throughout the course.",
    },
    {
      title: "Flexibility for Busy Lifestyles",
      text: "Life is dynamic, and so is our approach to learning. Eduratnam's digital marketing course online is designed with flexibility in mind. Access course materials at your own pace, allowing you to balance your education with work, family, and other commitments. Our platform adapts to your schedule, not the other way around.",
    },
    {
      title: "Collaborative Community",
      text: "Connect with a global network of learners and professionals who share your passion for digital marketing. Our collaborative community extends beyond the virtual classroom, providing opportunities for networking, knowledge sharing, and collaboration on projects. Engage with your peers and build relationships that can enhance your professional journey.",
    },
    {
      title: "Career-Focused Curriculum",
      text: "Eduratnam's courses are meticulously crafted to align with industry needs. The curriculum is not only up-to-date with the latest trends but also focused on the skills and knowledge demanded by employers. Prepare for a successful career in digital marketing with a curriculum that bridges the gap between academia and industry expectations.",
    },
    {
      title: "Industry-Relevant Tools and Technologies",
      text: "Eduratnam integrates the latest industry tools and technologies directly into the curriculum. Gain hands-on experience with the tools used by digital marketing professionals, ensuring that you are proficient and ready to navigate the technological landscape of the digital marketing industry.",
    },
    {
      title: "Case Studies from Leading Brands",
      text: "Explore real-world success stories and challenges faced by leading brands in the digital marketing space. Eduratnam's courses feature in-depth case studies that provide valuable insights into strategies that have proven effective in diverse business scenarios. Analyze these cases to enhance your problem-solving skills and strategic thinking.",
    },
    {
      title: "Live Webinars and Guest Lectures",
      text: "Enrich your learning experience through live webinars and guest lectures from industry leaders. Stay updated on the latest trends, industry practices, and emerging technologies directly from the experts. Engage in Q&A sessions to deepen your understanding and gain valuable insights from those actively shaping the digital marketing landscape.",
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
      <span className="shrink-0 pt-1 text-sm font-bold tracking-widest text-amber-600">
        {number}
      </span>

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
            DIGITAL MARKETING COURSE ONLINE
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
              Eduratnam: Your Gateway to Excellence in Digital Marketing
            </h2>

            <p className="mb-5 text-[15px] leading-[2.1] text-gray-600 md:text-base">
              Embark on a transformative journey with{" "}
              <strong className="text-[#173957]">Eduratnam</strong>,
              your premier destination for unlocking the secrets of
              digital marketing success. As a trailblazer in online
              education, we take pride in offering a comprehensive
              and dynamic Digital Marketing Course Online that
              empowers individuals to thrive in the ever-evolving
              digital landscape.
            </p>

            <p className="text-[15px] leading-[2.1] text-gray-600 md:text-base">
              At <strong className="text-[#173957]">Eduratnam</strong>,
              we are passionate about nurturing the next generation
              of digital marketing leaders. Our mission is to provide
              accessible, high-quality education that equips learners
              with the skills and knowledge needed to excel in the
              fast-paced world of digital marketing.
            </p>

            <div className="mt-8 h-[2px] w-20 bg-amber-500" />
          </div>

          {/* SINGLE IMAGE - USED ONLY ONCE */}
          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-amber-400/60" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Digital Marketing Course Online"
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

      {/* COURSE FEATURES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Why Learn With Us">
            Discover the Eduratnam Learning Experience
          </SectionHeading>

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

          {/* JOIN US */}
          <div className="mt-12 rounded-2xl bg-[#173957] p-7 text-white shadow-xl md:p-10">

            <span className="mb-3 block text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Start Your Journey
            </span>

            <h2 className="mb-5 text-2xl font-bold md:text-3xl">
              Join Us Today
            </h2>

            <p className="text-[15px] leading-[2] text-gray-200 md:text-base">
              Unlock your potential with Eduratnam's digital marketing
              course online. Whether you're a beginner looking to
              start your journey or a seasoned professional seeking
              to upskill, our courses are tailored to meet your needs.
              Embrace the future of marketing with Eduratnam and
              position yourself for success in the digital realm.
            </p>

            <p className="mt-5 font-semibold leading-8 text-white">
              Enroll now and let Eduratnam be your partner in shaping
              a successful digital marketing career!
            </p>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Advantages">
            Why Choose Eduratnam for Your Digital Marketing Journey?
          </SectionHeading>

          <p className="mb-8 text-[15px] leading-[2] text-gray-600 md:text-base">
            In the vast landscape of online education, Eduratnam stands
            out as the premier choice for individuals aspiring to master
            the art and science of digital marketing.
          </p>

          <p className="mb-8 text-[15px] leading-[2] text-gray-600 md:text-base">
            Discover the compelling reasons why choosing Eduratnam
            is your gateway to a transformative learning experience:
          </p>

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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] px-6 py-7 md:px-9">
            <p className="text-[15px] leading-[2] text-gray-700 md:text-base">
              Choose Eduratnam as your partner in the journey of
              mastering digital marketing. Unleash your potential,
              stay ahead of the curve, and let us empower you to
              thrive in the ever-evolving world of digital marketing.
              Enroll now and embark on a path of knowledge, skill
              acquisition, and professional success with Eduratnam.
            </p>
          </div>

        </div>
      </section>

      {/* UNIQUE APPROACH */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Methodology">
            Eduratnam's Unique Approach to Online Digital Marketing Courses
          </SectionHeading>

          <p className="mb-9 text-[15px] leading-[2] text-gray-600 md:text-base">
            At Eduratnam, we understand that mastering digital marketing
            requires more than just theoretical knowledge. Our innovative
            approach to online learning is tailored to provide a
            comprehensive and immersive experience, ensuring that our
            students not only grasp the fundamentals but also gain
            practical skills that set them apart in the competitive
            digital landscape.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-white px-6 py-7 shadow-sm md:px-9">
            <p className="text-[15px] leading-[2] text-gray-600 md:text-base">
              Choose Eduratnam for an online digital marketing course
              that goes beyond conventional learning. Experience a
              dynamic and immersive approach that equips you with the
              skills, confidence, and industry insights needed to excel
              in the ever-evolving world of digital marketing.
            </p>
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
            Build Your Future in Digital Marketing
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-300 md:text-base">
            Develop your skills, gain industry knowledge and take the
            next step towards a successful digital marketing career
            with Eduratnam.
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

export default DigitalMarketingCourseOnline;
