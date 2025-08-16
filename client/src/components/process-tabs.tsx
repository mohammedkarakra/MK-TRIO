import { useState } from "react";
import { Button } from "@/components/ui/button";

const processSteps = [
  {
    id: "consultation",
    title: "Consultation",
    heading: "Initial Consultation with Client",
    description: "The purpose of initial consultation is to outline all of your objectives and visions for design and build project. At this point our representative will sit down with you to discuss your ideal house to build, expectations, time lines and our availability.",
    content: "Our project manager needs to understand if we are a good match for your home construction and will be able to reach your expectations. We want to bring maximum to the table, but sometimes timing or budget does not work out with home owners that are considering to work with MK Trio.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Client consultation meeting",
  },
  {
    id: "design",
    title: "Design Proposal",
    heading: "Starting with Proposal for Design Services",
    description: "Working with Toronto's top custom home builders you will receive proposed design for your house. Our team will start with leading questions and vision that you may have for new layout.",
    content: "Depending on your thoughts and budget we will come up with new proposed design with revisions until you are satisfied with finishing details for the home. Clients can select one of our packages for design options that start from basic drawing to full package ready with 3d renderings.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Architectural design process",
  },
  {
    id: "drawings",
    title: "Drawings",
    heading: "Architectural and Mechanical Drawings towards Permit",
    description: "If proposal for drawings is accepted by client, we start the process right away. Once again, depending on selected package, with architectural drawings it may or may not include engineering verification, land survey, mechanical drawings.",
    content: "Once the concept is approved, our architect and structural engineer will create a set of drawings for city's approval. MK Trio should have trusted architect and work hand to hand with mechanical engineer for air system flow in your new build house in Toronto.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Architectural drawings and blueprints",
  },
  {
    id: "budgeting",
    title: "Budgeting",
    heading: "Selecting Finishes and Adjusting Budget",
    description: "Before signing an agreement with MK Trio we make sure our clients understand how much their project is going to cost. New home construction is broken down into 30-40 different stages and given an approximate estimate for each of one.",
    content: "To give you more ideas and understand what can be done for the custom home build, our team will need to know your minimum and maximum budget. There are few different ways to approach expenses and MK Trio will suggest approximate costs for all details.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Budget planning and calculations",
  },
  {
    id: "contract",
    title: "Contract",
    heading: "Agreement for Building with MK Trio",
    description: "Separate contract is created for each new home construction or home addition with renovation. Our fee is based on size of the project and complexity. As a company we want to charge a fee of approximately 10% of entire home construction cost but it varies with size.",
    content: "There are two types of contracts that MK Trio can offer. Only smaller home renovations and additions can be proposed as fixed cost contract. Based on issued permit and all selected materials we can calculate expenses and agree on fixed cost.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Contract signing and agreement",
  },
  {
    id: "construction",
    title: "Construction",
    heading: "Management of Home Construction",
    description: "It all starts with creating a schedule and selecting trades to do all the work. In the beginning there will be a lot of expenses for pre-order due to complex timing from manufacturers and suppliers.",
    content: "MK Trio prioritizes providing information of all steps to customers before construction is started. Construction manager will provide the plan for home construction with details about steps and details.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Home construction in progress",
  },
  {
    id: "completion",
    title: "Completion",
    heading: "Inspections and Final Walk Through",
    description: "You are finally there and have your new custom home completed by MK Trio – custom home builders. For the duration of the job, dust may have been trapped in new ducts and areas that are hard to reach.",
    content: "The last walk through the house should be made with construction manager is for final inspection. You have waited a long time to move in and enjoy your new custom home. MK Trio provides move in dates for client when everything is complete.",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    alt: "Completed home final inspection",
  },
];

export function ProcessTabs() {
  const [activeTab, setActiveTab] = useState("consultation");

  const activeStep = processSteps.find(step => step.id === activeTab);

  return (
    <section id="process" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-inter font-bold text-primary mb-4">
            Custom Home Building Process
          </h2>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12 border-b overflow-x-auto">
          {processSteps.map((step) => (
            <Button
              key={step.id}
              variant="ghost"
              className={`px-6 py-3 rounded-none border-b-2 transition-colors whitespace-nowrap ${
                activeTab === step.id
                  ? "border-accent text-accent"
                  : "border-transparent text-secondary hover:text-accent hover:border-accent"
              }`}
              onClick={() => setActiveTab(step.id)}
            >
              {step.title}
            </Button>
          ))}
        </div>
        
        {/* Tab Content */}
        {activeStep && (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={activeStep.image}
                alt={activeStep.alt}
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-3xl font-inter font-bold text-primary mb-6">
                {activeStep.heading}
              </h3>
              <p className="text-gray-600 mb-6">
                {activeStep.description}
              </p>
              <p className="text-gray-600">
                {activeStep.content}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
