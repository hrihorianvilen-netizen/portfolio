import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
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
  );
};

export default Index;
