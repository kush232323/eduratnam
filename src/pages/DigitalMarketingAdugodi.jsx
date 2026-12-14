import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DigitalMarketingAdugodi() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    email: "",
    number: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Enquiry submitted:", formData);
    setShowModal(false);
  };

  return (
    <div className="bg-[#0B1120] min-h-screen text-white pt-20">
      
      {/* ===== PAGE HEADER / HERO ===== */}
      <section className="relative py-20 text-center border-b border-white/10 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold font-display mb-4">
            Best Digital Marketing Courses In <span className="gradient-brand">Adugodi</span>
          </h1>
          <p className="text-white/60 text-lg">
            Unlock the limitless potential of the digital landscape with Eduratnam, your premier destination for the best digital marketing courses in Adugodi.
          </p>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-8">
        <div className="bg-[#0F172A] border border-white/10 p-8 rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold font-display mb-6 text-[#00E5FF]">
            Best Digital Marketing Courses in Adugodi – Learn from Eduratnam
          </h2>
          
          <div className="space-y-6 text-white/70 leading-relaxed">
            <p>
              Digital marketing has transformed the way businesses promote their products and services. With the rise of the internet and social media, companies are focusing more on online marketing strategies to reach their target audiences effectively. This shift has created an immense demand for skilled digital marketers, making it one of the most lucrative career choices today.
            </p>
            <p>
              If you are looking to master the skills of digital marketing, enrolling in the <strong>best digital marketing courses in Adugodi</strong> can open doors to numerous career opportunities. <b>Eduratnam</b>, a reputed training institute, offers industry-focused digital marketing programs to help students, professionals, and business owners gain expertise in this field.
            </p>
            
            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Why Choose a Career in Digital Marketing?</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-white">High Demand</strong> – Every business today needs digital marketing experts to stay competitive.</li>
              <li><strong className="text-white">Lucrative Salary Packages</strong> – Digital marketers are among the highest-paid professionals.</li>
              <li><strong className="text-white">Global Opportunities</strong> – Digital marketing skills are in demand across the globe.</li>
              <li><strong className="text-white">Work Flexibility</strong> – Many digital marketing jobs allow remote work and freelance opportunities.</li>
              <li><strong className="text-white">Creativity and Innovation</strong> – The field offers a perfect blend of analytical and creative skills.</li>
              <li><strong className="text-white">Fast-Growing Industry</strong> – The digital marketing industry is evolving rapidly.</li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Why Choose Adugodi for Digital Marketing Training?</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-white">Tech Hub</strong> – Home to numerous IT companies, startups, and MNCs.</li>
              <li><strong className="text-white">Networking Opportunities</strong> – Connect with industry experts and explore job opportunities.</li>
              <li><strong className="text-white">Access to Leading Institutes</strong> – Adugodi houses some of the best digital marketing training institutes.</li>
              <li><strong className="text-white">Growing Job Market</strong> – The city offers countless job openings in the digital marketing field.</li>
            </ul>
            
            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Eduratnam – The Best Digital Marketing Training Institute</h3>
            <p>
              When searching for the best digital marketing courses in Adugodi, Eduratnam stands out as a top choice. The institute is known for its comprehensive courses, expert trainers, and real-time projects that ensure students gain hands-on experience.
            </p>

            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Course Modules Offered by Eduratnam</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Introduction to Digital Marketing",
                "Search Engine Optimization (SEO)",
                "Pay-Per-Click (PPC) Advertising",
                "Social Media Marketing (SMM)",
                "Content Marketing",
                "Affiliate Marketing",
                "Email Marketing",
                "Web Analytics",
                "E-Commerce Marketing"
              ].map((module, index) => (
                <div key={index} className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] flex items-center justify-center font-bold text-sm shrink-0">
                    {index + 1}
                  </span>
                  <span className="font-medium text-white">{module}</span>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-white mt-8 mb-4">Conclusion</h3>
            <p>
              Digital marketing is a booming industry with immense career potential. If you’re looking for the best digital marketing courses in Adugodi, Eduratnam is your go-to destination. With expert trainers, practical learning, and placement assistance, Eduratnam ensures that you gain the skills and confidence to excel in the digital marketing world.
            </p>
            <p className="text-xl font-bold text-[#F59E0B] mt-6">
              Take the first step today! Enroll in Eduratnam’s digital marketing course and build a successful career in the digital world.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}