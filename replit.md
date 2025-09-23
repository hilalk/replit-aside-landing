# Aside Marketing Website

## Overview

Aside is a marketing website for an AI-powered acting preparation app currently in beta. The site features a minimalist design with a scroll-controlled Lottie animation hero section and a beta signup flow. The application is built as a full-stack web application with a React frontend and Express backend, designed to capture beta signups and provide essential information about the Aside acting app.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Animation**: Lottie animations with scroll-controlled scrubbing for the hero section
- **Routing**: Wouter for client-side routing (Home, Terms, Privacy pages)
- **State Management**: React Hook Form for form validation and TanStack Query for server state
- **Design System**: Custom design tokens following the Avenir font family with a deep blue (#1A2071) primary color scheme

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Email Service**: Gmail SMTP via Nodemailer for beta signup notifications
- **Data Storage**: In-memory storage with interfaces prepared for database integration
- **API Design**: RESTful endpoints with Zod schema validation

### Component Structure
The frontend follows a modular component architecture:
- **Hero Components**: LottieHero with scroll-based animation control
- **Interactive Elements**: BetaSignupButton with motion animations and BetaSignupModal with form validation
- **Layout Components**: Footer with navigation links and responsive design
- **UI Library**: Comprehensive shadcn/ui components for consistent styling

### Design Philosophy
The application implements a reference-based design approach inspired by modern SaaS landing pages like Linear and Notion. Key design principles include:
- Clean minimalism with strategic animation placement
- Scroll-controlled interactions to showcase product functionality
- Mobile-first responsive design with device-specific Lottie animations
- Consistent spacing using Tailwind's 4, 8, 16, 24 unit system

## External Dependencies

### Development and Build Tools
- **Vite**: Modern build tool with React plugin and development server
- **TypeScript**: Type safety across frontend and backend
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer

### UI and Animation Libraries
- **Radix UI**: Accessible component primitives for shadcn/ui
- **Framer Motion**: Animation library for interactive elements
- **Lottie React**: Animation rendering for hero section
- **Class Variance Authority**: Component variant management

### Backend Services
- **Gmail SMTP**: Email delivery service for beta signup notifications
- **Nodemailer**: Email sending library with Gmail integration

### Form and Data Management
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation for API schemas
- **TanStack Query**: Server state management and caching

### Database Infrastructure
- **Drizzle ORM**: Prepared for PostgreSQL database integration
- **Neon Database**: Cloud PostgreSQL provider (configured but not actively used)

### Development Environment
- **Replit**: Cloud development environment with runtime error overlay
- **ESBuild**: Fast JavaScript bundling for production builds