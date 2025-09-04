# Portfolio Website

## Overview

A personal portfolio website for Archit Awasthi, a Computer Science undergraduate showcasing skills, projects, and contact information. Built as a modern, single-page application with a clean white and yellow accent theme. The site features sections for hero/intro, about me, skills showcase, project portfolio, and contact form functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based architecture
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **Build Tool**: Vite for fast development and optimized production builds
- **State Management**: React Query (@tanstack/react-query) for server state management and API calls
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth animations and transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API with structured error handling and logging middleware
- **Email Service**: Nodemailer for contact form email delivery
- **Session Management**: Connect-pg-simple for PostgreSQL-based session storage

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database Provider**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Data Validation**: Zod schemas for runtime type validation and form validation

### Authentication and Authorization
- **Session Storage**: PostgreSQL-based session management
- **Form Validation**: React Hook Form with Zod resolvers for client-side validation
- **API Validation**: Server-side validation using Zod schemas before database operations

### External Dependencies
- **UI Components**: Comprehensive Radix UI primitives integrated through shadcn/ui
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts integration (Inter, Fira Code, Geist Mono, Architects Daughter, DM Sans)
- **Email Delivery**: Gmail SMTP through Nodemailer for contact form submissions
- **Development Tools**: Replit-specific plugins for development environment integration
- **Styling Utilities**: Class Variance Authority (CVA) for component variant management, clsx and tailwind-merge for conditional styling