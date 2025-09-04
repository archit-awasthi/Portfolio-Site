import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Code,
  Globe,
  Database,
  Cloud,
  Gavel,
  Github,
  Linkedin,
  Mail,
  Send,
  ArrowDown,
  Menu,
  CloudSnow,
  Package,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("POST", "/api/contact", formData);
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in");
        }
      });
    }, observerOptions);

    document.querySelectorAll("section").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen text-foreground relative"
      style={{
        backgroundImage:
          "url('https://i.postimg.cc/NjHbScJp/20250827-1906-Dazzling-City-Skyline-remix-01k3nvqkkcfm59fsv8asbjcjex.png')",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundPosition: "bottom",
      }}
    >
      {/* your content goes here */}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-accent" data-testid="logo">
              AA
            </div>
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-foreground hover:text-accent transition-colors duration-200"
                data-testid="nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-accent transition-colors duration-200"
                data-testid="nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-foreground hover:text-accent transition-colors duration-200"
                data-testid="nav-skills"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-foreground hover:text-accent transition-colors duration-200"
                data-testid="nav-projects"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-accent transition-colors duration-200"
                data-testid="nav-contact"
              >
                Contact
              </button>
            </div>
            <button
              className="md:hidden text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-btn"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-card border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors duration-200"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors duration-200"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors duration-200"
                data-testid="mobile-nav-skills"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors duration-200"
                data-testid="mobile-nav-projects"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block px-3 py-2 text-foreground hover:text-accent transition-colors duration-200"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative"
      >
        <div className="text-center z-10 px-4 sm:px-6 lg:px-8 fade-in">
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 glow-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            data-testid="hero-name"
          >
            Archit Awasthi
          </motion.h1>
          <motion.h2
            className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            data-testid="hero-subtitle"
          >
            Aspiring Software Development Engineer | Cloud & DevOps Enthusiast
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            data-testid="hero-tagline"
          >
            Exploring the intersection of software, cloud, and automation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Button
              onClick={() => scrollToSection("about")}
              className="inline-flex items-center px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all duration-200 floating"
              data-testid="hero-cta"
            >
              Get to know me
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12 text-accent"
            data-testid="about-title"
          >
            About Me
          </h2>
          <div className="glass-card rounded-lg p-8 sm:p-12">
            <p
              className="text-lg leading-relaxed text-center text-muted-foreground"
              data-testid="about-description"
            >
              I'm a BTech Computer Science student passionate about software
              engineering, cloud computing, and DevOps practices. With hands-on
              experience in building projects around cloud storage, automation
              tools, and system management, I enjoy solving real-world problems
              and continuously improving my technical skills.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20"
      >
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12 text-accent"
            data-testid="skills-title"
          >
            Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Languages & Programming */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-transform duration-200"
              data-testid="skill-card-languages"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Code className="w-6 h-6 text-accent mr-3" />
                  <h3 className="text-xl font-semibold">
                    Languages & Programming
                  </h3>
                </div>
                <div className="space-y-2">
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-python"
                  >
                    Python
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-c"
                  >
                    C
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-cpp"
                  >
                    C++
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-java"
                  >
                    Java
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Web & Backend */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-transform duration-200"
              data-testid="skill-card-web"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Globe className="w-6 h-6 text-accent mr-3" />
                  <h3 className="text-xl font-semibold">Web & Backend</h3>
                </div>
                <div className="space-y-2">
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-fastapi"
                  >
                    FastAPI
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-javascript"
                  >
                    JavaScript
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-react"
                  >
                    React.js
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-typescript"
                  >
                    Node.js
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Databases */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-transform duration-200"
              data-testid="skill-card-databases"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Database className="w-6 h-6 text-accent mr-3" />
                  <h3 className="text-xl font-semibold">Databases</h3>
                </div>
                <div className="space-y-2">
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-mysql"
                  >
                    MySQL
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-planetscale"
                  >
                    PostgreSQL
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Cloud & DevOps */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-transform duration-200"
              data-testid="skill-card-cloud"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Cloud className="w-6 h-6 text-accent mr-3" />
                  <h3 className="text-xl font-semibold">Cloud & DevOps</h3>
                </div>
                <div className="space-y-2">
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-aws"
                  >
                    AWS
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-oracle"
                  >
                    Oracle Cloud
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-docker"
                  >
                    Docker
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-github-actions"
                  >
                    GitHub Actions
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-linux"
                  >
                    Linux
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-cicd"
                  >
                    CI/CD
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tools */}
          <div className="mt-8 text-center">
            <Card
              className="glass-card border-0 inline-block"
              data-testid="skill-card-tools"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <Gavel className="w-6 h-6 text-accent mr-3" />
                  <h3 className="text-xl font-semibold">Tools</h3>
                </div>
                <div className="space-y-2">
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-git"
                  >
                    Git
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-vscode"
                  >
                    VS Code
                  </span>
                  <span
                    className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    data-testid="skill-figma"
                  >
                    Figma
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12 text-accent"
            data-testid="projects-title"
          >
            Projects
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* SkyVault Project */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-all duration-200 group"
              data-testid="project-skyvault"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <CloudSnow className="w-8 h-8 text-accent mr-3" />
                  <h3 className="text-2xl font-bold">SkyVault</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Cloud-based File Management System
                </p>
                <p className="text-foreground mb-6">
                  Developed with FastAPI and MySQL for secure file uploads,
                  downloads, and management. Integrated JWT authentication and
                  AWS S3 for scalable cloud storage. Deployed with Docker and
                  GitHub Actions CI/CD.
                </p>
                <Button
                  asChild
                  className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-200 group-hover:scale-105"
                >
                  <a
                    href="https://github.com/archit-awasthi"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="project-skyvault-link"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub Repo
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* AutoDock Project */}
            <Card
              className="glass-card border-0 hover:scale-105 transition-all duration-200 group"
              data-testid="project-autodock"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Package className="w-8 h-8 text-accent mr-3" />
                  <h3 className="text-2xl font-bold">AutoDock</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Automated Container Orchestration Gavel
                </p>
                <p className="text-foreground mb-6">
                  Interactive CLI tool for managing Docker containers. Features
                  container monitoring, cleanup, and automated workflows with
                  GitHub Actions CI/CD.
                </p>
                <Button
                  asChild
                  className="inline-flex items-center px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-200 group-hover:scale-105"
                >
                  <a
                    href="https://github.com/archit-awasthi"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="project-autodock-link"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub Repo
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-3xl sm:text-4xl font-bold text-center mb-12 text-accent"
            data-testid="contact-title"
          >
            Contact Me
          </h2>
          <Card className="glass-card border-0">
            <CardContent className="p-8 sm:p-12">
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-testid="contact-form"
              >
                <div>
                  <Label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-foreground"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-foreground"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-foreground resize-none"
                    data-testid="input-message"
                  />
                </div>
                <div className="text-center">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all duration-200 disabled:opacity-50"
                    data-testid="button-submit"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h3
              className="text-2xl font-bold mb-6 text-accent"
              data-testid="footer-title"
            >
              Let's Connect
            </h3>
            <div className="flex justify-center space-x-6 mb-8">
              <a
                href="https://github.com/archit-awasthi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-secondary rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                data-testid="link-github"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/architawasthi7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-secondary rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:architawasthims7@gmail.com"
                className="flex items-center justify-center w-12 h-12 bg-secondary rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                data-testid="link-email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <p className="text-muted-foreground" data-testid="footer-copyright">
              © 2025 Archit Awasthi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
