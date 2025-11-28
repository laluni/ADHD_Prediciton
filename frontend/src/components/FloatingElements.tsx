"use client";
import React from "react";

const positions = [
  { left: "10%", top: "20%" },
  { left: "70%", top: "15%" },
  { left: "30%", top: "60%" },
  { left: "80%", top: "50%" },
  { left: "50%", top: "80%" },
];

export default function FloatingElements() {
  return (
    <>
    <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full mix-blend-multiply blur-xl animate-pulse bg-gradient-to-br from-blue-400/30 to-purple-600/30 dark:from-blue-900/30 dark:to-purple-900/30"></div>

      {/* Background gradient orbs (lighter blur for performance) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-gradient-to-br from-blue-400/30 to-purple-600/30 rounded-full mix-blend-multiply blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 -right-32 w-64 h-64 bg-gradient-to-bl from-purple-400/30 to-pink-600/30 rounded-full mix-blend-multiply blur-xl animate-pulse"></div>
        <div className="absolute -bottom-32 left-1/3 w-56 h-56 bg-gradient-to-tr from-pink-400/30 to-yellow-400/30 rounded-full mix-blend-multiply blur-xl animate-pulse"></div>
      </div>

      {/* Floating emoji elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {positions.map((pos, i) => (
          <div
            key={i}
            className={`absolute animate-float text-3xl will-change-transform ${
              i % 2 === 0 ? "text-blue-400/60" : "text-pink-400/60"
            }`}
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${5 + i}s`,
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
            }}
          >
            {["🌟", "🎮", "💡", "🚀", "💫"][i]}
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg) scale(1);
          }
          50% {
            transform: translateY(-20px) rotate(5deg) scale(1.05);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
