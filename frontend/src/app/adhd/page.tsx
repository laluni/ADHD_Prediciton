"use client";
import Link from "next/link";
import { Brain, BookOpen, Users, Home, Stethoscope, HelpCircle, ArrowRight, Sparkles, CheckCircle, Lightbulb } from "lucide-react";

export default function UnderstandingADHD() {
  const topics = [
    {
      title: "What is ADHD?",
      description: "Learn the fundamentals of Attention Deficit Hyperactivity Disorder, its types, and how it affects children.",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      href: "#"
    },
    {
      title: "Common Signs",
      description: "Recognize the key indicators and symptoms that may suggest your child could benefit from assessment.",
      icon: Lightbulb,
      color: "from-yellow-500 to-orange-500",
      href: "#"
    },
    {
      title: "How Teachers Can Help",
      description: "Discover classroom strategies and accommodations that support children with ADHD in educational settings.",
      icon: Users,
      color: "from-green-500 to-emerald-500",
      href: "#"
    },
    {
      title: "Home Routines",
      description: "Build effective daily routines and structures that help your child thrive at home.",
      icon: Home,
      color: "from-purple-500 to-pink-500",
      href: "#"
    },
    {
      title: "Diagnosis Basics",
      description: "Understand the professional assessment process and what to expect during evaluation.",
      icon: Stethoscope,
      color: "from-red-500 to-rose-500",
      href: "#"
    },
    {
      title: "FAQs for Parents",
      description: "Get answers to the most common questions parents have about ADHD and their child's development.",
      icon: HelpCircle,
      color: "from-indigo-500 to-purple-500",
      href: "#"
    },
  ];

  const keyPoints = [
    "ADHD is a neurodevelopmental condition, not a behavioral problem",
    "Early identification and support can significantly improve outcomes",
    "Every child with ADHD has unique strengths and challenges",
    "Parents play a crucial role in their child's success",
    "Professional assessment provides the foundation for effective support"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/20 to-purple-50/20 dark:from-background dark:via-blue-950/20 dark:to-purple-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-6">
            <BookOpen className="w-4 h-4" />
            Parent Education Hub
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Understanding <span className="gradient-text">ADHD</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your comprehensive guide to understanding ADHD, with practical insights and evidence-based information 
            to help you support your child's unique journey.
          </p>
        </div>

        {/* Key Points */}
        <div className="bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-lg mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              What Every Parent Should Know
            </h2>
            <p className="text-muted-foreground">
              Essential insights to help you understand and support your child
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {keyPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Topics Grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Explore Key Topics
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Dive deep into the topics that matter most for understanding and supporting your child.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topics.map((topic, index) => (
              <Link
                key={topic.title}
                href={topic.href}
                className="group relative bg-card rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${topic.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <topic.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {topic.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-3xl p-8 lg:p-12 border border-primary/20">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-primary" />
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Ready to Take the Next Step?
              </h2>
            </div>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Understanding ADHD is just the beginning. Our interactive assessment games can help you gain 
              deeper insights into your child's unique patterns and strengths.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/games"
                className="inline-flex items-center gap-2 bg-white text-primary-foreground px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <span>Start Assessment Games</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent transition-all duration-300"
              >
                <span>Explore Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
