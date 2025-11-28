"use client";
import Link from "next/link";
import { Play, Clock, Target, Brain, Star, ArrowRight, Sparkles } from "lucide-react";

export default function Games() {
  const games = [
    { 
      emoji: "🐼", 
      title: "Animal Memory Game", 
      href: "/game4", 
      description: "Test working memory and attention through fun animal matching activities.",
      duration: "5-10 min",
      skills: ["Working Memory", "Attention"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50/20 to-purple-50/20 dark:from-background dark:via-blue-950/20 dark:to-purple-950/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-6">
            <Sparkles className="w-4 h-4" />
            Interactive Assessment Games
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            Let's <span className="gradient-text">Explore</span> Together!
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our carefully designed games help assess different aspects of attention and cognitive function 
            in a fun, engaging way that feels like play, not tests.
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {games.map((game, index) => (
            <Link 
              key={game.title} 
              href={game.href}
              className="group relative overflow-hidden bg-card rounded-3xl border border-border hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${game.bgColor} opacity-50`} />
              
              <div className="relative p-8">
                <div className="flex items-start gap-6">
                  
                  {/* Game Icon */}
                  <div className={`w-20 h-20 bg-gradient-to-r ${game.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {game.emoji}
                  </div>

                  {/* Game Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {game.title}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {game.description}
                    </p>

                    {/* Game Details */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{game.duration}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Target className="w-4 h-4" />
                        <span>Assessment Game</span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {game.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Play Button Overlay */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <Play className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-card rounded-3xl p-8 lg:p-12 border border-border shadow-lg">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-8 h-8 text-primary" />
                <h2 className="text-3xl font-bold text-foreground">
                  How It Works
                </h2>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary-foreground">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Play the Games</h3>
                    <p className="text-muted-foreground text-sm">Complete all four engaging assessment games at your child's pace.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary-foreground">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Get Insights</h3>
                    <p className="text-muted-foreground text-sm">Receive detailed analysis of your child's attention patterns and strengths.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary-foreground">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Access Resources</h3>
                    <p className="text-muted-foreground text-sm">Get personalized recommendations and strategies for supporting your child.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-2xl p-6">
              <div className="text-center">
                <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Complete All Games
                </h3>
                <p className="text-muted-foreground mb-4">
                  Finish all four assessment games to generate your comprehensive report with actionable insights.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-sm font-medium text-primary">
                  <Target className="w-4 h-4" />
                  <span>Estimated time: 20-30 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
