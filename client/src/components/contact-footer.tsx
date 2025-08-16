import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin } from "lucide-react";

export function ContactFooter() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    projectDescription: "",
  });
  
  const { toast } = useToast();

  const consultationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/consultation", {
        name: data.name,
        phone: data.phone,
        email: data.email,
        projectDescription: `${data.service ? `Service: ${data.service}\n` : ""}${data.projectDescription}`,
        service: data.service,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully",
        description: "We'll contact you within 24 hours to discuss your project.",
      });
      setFormData({ name: "", phone: "", email: "", service: "", projectDescription: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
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

  const handleServiceChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      service: value,
    }));
  };

  return (
    <footer id="contact" className="bg-secondary text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-3xl font-inter font-bold mb-6">Get In Touch</h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <Phone className="text-accent mr-4 h-5 w-5" />
                <span>(647) 778-5781</span>
              </div>
              <div className="flex items-center">
                <Mail className="text-accent mr-4 h-5 w-5" />
                <span>moekarakra92@gmail.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-accent mr-4 h-5 w-5" />
                <span>Toronto, Ontario, Canada</span>
              </div>
            </div>
            
            {/* Certifications */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-2 rounded">
                <img 
                  src="https://albohomes.ca/wp-content/uploads/2023/03/ohba-logo-1-1.png" 
                  alt="OHBA Member" 
                  className="h-12 w-auto mx-auto opacity-70"
                />
              </div>
              <div className="bg-white p-2 rounded">
                <img 
                  src="https://albohomes.ca/wp-content/uploads/2023/03/renomark-logo.png" 
                  alt="RenoMark" 
                  className="h-12 w-auto mx-auto opacity-70"
                />
              </div>
              <div className="bg-white p-2 rounded">
                <img 
                  src="https://albohomes.ca/wp-content/uploads/2023/03/bild-logo-1.png" 
                  alt="BILD Member" 
                  className="h-12 w-auto mx-auto opacity-70"
                />
              </div>
              <div className="bg-white p-2 rounded">
                <img 
                  src="https://albohomes.ca/wp-content/uploads/2023/03/tarion-logo.png" 
                  alt="Tarion" 
                  className="h-12 w-auto mx-auto opacity-70"
                />
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div>
            <h3 className="text-3xl font-inter font-bold mb-6">Start Your Project</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-accent"
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-accent"
                />
              </div>
              <Input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-accent"
              />
              <Select onValueChange={handleServiceChange} value={formData.service}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white focus:ring-2 focus:ring-accent">
                  <SelectValue placeholder="Select Service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="painting">Painting</SelectItem>
                  <SelectItem value="flooring">Flooring</SelectItem>
                  <SelectItem value="landscaping">Landscaping</SelectItem>
                  <SelectItem value="renovation">Full Renovation</SelectItem>
                  <SelectItem value="custom-build">Build Your Own Home</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                name="projectDescription"
                placeholder="Project Details"
                rows={4}
                value={formData.projectDescription}
                onChange={handleInputChange}
                className="bg-white/10 border-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-accent resize-none"
              />
              <Button
                type="submit"
                className="w-full bg-accent text-white hover:bg-accent/90"
                disabled={consultationMutation.isPending}
              >
                {consultationMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p>&copy; 2024 MK Trio Custom Home Builders. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
