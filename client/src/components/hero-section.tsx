import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export function HeroSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectDescription: "",
  });
  
  const { toast } = useToast();

  const consultationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/consultation", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Consultation Request Sent",
        description: "We'll contact you within 24 hours to discuss your project.",
      });
      setFormData({ name: "", phone: "", email: "", projectDescription: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send consultation request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    consultationMutation.mutate(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="hero-overlay absolute inset-0" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-inter font-bold mb-6">
              TORONTO CUSTOM HOME BUILDER
            </h1>
            <h2 className="text-2xl lg:text-3xl font-light mb-8">Start with a Vision</h2>
            <p className="text-xl mb-8 leading-relaxed">
              MK Trio proudly services Toronto and surrounding cities for all types of custom home projects. 
              Our goal is to provide exceptional customer service and full transparency of process and cost 
              for your design and build projects.
            </p>
          </div>
          
          {/* Right Form */}
          <Card className="shadow-2xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-inter font-bold text-primary mb-6">
                Request a Consultation
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="focus:ring-2 focus:ring-accent"
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="focus:ring-2 focus:ring-accent"
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="focus:ring-2 focus:ring-accent"
                />
                <Textarea
                  name="projectDescription"
                  placeholder="Project description"
                  rows={4}
                  value={formData.projectDescription}
                  onChange={handleInputChange}
                  className="focus:ring-2 focus:ring-accent resize-none"
                />
                <Button
                  type="submit"
                  className="w-full bg-accent text-white hover:bg-accent/90"
                  disabled={consultationMutation.isPending}
                >
                  {consultationMutation.isPending ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
