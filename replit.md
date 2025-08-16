# Overview

MK Trio is a custom home building company website featuring a modern React-based frontend with a Node.js/Express backend. The application serves as a marketing platform for construction services including painting, flooring, landscaping, and custom home builds. It includes a consultation request system where potential clients can submit their project details and contact information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple single-page application structure
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and API calls
- **Form Handling**: React Hook Form with Zod validation for type-safe form submissions

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints following conventional HTTP methods
- **Development**: Hot module replacement via Vite integration in development mode
- **Error Handling**: Centralized error middleware with structured error responses

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid development
- **Database Connection**: Neon Database serverless PostgreSQL for production
- **Type Safety**: Zod schemas for runtime validation matching database schema

## Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Connect-pg-simple configured for PostgreSQL session storage (ready for future auth implementation)

## External Dependencies
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **UI Framework**: Radix UI components for accessibility
- **Styling**: Tailwind CSS with PostCSS processing
- **Development Tools**: Replit-specific plugins for development environment integration
- **Image Assets**: Unsplash for placeholder images in the gallery and service sections
- **Icons**: Lucide React for consistent iconography throughout the application

## Key Features
- **Consultation Forms**: Contact forms for service inquiries with validation
- **Project Gallery**: Image showcase of completed construction projects
- **Service Pages**: Detailed information about construction services offered
- **Process Workflow**: Step-by-step tabs showing the construction process
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Toast Notifications**: User feedback for form submissions and errors

## Development Workflow
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **Type Checking**: TypeScript strict mode with path mapping for clean imports
- **Database Operations**: Drizzle migrations with push commands for schema updates
- **Environment**: Separate development and production configurations with environment variables