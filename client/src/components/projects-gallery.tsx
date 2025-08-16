import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Modern Luxury Home",
    location: "Vaughan, ON",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  {
    id: 2,
    title: "Contemporary Interior",
    location: "Toronto, ON",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  {
    id: 3,
    title: "Designer Kitchen",
    location: "Mississauga, ON",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  {
    id: 4,
    title: "Grand Entrance",
    location: "Richmond Hill, ON",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
];

export function ProjectsGallery() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-inter font-bold text-primary mb-4">
            CUSTOM HOME PROJECTS
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            MK Trio has a large portfolio of designed and build homes all over Greater Toronto Area. 
            Ask our project manager for scheduling a visit to current job site and see ongoing progress 
            of homes being built.
          </p>
        </div>
        
        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {projects.map((project) => (
            <div key={project.id} className="gallery-item relative overflow-hidden rounded-xl shadow-lg group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 text-white">
                  <h4 className="font-semibold">{project.title}</h4>
                  <p className="text-sm">{project.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button className="bg-accent text-white hover:bg-accent/90 px-8 py-3">
            VIEW ALL PROJECTS
          </Button>
        </div>
      </div>
    </section>
  );
}
