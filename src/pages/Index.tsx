import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import CustomCursor from "@/components/CustomCursor";
import BackgroundGeometry from "@/components/3D/BackgroundGeometry";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <CustomCursor />
      <BackgroundGeometry className="fixed inset-0 z-0 opacity-10" />
      
      <div className="relative z-10">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Portfolio />
          <Contact />
        </main>
        
        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-8">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="font-display font-bold text-xl mb-4 md:mb-0">
                Portfolio
              </div>
              <div className="text-primary-foreground/80 text-sm">
                © 2024 Professional Portfolio. Crafted with excellence.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
