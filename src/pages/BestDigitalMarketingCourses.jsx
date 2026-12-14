
import React from "react";

const BestDigitalMarketingCourses = () => {
  const advantages = [
    {
      title: "Comprehensive Curriculum",
      text: "Our digital marketing courses cover a wide spectrum of topics, from the fundamentals of SEO and social media marketing to advanced strategies in data analytics and content marketing. You'll gain a holistic understanding of the digital marketing ecosystem.",
    },
    {
      title: "Expert Instructors",
      text: "Learn from industry experts with extensive experience in digital marketing. Our instructors are passionate about sharing their knowledge and ensuring that you acquire practical, real-world skills that are in high demand in the job market.",
    },
    {
      title: "Interactive Learning Environment",
      text: "Eduratnam provides a dynamic and interactive learning platform. Engage with fellow students, participate in live discussions, and access a variety of multimedia resources to enhance your learning experience.",
    },
    {
      title: "Hands-On Projects",
      text: "Apply your knowledge in real-world scenarios through hands-on projects. Our courses are designed to give you practical experience, allowing you to build a portfolio that showcases your skills to potential employers.",
    },
    {
      title: "Flexible Learning Options",
      text: "Life is busy, and we understand that. Eduratnam offers flexible learning options, including self-paced courses and live sessions. Whether you're a working professional or a student, you can tailor your learning experience to fit your schedule.",
    },
    {
      title: "Certification",
      text: "Upon completion of your digital marketing course, receive a globally recognized certification from Eduratnams. This credential will not only validate your skills but also enhance your credibility in the competitive job market.",
    },
    {
      title: "Career Support",
      text: "Eduratnam is committed to your success. Benefit from career support services, including resume building, interview preparation, and job placement assistance. We aim to empower you not just with knowledge but also with the tools to kickstart or advance your career in digital marketing.",
    },
    {
      title: "Latest Industry Insights",
      text: "Stay ahead of the curve with Eduratnam's commitment to providing the latest industry insights and updates. Digital marketing is ever-evolving, and our courses ensure that you're equipped with the most current strategies and tactics.",
    },
  ];

  const differentiators = [
    {
      title: "Innovative Learning Methodology",
      text: "We believe in challenging the norms of traditional education. Our innovative learning methodology combines the best of online resources, interactive sessions, and hands-on projects to create a dynamic and engaging learning experience.",
    },
    {
      title: "Expert Instructors",
      text: "Eduratnam takes pride in its team of seasoned industry professionals who serve as instructors. Their wealth of practical experience enriches the learning process, offering insights that go beyond textbooks and into the real-world scenarios faced in the digital marketing field.",
    },
    {
      title: "Career-Focused Approach",
      text: "Your success is our success. Eduratnam's courses are designed with a focus on practical application, ensuring that you not only gain knowledge but also develop skills that are directly applicable to your career. Our career support services further enhance your job readiness.",
    },
    {
      title: "Continuous Learning Community",
      text: "Education doesn't end with a certificate. Eduratnam fosters a vibrant community of learners and alumni, providing ongoing resources, updates, and opportunities for networking. Join a community that believes in the power of continuous learning.",
    },
  ];

  const discovery = [
    {
      title: "Tailored Curriculum for Digital Mastery",
      text: "Our courses boast a meticulously crafted curriculum that covers every facet of digital marketing. From mastering the intricacies of SEO and social media strategies to delving into advanced analytics and content marketing, Eduratnam ensures you gain a comprehensive understanding that goes beyond the basics.",
    },
    {
      title: "Learn from Industry Titans",
      text: "Eduratnam brings you seasoned industry experts as instructors – individuals whose passion for digital marketing is matched only by their wealth of experience. Immerse yourself in their expertise and gain practical, real-world insights that will set you apart in the competitive digital marketplace.",
    },
    {
      title: "Dynamic Learning, Anytime, Anywhere",
      text: "At Eduratnam, we understand that life is a juggling act. That's why we provide a dynamic and interactive learning environment that caters to your schedule. Choose from self-paced courses or join live sessions – learning has never been this flexible or convenient.",
    },
    {
      title: "Hands-On Mastery through Real-World Projects",
      text: "Theory meets practice with Eduratnam's emphasis on hands-on projects. Apply your newfound knowledge to real-world scenarios, honing your skills and building a portfolio that showcases your proficiency to potential employers.",
    },
    {
      title: "Globally Recognized Certification",
      text: "Upon completion of your course, receive a prestigious certification from Eduratnam – a testament to your expertise in the field. Stand out in the job market, armed with a credential that speaks volumes about your commitment to excellence.",
    },
    {
      title: "Personalized Career Support",
      text: "Eduratnam doesn't just stop at imparting knowledge; we're committed to your success. Avail yourself of our career support services, including resume building, interview preparation, and job placement assistance. Your success story starts here.",
    },
    {
      title: "Stay Ahead with the Latest Industry Trends",
      text: "Digital marketing evolves, and so do we. Eduratnam ensures you stay at the forefront of industry trends by providing the latest insights and updates. Become a trendsetter in the digital realm and elevate your career to new heights.",
    },
  ];

  const approach = [
    {
      title: "Holistic Learning Experience",
      text: "Our approach emphasizes a holistic learning experience, where theory and practice seamlessly integrate. We go beyond traditional teaching methods, encouraging active participation, discussions, and collaborative projects. This approach ensures that our students are not just passive recipients of information but active contributors to their own learning journey.",
    },
    {
      title: "Practical Application of Concepts",
      text: "Theoretical knowledge alone is not enough in the dynamic world of digital marketing. Eduratnam places a strong emphasis on the practical application of concepts through hands-on projects. Students engage in real-world scenarios, allowing them to bridge the gap between theory and practice, and empowering them to handle the challenges of the digital landscape with confidence.",
    },
    {
      title: "Personalized Guidance",
      text: "Eduratnam understands that every learner is unique, with their own pace and style of learning. Our instructors provide personalized guidance, fostering an environment where students feel supported and encouraged. This approach ensures that each student can navigate their learning journey in a way that suits their individual needs and goals.",
    },
    {
      title: "Industry-Relevant Curriculum",
      text: "Staying current is key in the fast-evolving field of digital marketing. Eduratnam's courses feature an industry-relevant curriculum that is regularly updated to reflect the latest trends, technologies, and best practices. This ensures that our students graduate not only with foundational knowledge but also with the skills demanded by today's digital landscape.",
    },
    {
      title: "Continuous Skill Development",
      text: "Digital marketing is a field that never stands still, and neither should your skills. Eduratnam's commitment to continuous skill development means that even after completing your course, you'll have access to resources, updates, and opportunities to stay ahead in your career. Our alumni are part of a lifelong learning community, ensuring that they remain at the forefront of the industry.",
    },
    {
      title: "Results-Driven Success",
      text: "Ultimately, Eduratnam's approach is results-driven. We measure our success by the success of our students. Whether you're aiming for career advancement, starting your entrepreneurial journey, or simply seeking to enhance your digital prowess, our approach is tailored to help you achieve your goals.",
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
            BEST DIGITAL MARKETING COURSES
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
              Eduratnam – Your Gateway to Excellence in Digital Marketing!
            </h2>

            <p className="text-[15px] leading-[2.1] text-gray-600 md:text-base">
              Are you ready to elevate your career in the dynamic world
              of digital marketing? Look no further!{" "}
              <strong className="text-[#173957]">Eduratnam</strong>{" "}
              offers the best digital marketing courses designed to
              empower you with the skills and knowledge needed to thrive
              in today's competitive online landscape.
            </p>

            <div className="mt-8 h-[2px] w-20 bg-amber-500" />
          </div>

          {/* ONLY ONE IMAGE */}
          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-amber-400/60" />

            <img
              src="https://eduratnam.com/assets/images/course/1.jpg"
              alt="Eduratnam Best Digital Marketing Courses"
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

      {/* ABOUT US */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="About Us">
            About Us: Edratnam – Nurturing Digital Marketing Prowess
          </SectionHeading>

          <p className="mb-10 text-[15px] leading-[2] text-gray-600 md:text-base">
            Welcome to Eduratnam, where innovation meets education,
            and digital marketing excellence is nurtured. As a leading
            platform for online learning, we take pride in shaping the
            next generation of digital marketing professionals through
            our commitment to quality education, practical skills
            development, and a forward-thinking approach to learning.
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            <div className="rounded-xl border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Our Vision
              </h3>

              <p className="text-[15px] leading-[2] text-gray-600">
                At Eduratnam, we envision a world where individuals
                are empowered with the knowledge and skills to navigate
                the ever-evolving landscape of digital marketing
                successfully. We strive to be a catalyst for personal
                and professional growth, fostering a community of
                learners who are not just knowledgeable but also
                adaptable and innovative in their approach.
              </p>
            </div>

            <div className="rounded-xl border-l-4 border-amber-500 bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#173957]">
                Mission Statement
              </h3>

              <p className="text-[15px] leading-[2] text-gray-600">
                Our mission is to provide accessible, industry-relevant
                digital marketing education that goes beyond theoretical
                concepts. We aim to equip our students with practical
                skills, instill a passion for continuous learning, and
                prepare them for success in the dynamic and competitive
                digital environment.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Difference">
            What Sets Us Apart
          </SectionHeading>

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

        </div>
      </section>

      {/* OUR COURSES */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Learning Opportunities">
            Our Courses
          </SectionHeading>

          <p className="text-[15px] leading-[2] text-gray-600 md:text-base">
            Eduratnam offers a range of best digital marketing courses
            that cater to beginners and seasoned professionals alike.
            Whether you're looking to upskill, switch careers, or stay
            ahead in your current role, our courses are crafted to meet
            your unique needs.
          </p>

          <div className="mt-9 rounded-2xl bg-[#173957] p-7 text-white shadow-xl md:p-10">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[3px] text-amber-400">
              Your Learning Journey
            </span>

            <h3 className="mb-4 text-2xl font-bold">
              Join Us on the Journey
            </h3>

            <p className="text-[15px] leading-[2] text-gray-200 md:text-base">
              Embark on a transformative educational journey with
              Eduratnam. Whether you're a budding marketer, an
              entrepreneur, or a seasoned professional looking to
              stay relevant, we invite you to explore the possibilities
              within our digital learning ecosystem.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE EDURATNAM */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Why Eduratnam">
            Why Choose Eduratnam?
          </SectionHeading>

          <div>
            {advantages.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-12 border-l-4 border-amber-500 bg-[#f6f8fb] px-6 py-7 md:px-9">
            <p className="text-[15px] leading-[2] text-gray-700 md:text-base">
              Don't miss out on the opportunity to enroll in the best
              digital marketing courses at Eduratnam. Join us in
              mastering the art and science of digital marketing,
              and unlock a world of possibilities for your career.
            </p>

            <h3 className="mt-5 font-bold text-[#173957]">
              Take the first step towards success – enroll at
              Eduratnam today!
            </h3>
          </div>

        </div>
      </section>

      {/* DISCOVER YOUR DIGITAL POTENTIAL */}
      <section className="bg-[#f6f8fb] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Your Future Starts Here">
            Discover Your Digital Potential with Eduratnam's Best Digital Marketing Courses
          </SectionHeading>

          <p className="text-[15px] leading-[2] text-gray-600 md:text-base">
            Unlock the door to unparalleled success in the digital
            realm with Eduratnam's cutting-edge digital marketing
            courses. Dive into a world of knowledge curated to empower
            you with the skills and insights needed to thrive in the
            fast-paced and ever-evolving digital landscape.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {discovery.map((item, index) => (
              <ContentItem
                key={index}
                number={`0${index + 1}`}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-white p-7 shadow-sm md:p-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Enroll Today, Transform Tomorrow
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600 md:text-base">
              Seize the opportunity to enroll in the best digital
              marketing courses at Eduratnam. Join a community of
              digital enthusiasts, trailblazers, and industry leaders.
              Your journey to mastering the art and science of digital
              marketing begins here.
            </p>
          </div>

        </div>
      </section>

      {/* UNIQUE APPROACH */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[1150px]">

          <SectionHeading eyebrow="Our Methodology">
            Eduratnam's Unique Approach to Digital Marketing Excellence
          </SectionHeading>

          <p className="mb-9 text-[15px] leading-[2] text-gray-600 md:text-base">
            At Eduratnam, we believe that mastering digital marketing
            goes beyond just acquiring knowledge; it's about transforming
            that knowledge into tangible skills that drive success.
            Our unique approach sets us apart and ensures that our
            students not only understand the intricacies of digital
            marketing but also become adept practitioners in the field.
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

          <div className="mt-10 border-l-4 border-amber-500 bg-[#f6f8fb] px-6 py-7 md:px-9">
            <h3 className="mb-3 text-xl font-bold text-[#173957]">
              Join Eduratnam's Digital Revolution
            </h3>

            <p className="text-[15px] leading-[2] text-gray-600 md:text-base">
              Experience the Eduratnam difference – where learning
              transcends traditional boundaries, and success becomes
              a tangible reality. Join us on a transformative journey
              towards digital marketing excellence.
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
            EDURATNAM
          </span>

          <h2 className="text-2xl font-bold leading-tight text-white md:text-4xl">
            Start Your Digital Marketing Journey Today!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-300 md:text-base">
            Discover your potential, develop practical digital
            marketing skills and build a successful future with
            Eduratnam.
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

export default BestDigitalMarketingCourses;