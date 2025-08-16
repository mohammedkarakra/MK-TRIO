import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { ProjectsGallery } from "@/components/projects-gallery";
import { ProcessTabs } from "@/components/process-tabs";
import { ContactFooter } from "@/components/contact-footer";
import { Button } from "@/components/ui/button";
import { MessageSquare, PenTool, Hammer } from "lucide-react";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Header />
      <HeroSection />
      
      {/* Process Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Consult */}
            <div className="text-center">
              <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-inter font-bold mb-4">Consult</h3>
              <p className="text-gray-600 mb-6">
                Prior to final decision of home building, we offer consulting services. 
                It can be regarding size and complexity, budgeting for the project, timing 
                or even purchasing land with idea of building new home.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                Schedule a Call
              </Button>
            </div>
            
            {/* Design */}
            <div className="text-center">
              <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <PenTool className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-inter font-bold mb-4">Design</h3>
              <p className="text-gray-600 mb-6">
                MK Trio has in-house architects to create preliminary and permit ready drawings 
                for home additions, renovations and new home construction projects. Our options 
                include 3d rendering, mechanical drawings and permit submitting.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                Select Package
              </Button>
            </div>
            
            {/* Build */}
            <div className="text-center">
              <div className="bg-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Hammer className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-inter font-bold mb-4">Build</h3>
              <p className="text-gray-600 mb-6">
                We specialize on modern, traditional and luxury home construction in Greater 
                Toronto Area. Contact us for detailed estimate and breakdown of all home building 
                stages to understand hard and soft costs.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                Schedule a Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />
      <ProjectsGallery />
      
      {/* Quote Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-inter font-bold mb-8">
            "Start with a Consultation. Building New Home should not be complicated."
          </h2>
          <h3 className="text-2xl mb-8">Simplified construction Process.</h3>
          <p className="text-xl max-w-4xl mx-auto mb-12">
            At MK Trio we can take care of all construction management and documents for obtaining 
            permit and finally moving in. No reason deal with multiple companies.
          </p>
          <Button
            onClick={() => scrollToSection("projects")}
            className="bg-white text-primary hover:bg-gray-100"
          >
            View Projects
          </Button>
        </div>
      </section>

      <ProcessTabs />
      
      {/* Home Types */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Traditional */}
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Traditional style home"
                className="rounded-xl shadow-lg w-full mb-6"
              />
              <h4 className="text-lg text-gray-600 mb-2">Style of Neighbourhood</h4>
              <h3 className="text-2xl font-inter font-bold text-primary mb-4">Traditional Homes</h3>
              <p className="text-gray-600 mb-6">
                Very often our clients want to build new home in Toronto neighborhood with keeping 
                traditional style that matches specific area. Interior can be completely different 
                from outside finishes.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                More Details
              </Button>
            </div>
            
            {/* Modern */}
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Modern style home"
                className="rounded-xl shadow-lg w-full mb-6"
              />
              <h4 className="text-lg text-gray-600 mb-2">Now Popular in Toronto</h4>
              <h3 className="text-2xl font-inter font-bold text-primary mb-4">Modern Homes</h3>
              <p className="text-gray-600 mb-6">
                Most of our jobs fall under Modern Homes category. This is what our project managers 
                and architects truly thrive and specialize in. Every project is very unique and 
                challenging with modern finishes.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                More Details
              </Button>
            </div>
            
            {/* Luxury */}
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Luxury home exterior"
                className="rounded-xl shadow-lg w-full mb-6"
              />
              <h4 className="text-lg text-gray-600 mb-2">Exploring the Possibilities</h4>
              <h3 className="text-2xl font-inter font-bold text-primary mb-4">Luxury Homes</h3>
              <p className="text-gray-600 mb-6">
                Probably the most complicated projects that are out there labeled luxury. Luxury 
                custom homes stand out with materials that are used everywhere throughout the house. 
                Everything is literally unique and top notch.
              </p>
              <Button
                variant="link"
                onClick={() => scrollToSection("contact")}
                className="text-accent hover:text-accent/80 p-0"
              >
                More Details
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
