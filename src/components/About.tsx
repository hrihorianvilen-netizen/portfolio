import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Code, Award, Target } from "lucide-react";
import InteractiveGeometry from "@/components/3D/InteractiveGeometry";

const About = () => {
  const skills = [
    "Leadership", "Strategy", "Innovation", "Project Management",
    "Team Building", "Problem Solving", "Communication", "Analysis"
  ];

  const achievements = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Excellence Award",
      description: "Recognized for outstanding performance and innovation"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Strategic Leadership",
      description: "Led multiple high-impact projects to successful completion"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Technical Expertise",
      description: "Deep knowledge across multiple domains and technologies"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30 relative">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <InteractiveGeometry />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate professional with a proven track record of delivering exceptional results. 
              Combining strategic thinking with hands-on expertise to drive meaningful impact.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Profile Section */}
            <div className="animate-slide-in">
              <Card className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mr-4">
                      <User className="text-accent-foreground" size={24} />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-primary">
                      Professional Journey
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    With years of experience across diverse industries, I bring a unique perspective to every project. 
                    My approach combines analytical rigor with creative problem-solving, ensuring solutions that are 
                    both innovative and practical.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I believe in the power of collaboration, continuous learning, and maintaining the highest 
                    standards of professional excellence. Every project is an opportunity to create lasting value 
                    and meaningful impact.
                  </p>
                </CardContent>
              </Card>

              {/* Skills Section */}
              <Card className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 mt-8">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl font-semibold text-primary mb-6">
                    Core Competencies
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {skills.map((skill, index) => (
                      <Badge 
                        key={skill} 
                        variant="secondary"
                        className="bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors duration-200 px-4 py-2 text-sm font-medium animate-scale-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Achievements Section */}
            <div className="space-y-6 animate-slide-in [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]">
              <h3 className="font-display text-2xl font-semibold text-primary mb-8">
                Key Achievements
              </h3>
              
              {achievements.map((achievement, index) => (
                <Card 
                  key={achievement.title} 
                  className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 group animate-scale-in"
                  style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                        <div className="text-accent-foreground">
                          {achievement.icon}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary text-lg mb-2">
                          {achievement.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;