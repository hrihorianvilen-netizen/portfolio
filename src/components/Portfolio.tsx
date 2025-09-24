import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Briefcase, TrendingUp, Users } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Strategic Business Initiative",
      description: "Led a comprehensive digital transformation project that increased operational efficiency by 40% and reduced costs by $2M annually.",
      category: "Strategy",
      icon: <TrendingUp className="w-6 h-6" />,
      technologies: ["Leadership", "Analytics", "Process Optimization"],
      highlights: ["40% efficiency increase", "Cost reduction", "Team coordination"]
    },
    {
      title: "Cross-Functional Team Leadership",
      description: "Managed a diverse team of 25+ professionals across multiple departments to deliver a complex multi-phase project ahead of schedule.",
      category: "Management",
      icon: <Users className="w-6 h-6" />,
      technologies: ["Team Management", "Agile", "Communication"],
      highlights: ["25+ team members", "Early delivery", "Stakeholder alignment"]
    },
    {
      title: "Innovation Framework Development",
      description: "Designed and implemented a systematic approach to innovation that resulted in 12 new product concepts and 3 successful market launches.",
      category: "Innovation",
      icon: <Briefcase className="w-6 h-6" />,
      technologies: ["Innovation Design", "Market Research", "Product Development"],
      highlights: ["12 new concepts", "3 market launches", "Framework adoption"]
    }
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
              Portfolio
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A selection of impactful projects that demonstrate strategic thinking, 
              leadership excellence, and innovative problem-solving capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.title} 
                className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 group animate-scale-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                      <div className="text-accent-foreground">
                        {project.icon}
                      </div>
                    </div>
                    <Badge variant="secondary" className="bg-secondary/80">
                      {project.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-display text-primary group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-primary text-sm mb-2">Key Technologies & Methods</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="outline" 
                            className="text-xs border-border/50 hover:border-accent hover:text-accent transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-primary text-sm mb-2">Key Achievements</h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center">
                            <div className="w-1 h-1 bg-accent rounded-full mr-2" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all duration-200"
                    >
                      <ExternalLink size={14} className="mr-2" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in [animation-delay:0.6s] opacity-0 [animation-fill-mode:forwards]">
            <Button 
              variant="outline" 
              size="lg"
              className="border-border hover:border-accent hover:text-accent transition-colors duration-200 px-8"
            >
              View All Projects
              <ExternalLink size={18} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;