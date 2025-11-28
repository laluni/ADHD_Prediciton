"use client";
import { MessageCircle, HelpCircle, Mail, Phone, Clock, Users, ArrowRight, Sparkles, Heart, Shield } from "lucide-react";
import { useState } from "react";

export default function Support() {
  const [selectedTopic, setSelectedTopic] = useState("");

  const supportOptions = [
    {
      title: "Chat with our Assistant",
      description: "Get instant answers about ADHD and our assessment tools from our AI assistant.",
      icon: MessageCircle,
      color: "from-blue-500 to-cyan-500",
      responseTime: "Instant",
      href: "#"
    },
    {
      title: "Browse FAQs",
      description: "Find quick answers to the most common questions from parents and caregivers.",
      icon: HelpCircle,
      color: "from-green-500 to-emerald-500",
      responseTime: "Self-service",
      href: "#"
    },
    {
      title: "Email our Support Team",
      description: "Get personalized help from our expert support team whenever you need it.",
      icon: Mail,
      color: "from-purple-500 to-pink-500",
      responseTime: "24-48 hours",
      href: "#"
    },
  ];

  const faqTopics = [
    "Getting Started",
    "Assessment Process",
    "Understanding Results",
    "Technical Issues",
    "Privacy & Security",
    "Account Management"
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "support@detectikid.com",
      responseTime: "Within 24 hours"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "+1 (555) 123-4567",
      responseTime: "Mon-Fri, 9AM-6PM EST"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Available on website",
      responseTime: "Instant response"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/20 to-purple-50/20 dark:from-background dark:via-blue-950/20 dark:to-purple-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-6">
            <Heart className="w-4 h-4" />
            We're Here to Help
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            How Can We <span className="gradient-text">Help You</span>?
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our dedicated support team is here to assist you every step of the way. 
            Choose the option that works best for you.
          </p>
        </div>

        {/* Support Options */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {supportOptions.map((option, index) => (
            <div
              key={option.title}
              className="group relative bg-card rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${option.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <option.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {option.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {option.description}
                </p>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <Clock className="w-4 h-4" />
                  <span>Response time: {option.responseTime}</span>
                </div>
                
                <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors group-hover:gap-3">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-lg mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about our platform and services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {faqTopics.map((topic, index) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  selectedTopic === topic
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-secondary/50 border-border text-foreground hover:bg-secondary hover:border-primary/20"
                }`}
              >
                <span className="font-medium">{topic}</span>
              </button>
            ))}
          </div>

          <div className="bg-secondary/30 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {selectedTopic || "Select a topic above"}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {selectedTopic 
                ? "Here you'll find detailed answers to questions about " + selectedTopic.toLowerCase() + ". Our comprehensive FAQ section covers everything you need to know."
                : "Click on any topic above to see frequently asked questions and detailed answers."
              }
            </p>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Contact Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">
                Direct Contact
              </h2>
            </div>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Prefer to speak directly with our support team? We're here to help with 
              personalized assistance and expert guidance.
            </p>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <div key={method.title} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <method.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{method.title}</h3>
                    <p className="text-muted-foreground">{method.description}</p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {method.responseTime}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-3xl p-8 border border-primary/20">
            <div className="text-center mb-6">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Send us a Message
              </h3>
              <p className="text-muted-foreground">
                We'll get back to you as soon as possible
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors">
                  <option>General Question</option>
                  <option>Technical Issue</option>
                  <option>Assessment Help</option>
                  <option>Account Support</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              <span>Expert Team</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
