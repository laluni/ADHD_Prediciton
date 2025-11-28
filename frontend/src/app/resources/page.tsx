"use client";

import React, { useState } from 'react';

export default function Resources() {
  const categories = [
    {
      title: "Understanding ADHD",
      desc: "Learn about symptoms, diagnosis, and the science behind ADHD in children and adults."
    },
    {
      title: "Parenting Strategies",
      desc: "Evidence-based techniques for managing behavior and supporting your child's growth."
    },
    {
      title: "School Support",
      desc: "Advocate for your child with IEPs, 504 plans, and classroom accommodations."
    },
    {
      title: "Daily Routines",
      desc: "Create structure with effective schedules, time management, and organizational systems."
    },
    {
      title: "Common Questions",
      desc: "Get answers to frequently asked questions from parents and caregivers."
    },
    {
      title: "Expert Insights",
      desc: "Access research-backed articles and perspectives from mental health professionals."
    }
  ];

  const articles = [
    {
      title: "Recognizing ADHD in Young Children",
      desc: "Early signs and symptoms to watch for, plus when to seek professional evaluation."
    },
    {
      title: "Homework Without the Hassle",
      desc: "Practical tips to make homework time less stressful and more productive for everyone."
    },
    {
      title: "Building Executive Function Skills",
      desc: "Activities and strategies to strengthen planning, organization, and self-control."
    },
    {
      title: "Managing Emotions and Meltdowns",
      desc: "Understanding emotional regulation challenges and tools to help your child cope better."
    },
    {
      title: "ADHD Medication: What to Know",
      desc: "A balanced look at medication options, benefits, side effects, and making informed decisions."
    },
    {
      title: "Celebrating Strengths and Talents",
      desc: "Focus on your child's unique abilities, creativity, and positive qualities beyond the diagnosis."
    }
  ];

  const mumbaiDoctors = [
    {
      name: "Dr. Harish Shetty",
      specialty: "Child & Adolescent Psychiatrist",
      location: "Bandra West",
      hospital: "Lilavati Hospital",
      phone: "+91 22 2640 4040",
      address: "A-791, Bandra Reclamation, Bandra West, Mumbai - 400050"
    },
    {
      name: "Dr. Yusuf Merchant",
      specialty: "Child Psychiatrist",
      location: "Marine Lines",
      hospital: "Jaslok Hospital",
      phone: "+91 22 6657 3333",
      address: "15, Dr. G. Deshmukh Marg, Mumbai - 400026"
    },
    {
      name: "Dr. Santosh Bangar",
      specialty: "Pediatric Neurologist & ADHD Specialist",
      location: "Mulund West",
      hospital: "Fortis Hospital",
      phone: "+91 22 6754 5000",
      address: "Mulund Goregaon Link Road, Mumbai - 400078"
    },
    {
      name: "Dr. Samir Parikh",
      specialty: "Child & Adolescent Mental Health",
      location: "Lower Parel",
      hospital: "Hinduja Hospital",
      phone: "+91 22 2449 5959",
      address: "Veer Savarkar Marg, Mahim, Mumbai - 400016"
    },
    {
      name: "Dr. Kersi Chavda",
      specialty: "Child Psychiatrist",
      location: "Bandra West",
      hospital: "Holy Family Hospital",
      phone: "+91 22 2642 3333",
      address: "St. Andrew's Road, Bandra West, Mumbai - 400050"
    },
    {
      name: "Dr. Anjali Chhabria",
      specialty: "Clinical Psychologist & ADHD Specialist",
      location: "Andheri West",
      hospital: "Mindtemple - Mind Care Clinic",
      phone: "+91 22 2673 1234",
      address: "Andheri West, Mumbai - 400058"
    }
  ];

  const mumbaiSchools = [
    {
      name: "Gateway School of Mumbai",
      type: "Specialized Learning Support",
      location: "Dadar West",
      grades: "Pre-Primary to Grade 8",
      phone: "+91 22 2446 1311",
      address: "Portuguese Church, Dadar West, Mumbai - 400028",

features: "Individualized learning plans, small class sizes, trained special educators"
    },
    {
      name: "Aditya Birla Integrated School",
      type: "Inclusive Education",
      location: "Santacruz East",
      grades: "Pre-Primary to Grade 12",
      phone: "+91 22 2665 6565",
      address: "CST Road, Santacruz East, Mumbai - 400055",
      features: "Resource room support, shadow teachers available, inclusive curriculum"
    },
    {
      name: "Akansha Foundation School",
      type: "Special Education",
      location: "Goregaon West",
      grades: "Pre-Primary to Grade 10",
      phone: "+91 22 2876 4320",
      address: "Aarey Road, Goregaon West, Mumbai - 400104",
      features: "Special education for learning disabilities, therapy integration"
    },
    {
      name: "ADAPT (Able Disabled All People Together)",
      type: "Therapy & Learning Center",
      location: "Multiple locations",
      grades: "Early intervention to vocational training",
      phone: "+91 22 2823 6852",
      address: "Colaba, Bandra, Chembur (Multiple centers)",
      features: "Occupational therapy, behavioral therapy, skill development"
    },
    {
      name: "Podar International School",
      type: "Inclusive Mainstream",
      location: "Multiple locations",
      grades: "Pre-Primary to Grade 12",
      phone: "+91 22 6127 8060",
      address: "Various locations across Mumbai",
      features: "Learning support program, counseling services, flexible curriculum"
    },
    {
      name: "The Shri Ram Universal School",
      type: "Inclusive Education",
      location: "Powai",
      grades: "Pre-Primary to Grade 12",
      phone: "+91 22 6770 1234",
      address: "Powai, Mumbai - 400076",
      features: "Special educator support, differentiated instruction, parent workshops"
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/30 border-2 border-blue-300 dark:border-blue-700 rounded-3xl p-8 sm:p-12 text-center mb-12 shadow-lg">
        <div className="inline-block px-4 py-1 bg-blue-200 dark:bg-blue-800 rounded-full text-sm font-medium text-blue-800 dark:text-blue-200 mb-4">
          Knowledge Hub
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Your Guide to Understanding ADHD
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Expert resources, practical strategies, and compassionate support for families navigating ADHD together.
        </p>
      </div>

      {/* ADHD Specialists in Mumbai */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-2 border-purple-300 dark:border-purple-700 rounded-3xl p-6 sm:p-10 mb-12 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-purple-600 dark:bg-purple-500 rounded-full flex items-center justify-center text-2xl">
            🩺
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-900 dark:text-purple-200">
              ADHD Specialists in Mumbai
            </h2>
          </div>
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 mb-6 text-base sm:text-lg">
          Connect with experienced child psychiatrists and mental health specialists in Mumbai who specialize in ADHD assessment, diagnosis, and treatment.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mumbaiDoctors.map((doctor, index) => (
            <div
              key={index}


className="bg-white dark:bg-gray-800 border-2 border-purple-200 dark:border-purple-700 rounded-xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                  👨‍⚕️
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 dark:text-white">{doctor.name}</h4>
                  <p className="text-sm text-purple-600 dark:text-purple-400">{doctor.specialty}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <p className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">Hospital:</span> {doctor.hospital}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  📍 {doctor.address}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">📞</span> {doctor.phone}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-purple-100 dark:bg-purple-900/30 border border-purple-300 dark:border-purple-700 rounded-xl p-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">💡 Tip:</span> Call ahead to confirm appointment availability and whether the doctor accepts your insurance. Many specialists have waiting periods of 2-4 weeks.
          </p>
        </div>
      </div>

      {/* Schools with ADHD Support */}
      <div className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border-2 border-green-300 dark:border-green-700 rounded-3xl p-6 sm:p-10 mb-12 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-green-600 dark:bg-green-500 rounded-full flex items-center justify-center text-2xl">
            🏫
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-green-900 dark:text-green-200">
              Schools with ADHD & Learning Support in Mumbai
            </h2>
          </div>
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 mb-6 text-base sm:text-lg">
          Explore schools in Mumbai that offer specialized programs, inclusive education, and support services for children with ADHD and learning differences.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {mumbaiSchools.map((school, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 border-2 border-green-200 dark:border-green-700 rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center flex-shrink-0 text-xl">
                  🎓
                </div>
                <div>
                  <h4 className="font-bold text-xl text-gray-900 dark:text-white">{school.name}</h4>
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">{school.type}</p>
                </div>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-semibold">Grades:</span> {school.grades}


</p>
                  <p className="text-gray-700 dark:text-gray-300 mt-1">
                    <span className="font-semibold">Location:</span> {school.location}
                  </p>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400">
                  📍 {school.address}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <span className="font-semibold">📞</span> {school.phone}
                </p>
                
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Key Features:</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {school.features}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-xl p-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">💡 Tip:</span> Schedule a school visit to meet with the learning support team, observe classrooms, and discuss your child's specific needs. Ask about the student-teacher ratio and availability of shadow teachers or special educators.
          </p>
        </div>
      </div>

      {/* Resource Categories */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">
          Explore Resource Categories
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
          Navigate through different topics to find the information and support you need.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer"
            >
              <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {cat.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Articles */}
      <div>
        <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">
          Featured Articles & Guides
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
          In-depth articles with actionable advice from experts and experienced parents.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <article
              key={i}
              className="group bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:border-purple-400 dark:hover:border-purple-500 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                📚
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {article.desc}
              </p>
            </article>
          ))}
        </div>
      </div>

{/* Bottom CTA */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Need More Support?
        </h2>
        <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
          Join our community, connect with other families, and access additional resources to help your journey.
        </p>
        <button className="px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-gray-100 active:scale-95 transition-all shadow-lg">
          Explore Community Resources
        </button>
      </div>
    </section>
  );
}
