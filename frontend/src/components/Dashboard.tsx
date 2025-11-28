import React, { useState } from "react";
import {
  Brain,
  ClipboardList,
  Gamepad2,
  Award,
  Play,
  Sparkles,
  Heart,
  Users,
  ArrowRight,
} from "lucide-react";

const Dashboard = () => {
  const [currentSection, setCurrentSection] = useState("home");
  const [isAnimating, setIsAnimating] = useState(false);

  // Modern glassmorphism navigation
  const Navigation = () => (
    <nav className="bg-background/80 backdrop-blur-xl shadow-xl sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-8 py-5 flex items-center justify-between">
        <div className="flex items-center space-x-4 group cursor-pointer">
          <div className="relative">
            <Brain className="w-12 h-12 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-all duration-300 drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm">
            DetectiKid
          </h1>
        </div>

        <div className="hidden lg:flex items-center space-x-3 bg-background/60 backdrop-blur-md rounded-full px-3 py-3 shadow-md border border-border">
          {[
            { id: "home", label: "Home", icon: Sparkles },
            { id: "understanding", label: "Understanding ADHD", icon: Brain },
            { id: "discovery", label: "Kids' Discovery", icon: Gamepad2 },
            { id: "resources", label: "Parent Resources", icon: ClipboardList },
            { id: "support", label: "Support & Help", icon: Users },
            { id: "assessment", label: "Assessment Report", icon: Award },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentSection(id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                currentSection === id
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
                  : "text-secondary hover:text-blue-600 dark:hover:text-blue-300 hover:bg-muted/30"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  // Home section
  const HomeSection = () => (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black transition-colors">
      <div className="container mx-auto px-8 pt-24 pb-16 relative z-10">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh]">
          <div className="space-y-10">
            <div className="inline-flex items-center space-x-3 bg-muted/40 rounded-full px-6 py-3 border border-border shadow-md">
              <Heart className="w-5 h-5 text-pink-600 dark:text-pink-400" />
              <span className="font-semibold text-secondary">
                Supporting Every Child's Journey
              </span>
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </div>

            <h1 className="text-6xl lg:text-7xl font-black leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Understanding
              </span>
              <br />
              <span className="text-primary">Your Child,</span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Together
              </span>
            </h1>

            <p className="text-xl text-secondary leading-relaxed max-w-2xl">
              DetectiKid offers a{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                compassionate
              </span>{" "}
              and
              <span className="font-semibold text-purple-600 dark:text-purple-400">
                {" "}
                data-driven approach
              </span>{" "}
              to support children and families in understanding and managing ADHD.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-3">
                <Play className="w-6 h-6" />
                <span>Start the Assessment</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
              </button>

              <button className="bg-background text-primary px-8 py-4 rounded-xl font-bold text-lg border border-border hover:border-blue-300 dark:hover:border-blue-500 hover:bg-muted/40 transition-all duration-300 shadow-md">
                Learn About ADHD
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="https://cdn-icons-png.flaticon.com/512/201/201818.png"
              alt="Happy Family"
              className="w-[450px] h-[450px] relative z-10 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Why DetectiKid Section */}
        <div className="mt-40">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6 text-primary">
              Why Choose DetectiKid?
            </h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              Empowering families with{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                evidence-based tools
              </span>
              ,{" "}
              <span className="font-semibold text-purple-600 dark:text-purple-400">
                personalized insights
              </span>
              , and{" "}
              <span className="font-semibold text-pink-600 dark:text-pink-400">
                compassionate support
              </span>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "What is ADHD?",
                description:
                  "Gain a clear understanding of ADHD, its symptoms, and how it impacts children with expert insights.",
                icon: Brain,
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                title: "Interactive Quizzes",
                description:
                  "Engage your child with fun, scientifically-designed quizzes to identify potential ADHD indicators.",
                icon: Gamepad2,
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "Parent Resources",
                description:
                  "Explore curated strategies, daily routines, and expert tips to support your child's well-being.",
                icon: ClipboardList,
                gradient: "from-pink-500 to-orange-500",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="relative group bg-background/90 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 border border-border"
              >
                <div
                  className={`inline-flex p-5 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6`}
                >
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  {feature.title}
                </h3>

                <p className="text-muted mb-6 leading-relaxed text-lg">
                  {feature.description}
                </p>
                <button
                  className={`flex items-center space-x-2 font-semibold text-lg text-transparent bg-gradient-to-r ${feature.gradient} bg-clip-text hover:underline`}
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navigation />
      <div
        className={`transition-all duration-500 ${
          isAnimating
            ? "opacity-0 translate-y-8"
            : "opacity-100 translate-y-0"
        }`}
      >
        {currentSection === "home" && <HomeSection />}
      </div>
    </div>
  );
};

export default Dashboard;
