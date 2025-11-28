"use client";

import React, { useState } from "react";
import { jsPDF } from "jspdf";

interface Question {
  id: number;
  text: string;
}

const questions: Question[] = [
  { id: 1, text: "Does your child often have trouble paying attention or staying focused on tasks or play activities?" },
  { id: 2, text: "Does your child get easily distracted, even during simple or short tasks?" },
  { id: 3, text: "Does your child frequently fidget, move around, or seem unable to sit still?" },
  { id: 4, text: "Does your child act or speak without thinking, often interrupting others?" },
  { id: 5, text: "Does your child struggle to follow instructions or complete homework and chores?" },
  { id: 6, text: "Does your child often lose things like school supplies, books, or toys?" },
  { id: 7, text: "Does your child have difficulty organizing daily activities or keeping track of time?" },
  { id: 8, text: "Does your child talk excessively or seem constantly 'on the go'?" },
  { id: 9, text: "Does your child have trouble waiting for their turn or being patient?" },
  { id: 10, text: "Do these behaviors occur both at home and at school (or in multiple settings)?" },
];

const ratingOptions = ["Never", "Sometimes", "Often", "Very Often"];

export default function ParentQuestionnaire() {
  const [responses, setResponses] = useState<{ [key: number]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [adhdChance, setAdhdChance] = useState<number | null>(null);

  const handleSelect = (id: number, value: string) => {
    setResponses({ ...responses, [id]: value });
  };

  const calculateADHD = () => {
    let score = 0;
    Object.values(responses).forEach((val) => {
      switch (val) {
        case "Never": score += 0; break;
        case "Sometimes": score += 1; break;
        case "Often": score += 2; break;
        case "Very Often": score += 3; break;
      }
    });
    return Math.round((score / (questions.length * 3)) * 100);
  };

  const downloadPDF = () => {
    if (typeof window === "undefined") return;

    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("ADHD Questionnaire Responses", 14, 20);

    doc.setFontSize(12);
    let y = 30; // initial vertical position

    questions.forEach((q) => {
      const response = responses[q.id] || "No response";
      doc.text(`${q.id}. ${q.text}`, 14, y);
      y += 8;
      doc.text(`Answer: ${response}`, 20, y);
      y += 12;

      // Add new page if content goes beyond page height
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save("adhd_responses.pdf");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setAdhdChance(calculateADHD());
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary dark:text-white">
        ADHD Parent Screening Questionnaire
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-6">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className={`p-5 rounded-2xl shadow-lg border-l-8 hover:shadow-xl transition-all duration-300
                ${idx % 4 === 0
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900"
                  : idx % 4 === 1
                    ? "border-green-500 bg-green-50 dark:bg-green-900"
                    : idx % 4 === 2
                      ? "border-purple-500 bg-purple-50 dark:bg-purple-900"
                      : "border-yellow-500 bg-yellow-50 dark:bg-yellow-900"
                }`}
            >
              <p className="font-semibold mb-3 text-gray-800 dark:text-gray-100">
                {q.id}. {q.text}
              </p>
              <div className="flex gap-3 flex-wrap">
                {ratingOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <span className="relative">
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={option}
                        checked={responses[q.id] === option}
                        onChange={() => handleSelect(q.id, option)}
                        className="peer absolute w-0 h-0 opacity-0"
                        required
                      />
                      {/* Custom circle */}
                      <span className="w-4 h-4 inline-block rounded-full border-2 border-blue-600 
                     dark:border-red-50 peer-checked:bg-blue-600 dark:peer-checked:bg-white transition-colors"></span>
                    </span>
                    <span className="text-gray-700 dark:text-gray-200">{option}</span>
                  </label>

                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-3 rounded-full font-semibold shadow transition"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={downloadPDF}
            className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100 text-gray-800 px-6 py-3 rounded-full font-semibold shadow transition"
          >
            Download PDF
          </button>

        </div>
      </form>

      {/* Result */}
      {submitted && adhdChance !== null && (
        <div className="mt-8 text-center p-6 rounded-2xl shadow-lg bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-800 dark:to-purple-800">
          <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Result</h2>
          <p className="text-gray-700 dark:text-gray-200 text-lg">
            Estimated ADHD likelihood based on your responses:{" "}
            <span className="font-semibold text-blue-700 dark:text-blue-300">{adhdChance}%</span>
          </p>
        </div>
      )}
    </div>
  );
}
