import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import FloatingElements from "@/components/3D/FloatingElements";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-95" />
      
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional workspace" 
          className="w-full h-full object-cover opacity-20" 
        />
      </div>

      {/* 3D Floating Elements */}
      <FloatingElements className="z-5 opacity-30" />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Professional
              <span className="bg-gradient-accent bg-clip-text text-transparent block">
                Excellence
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed animate-fade-in [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]">
              Crafting innovative solutions with precision, creativity, and unwavering commitment to quality. 
              Transforming ideas into impactful results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:0.4s] opacity-0 [animation-fill-mode:forwards]">
              <Button 
                onClick={() => scrollToSection("portfolio")}
                size="lg"
                className="bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all duration-300 font-semibold px-8 py-6 text-lg"
              >
                View My Work
                <ArrowDown className="ml-2" size={20} />
              </Button>
              
              <Button 
                onClick={() => scrollToSection("contact")}
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg"
              >
                <Mail className="mr-2" size={20} />
                Contact Me
              </Button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ArrowDown className="text-primary-foreground/60" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;