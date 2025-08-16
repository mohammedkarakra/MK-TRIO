import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const services = [
  {
    id: "painting",
    title: "Professional Painting Services",
    description: "Transform your space with our expert painting services. From interior accent walls to complete exterior makeovers, our skilled painters deliver flawless results using premium materials and proven techniques.",
    features: [
      "Interior & Exterior Painting",
      "Color Consultation",
      "Surface Preparation & Priming",
      "Specialty Finishes & Textures",
    ],
    buttonText: "Get Painting Quote",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Professional painters working on home interior",
    reverse: false,
  },
  {
    id: "flooring",
    title: "Premium Flooring Installation",
    description: "Upgrade your home with beautiful, durable flooring solutions. We install hardwood, laminate, tile, and luxury vinyl with precision and attention to detail that ensures long-lasting beauty.",
    features: [
      "Hardwood & Engineered Wood",
      "Luxury Vinyl & Laminate",
      "Tile & Natural Stone",
      "Subfloor Preparation",
    ],
    buttonText: "Explore Flooring Options",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Modern hardwood flooring installation",
    reverse: true,
  },
  {
    id: "landscaping",
    title: "Landscape Design & Installation",
    description: "Create stunning outdoor spaces that complement your home's architecture. Our landscape design team crafts beautiful, functional outdoor environments that enhance your property's value and your quality of life.",
    features: [
      "Custom Landscape Design",
      "Hardscape & Patio Installation",
      "Garden & Planting Design",
      "Irrigation & Lighting Systems",
    ],
    buttonText: "Plan Your Landscape",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Beautiful landscaped backyard with modern patio",
    reverse: false,
  },
  {
    id: "renovation",
    title: "Complete Home Renovation",
    description: "Transform your existing home into your dream space. Our full renovation services handle everything from concept to completion, managing all trades and ensuring seamless project coordination.",
    features: [
      "Whole House Renovations",
      "Kitchen & Bathroom Remodeling",
      "Basement Finishing",
      "Home Additions",
    ],
    buttonText: "Start Your Renovation",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Complete home renovation project",
    reverse: true,
  },
  {
    id: "custom-build",
    title: "Build Your Own Custom Home",
    description: "Bring your vision to life with a completely custom home designed and built specifically for your lifestyle. From initial design concepts to final walkthrough, we guide you through every step of creating your perfect home.",
    features: [
      "Architectural Design Services",
      "Permit & Approval Management",
      "Construction Management",
      "Quality Control & Inspections",
    ],
    buttonText: "Begin Your Custom Build",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Custom home under construction",
    reverse: false,
  },
];

export function ServicesSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 ${index % 2 === 1 ? "bg-gray-50" : ""}`}
        >
          <div className="container mx-auto px-4">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${service.reverse ? "lg:grid-flow-col-dense" : ""}`}>
              <div className={service.reverse ? "lg:col-start-2" : ""}>
                <h2 className="text-4xl font-inter font-bold text-primary mb-6">
                  {service.title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="text-accent mr-3 h-5 w-5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={scrollToContact}
                  className="bg-accent text-white hover:bg-accent/90"
                >
                  {service.buttonText}
                </Button>
              </div>
              <div className={service.reverse ? "lg:col-start-1" : ""}>
                <img
                  src={service.image}
                  alt={service.alt}
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
