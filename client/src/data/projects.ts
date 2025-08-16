// Project images configuration
// To add your own project images:
// 1. Upload images to client/src/assets/project-images/
// 2. Import them here and add to the projects array

// MK Trio project images
import customHome1 from '@/assets/project-images/custom-homes/WhatsApp Image 2025-06-19 at 8.24.02 AM (1).jpeg';

export interface Project {
  id: number;
  title: string;
  location: string;
  category: 'custom-home' | 'renovation' | 'interior' | 'exterior';
  image: string;
  description?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MK Trio Custom Home",
    location: "Toronto, ON",
    category: "custom-home",
    image: customHome1,
  },
  {
    id: 2,
    title: "Contemporary Interior",
    location: "Toronto, ON",
    category: "interior",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  {
    id: 3,
    title: "Designer Kitchen",
    location: "Mississauga, ON",
    category: "renovation",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  {
    id: 4,
    title: "Grand Entrance",
    location: "Richmond Hill, ON",
    category: "exterior",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
  },
  // Add your own projects here:
  // {
  //   id: 5,
  //   title: "Your Project Name",
  //   location: "City, ON",
  //   category: "custom-home",
  //   image: customHome1, // Use imported image
  //   description: "Optional project description"
  // },
];

export const getProjectsByCategory = (category: Project['category']) => {
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = (limit: number = 4) => {
  return projects.slice(0, limit);
};