# Overview

This is an AI image generation web application built with a modern full-stack architecture. The application allows users to generate images using OpenAI's DALL-E 3 model through a clean, responsive React frontend. Users can input prompts, select artistic styles and image sizes, and view their generated images in a gallery format. The app features a polished UI with shadcn/ui components and includes functionality for downloading generated images.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for image generation and retrieval
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **In-Memory Storage**: Fallback MemStorage class for development/testing without database
- **Static File Storage**: Generated images stored in `/public/images/` directory and served via Express static middleware
- **Data Validation**: Zod schemas shared between frontend and backend for consistent validation

## Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Infrastructure present (connect-pg-simple) but not actively used
- **Security**: Basic CORS and request validation only

## Development and Build Process
- **Build Tool**: Vite for frontend, esbuild for backend bundling
- **Development**: Hot module replacement with Vite dev server
- **TypeScript**: Strict type checking across the entire codebase
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

# External Dependencies

## AI Services
- **Google Gemini AI**: gemini-2.0-flash-preview-image-generation model for high-quality image generation with multimodal capabilities
- **@google/genai**: Official Google Generative AI SDK for JavaScript/TypeScript integration

## Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Database Driver**: @neondatabase/serverless for optimized serverless connections

## UI and Styling
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom color scheme
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: For component variant management

## Development Tools
- **Replit Integration**: Vite plugins for Replit-specific development features
- **PostCSS**: For Tailwind CSS processing and autoprefixing
- **ESBuild**: Fast JavaScript bundler for production builds

## Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## Additional Libraries
- **Date-fns**: Date manipulation and formatting utilities
- **TanStack Query**: Powerful data synchronization for React applications
- **Wouter**: Minimalist routing library for React
- **CMDK**: Command palette component for enhanced UX