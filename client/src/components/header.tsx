import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const services = [
  { id: "painting", name: "Painting" },
  { id: "flooring", name: "Flooring" },
  { id: "landscaping", name: "Landscaping" },
  { id: "renovation", name: "Full Renovation" },
  { id: "custom-build", name: "Build Your Own Home" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Account for fixed header
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-3xl font-inter font-bold text-primary">MK Trio</h1>
            <span className="ml-2 text-sm text-gray-600">Custom Home Builders</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-secondary hover:text-accent transition-colors"
            >
              Home
            </button>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="text-secondary hover:text-accent transition-colors flex items-center">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {services.map((service) => (
                  <DropdownMenuItem
                    key={service.id}
                    onClick={() => scrollToSection(service.id)}
                    className="cursor-pointer"
                  >
                    {service.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="text-secondary hover:text-accent transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("process")}
              className="text-secondary hover:text-accent transition-colors cursor-pointer"
            >
              Process
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="text-secondary hover:text-accent transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Contact Info & CTA */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:block text-right">
              <div className="text-sm text-gray-600">CALL:</div>
              <div className="font-semibold text-primary">(416) 891-8900</div>
            </div>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-accent text-white hover:bg-accent/90"
            >
              Get Started
            </Button>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button
                type="button"
                onClick={() => {
                  scrollToSection("home");
                  setIsMenuOpen(false);
                }}
                className="text-left text-secondary hover:text-accent transition-colors cursor-pointer"
              >
                Home
              </button>
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    scrollToSection(service.id);
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-secondary hover:text-accent transition-colors pl-4 cursor-pointer"
                >
                  {service.name}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  scrollToSection("projects");
                  setIsMenuOpen(false);
                }}
                className="text-left text-secondary hover:text-accent transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToSection("process");
                  setIsMenuOpen(false);
                }}
                className="text-left text-secondary hover:text-accent transition-colors cursor-pointer"
              >
                Process
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToSection("contact");
                  setIsMenuOpen(false);
                }}
                className="text-left text-secondary hover:text-accent transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
