"use client";
import FloatingElements from "../components/FloatingElements";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Star, Users, Shield, Zap, Heart, Brain, Sparkles, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "DetectiKid helped us understand our son better than any other resource. The games were engaging and the insights were invaluable.",
      author: "Sarah M.",
      role: "Mother of 8-year-old"
    },
    {
      text: "As a teacher, I recommend DetectiKid to all parents. It's evidence-based and provides practical strategies.",
      author: "Mr. Johnson",
      role: "Elementary School Teacher"
    },
    {
      text: "The assessment was so gentle and child-friendly. My daughter actually enjoyed the process!",
      author: "Maria L.",
      role: "Mother of 6-year-old"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      title: "Evidence-Based Assessment",
      description: "Our scientifically validated tools provide accurate insights into your child's attention patterns.",
      icon: Brain,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Child-Friendly Games",
      description: "Engaging, age-appropriate activities that feel like play, not tests.",
      icon: Zap,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Parent Resources",
      description: "Comprehensive guides, strategies, and support for your family's journey.",
      icon: Heart,
      color: "from-green-500 to-emerald-500"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Families Helped" },
    { number: "95%", label: "Parent Satisfaction" },
    { number: "50+", label: "Expert Resources" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="relative min-h-screen">
      <FloatingElements />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-blue-50/30 to-purple-50/30 dark:from-background dark:via-blue-950/30 dark:to-purple-950/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Content */}
            <div className="animate-slide-up">
              
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Understanding Your Child,{" "}
                <span className="gradient-text">
                  Together
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                DetectiKid offers a compassionate, evidence-based approach to understanding ADHD. 
                Start your journey with interactive assessments and access resources tailored to your family's needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/parent-questionnaire"
                  className="group inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent transition-all duration-300"
                >
                  <span>Start Parent Assessment</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link
                  href="/games"
                  className="group inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent transition-all duration-300"
                >
                  <Play className="w-5 h-5" />
                  <span>Explore Kids' Games</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                  <span>Evidence-Based</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span>Expert Approved</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-scale-in">
              <div className="relative">
                <Image
                  src="/Selection.png"
                  alt="Happy family with child"
                  width={500}
                  height={500}
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg animate-bounce-slow">
                  <Star className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section
      <section className="py-16 bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">DetectiKid</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive platform combines cutting-edge technology with compassionate care to support your family's journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative p-8 bg-card rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="py-20 bg-gradient-to-br from-primary/5 to-purple-500/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              What Parents Are <span className="gradient-text">Saying</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Real stories from families who've found support and understanding through DetectiKid.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-xl border border-border">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl lg:text-2xl text-foreground mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonials[currentTestimonial].author.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-foreground">
                      {testimonials[currentTestimonial].author}
                    </div>
                    <div className="text-muted-foreground">
                      {testimonials[currentTestimonial].role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join thousands of families who've found clarity, support, and hope through DetectiKid.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/parent-questionnaire"
              className="inline-flex items-center gap-2 text-[#000000] bg-white  px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              <span>Start Assessment</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary transition-colors duration-300"
            >
              <span>Explore Resources</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}