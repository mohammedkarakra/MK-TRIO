import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/data/projects";

const projects = getFeaturedProjects();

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
