# Replit.md

## Overview

This is a full-stack web application built with React and Express, featuring a modern portfolio/personal website. The project uses a monorepo structure with separate client and server directories, implementing a REST API backend with a React frontend. The application includes user management capabilities and is designed with a responsive, dark-themed UI using shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development/building
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state and React hooks for local state
- **Routing**: Wouter for client-side routing
- **Animations**: Framer Motion for smooth transitions and interactions
- **Theme System**: Custom theme provider supporting dark/light modes with localStorage persistence

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with `/api` prefix for all endpoints
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)
- **Session Management**: Express sessions with PostgreSQL session store support
- **Development**: Hot reload with Vite middleware integration in development mode

### Database & ORM
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL with Neon serverless driver
- **Schema Management**: Centralized schema definitions in shared directory
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Validation**: Zod schemas integrated with Drizzle for type-safe data validation

### Project Structure
- **Monorepo Layout**: Client, server, and shared code in separate directories
- **Shared Types**: Common TypeScript types and database schemas shared between frontend and backend
- **Asset Management**: Centralized asset handling with Vite aliases
- **Build Process**: Separate build processes for client (Vite) and server (esbuild)

### Development Experience
- **Type Safety**: Full TypeScript coverage across client, server, and shared code
- **Hot Reload**: Vite dev server with Express middleware integration
- **Error Handling**: Runtime error overlay for development
- **Code Quality**: Consistent code style with TypeScript strict mode
- **Path Aliases**: Simplified imports using TypeScript path mapping

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **express**: Backend web framework
- **react**: Frontend UI library
- **vite**: Build tool and development server
- **typescript**: Type system and compiler

### Database & ORM
- **drizzle-orm**: Type-safe SQL ORM
- **drizzle-kit**: Database migration and introspection tool
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **connect-pg-simple**: PostgreSQL session store for Express

### UI & Styling
- **@radix-ui/react-***: Accessible UI component primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe CSS class variants
- **clsx**: Conditional CSS class utility
- **framer-motion**: Animation library

### Form & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation
- **drizzle-zod**: Zod integration for Drizzle schemas

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

### Utility Libraries
- **date-fns**: Date manipulation utilities
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider components