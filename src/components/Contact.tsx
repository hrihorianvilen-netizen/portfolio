import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "contact@portfolio.com",
      href: "mailto:contact@portfolio.com"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Available Globally",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to discuss your next project or explore collaboration opportunities? 
              I'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300 animate-slide-in">
              <CardHeader>
                <CardTitle className="font-display text-2xl text-primary">
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-primary font-medium">
                        Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="border-border focus:border-accent focus:ring-accent/20"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-primary font-medium">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="border-border focus:border-accent focus:ring-accent/20"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-primary font-medium">
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="border-border focus:border-accent focus:ring-accent/20"
                      placeholder="What's this about?"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-primary font-medium">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="border-border focus:border-accent focus:ring-accent/20 resize-none"
                      placeholder="Tell me about your project or inquiry..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-accent text-accent-foreground hover:shadow-glow transition-all duration-300 font-semibold py-3"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2" size={18} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-in [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]">
              <Card className="bg-gradient-card shadow-card hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl font-semibold text-primary mb-6">
                    Let's Connect
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Whether you have a specific project in mind or just want to explore possibilities, 
                    I'm always interested in meaningful conversations about innovation, strategy, and collaboration.
                  </p>
                  
                  <div className="space-y-6">
                    {contactInfo.map((item, index) => (
                      <div 
                        key={item.label} 
                        className="flex items-center space-x-4 animate-scale-in"
                        style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
                      >
                        <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
                          <div className="text-accent-foreground">
                            {item.icon}
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-primary">{item.label}</p>
                          {item.href ? (
                            <a 
                              href={item.href}
                              className="text-muted-foreground hover:text-accent transition-colors duration-200"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-muted-foreground">{item.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-hero text-primary-foreground shadow-elegant">
                <CardContent className="p-8 text-center">
                  <h4 className="font-display text-xl font-semibold mb-4">
                    Ready to Start Something Great?
                  </h4>
                  <p className="text-primary-foreground/90 leading-relaxed mb-6">
                    Every successful project begins with a conversation. Let's discuss how we can 
                    work together to bring your vision to life.
                  </p>
                  <Button 
                    variant="secondary"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
                  >
                    Schedule a Call
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;