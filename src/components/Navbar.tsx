import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl">CoiffureAI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("features")} className="hover:text-primary transition-colors">
              Fonctionnalités
            </button>
            <button onClick={() => scrollToSection("process")} className="hover:text-primary transition-colors">
              Comment ça marche
            </button>
            <button onClick={() => scrollToSection("pricing")} className="hover:text-primary transition-colors">
              Tarifs
            </button>
            <button onClick={() => scrollToSection("faq")} className="hover:text-primary transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">
              Contact
            </button>
            <Button>Démo Gratuite</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection("features")}
              className="block w-full text-left hover:text-primary transition-colors"
            >
              Fonctionnalités
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="block w-full text-left hover:text-primary transition-colors"
            >
              Comment ça marche
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="block w-full text-left hover:text-primary transition-colors"
            >
              Tarifs
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="block w-full text-left hover:text-primary transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left hover:text-primary transition-colors"
            >
              Contact
            </button>
            <Button className="w-full">Démo Gratuite</Button>
          </div>
        )}
      </div>
    </nav>
  );
};
