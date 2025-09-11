# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run lint` - Run ESLint on the codebase
- `npm run preview` - Preview production build locally

## Architecture Overview

This is a React TypeScript application built with Vite, featuring OAuth2 authentication with HeadHunter (hh.ru) integration and a landing page component system.

### Project Structure

```
src/
├── components/          # Reusable UI components and page components
│   ├── ui/             # Shadcn/ui-style base components (Button, Card, Badge, Avatar, Progress, Select, Separator)
│   ├── ProtectedRoute.tsx
│   ├── LoadingSpinner.tsx
│   ├── OAuthCallback.tsx
│   ├── Layout.tsx       # Main application layout with sidebar navigation
│   ├── Landing.tsx      # Landing page with integrated sections
│   ├── ResumeCard.tsx   # Job application card component
│   ├── Search.tsx       # Job search page component
│   ├── Statistics.tsx   # Statistics page component
│   ├── Profile.tsx      # User profile page component
│   ├── HeroSection.tsx
│   ├── HowItWorksSection.tsx
│   ├── HeaderSection.tsx
│   └── FooterSection.tsx
├── contexts/           # React Context providers
│   └── AuthContext.tsx # Global authentication state
├── hooks/              # Custom React hooks
│   ├── useApi.ts       # Data fetching hook
│   └── useTokenExpiration.ts # Token lifecycle management
├── services/           # Business logic layer
│   ├── api.ts          # Axios instance with interceptors
│   ├── auth.service.ts # Authentication operations
│   └── unauth.service.ts # Unauthenticated API operations
├── types/              # TypeScript type definitions
│   └── auth.types.ts   # Auth-related interfaces
└── lib/                # Utility functions
    └── utils.ts        # General utilities (clsx/tailwind-merge)
```

### Key Components

- **Authentication System**: OAuth2-based authentication with automatic token refresh
  - `AuthContext` provides global auth state management with `useAuth()` hook
  - `AuthService` handles OAuth2 flow, JWT token management, and user data extraction
  - `ProtectedRoute` component guards routes with authentication requirements
  - `OAuthCallback` handles OAuth2 redirect processing
  - `useTokenExpiration` hook manages token lifecycle and automatic refresh

- **API Layer**: Centralized HTTP client with automatic authentication
  - `ApiService` class wraps Axios with request/response interceptors
  - Automatic token attachment to requests
  - Queue-based token refresh mechanism to handle concurrent 401s
  - `useApi` hook for declarative data fetching with loading/error states

- **Routing**: React Router v7 with authentication flow
  - Routes: `/search`, `/statistics`, `/profile`, `/faq`, `/subscription` (all protected), `/oauth-callback`, `/` (landing page)
  - `ProtectedRoute` wrapper for authenticated routes (currently allows unauthenticated access)
  - 404 error handling with Russian text
  - No dedicated login page - authentication handled via OAuth2 redirect
  - All protected routes use shared `Layout` component with sidebar navigation

### Architecture Patterns

- **Context + Hooks**: Authentication state managed via React Context with custom hooks
- **Service Layer**: Business logic separated into service classes (`AuthService`, `ApiService`)
- **Component Architecture**: Landing page built with section-based components
- **TypeScript**: Fully typed with comprehensive interfaces in `src/types/`
- **Environment Configuration**: Uses Vite environment variables (VITE_APP_API_URL)

### Authentication Flow

1. **OAuth2 Login**: Redirects to Spring Boot backend `/oauth2/authorization/hh`
2. **Callback Processing**: Backend redirects to frontend with JWT tokens as URL parameters
3. **Token Storage**: JWT access/refresh tokens stored in localStorage
4. **Token Refresh**: Automatic refresh via Axios interceptors when tokens expire
5. **User Data**: User information extracted from JWT payload and cached

### Technology Stack

- **Frontend**: React 19, TypeScript, React Router v7
- **Styling**: Tailwind CSS v4 with component variants
- **Build Tool**: Vite 7 with TypeScript compilation
- **HTTP Client**: Axios with custom interceptors for auth handling
- **Linting**: ESLint with TypeScript, React Hooks, and React Refresh plugins
- **UI Components**: Radix UI primitives with custom styling (button, card, badge, avatar, progress, select)
- **Icons**: Lucide React icon library

### Development Notes

- Application supports Russian language UI text throughout
- OAuth2 integration with HeadHunter (hh.ru) job platform
- JWT tokens contain user data (id, email, firstName, lastName, roles, phone, registrationId)
- Automatic token refresh prevents session expiration during usage
- Landing page uses section-based architecture for marketing content with tariff pricing
- Environment variables required: `VITE_APP_API_URL` for backend API URL
- Component library follows shadcn/ui patterns with class-variance-authority
- Static assets (images) should be placed in `public/` folder and referenced with absolute paths (`/filename.ext`)
- Application includes subscription management with usage tracking and tariff selection
- User profile management with resume tracking and statistics display

### Current Implementation Status
- **ProtectedRoute**: Currently allows unauthenticated access (navigation redirects are commented out)
- **Application Layout**: Multi-page application with sidebar navigation in Layout component, subscription tracking, and job application management
- **Authentication**: Full OAuth2 flow implemented but route protection is disabled
- **UI Components**: Complete Radix UI component library with zero animations
- **Routing**: React Router v7 with multiple protected routes (/search, /statistics, /profile, /faq, /subscription)

## Deployment & Environment

### Docker Support
- Multi-stage Dockerfile with Node.js 20 Alpine for building
- Production stage uses nginx:alpine for serving static files
- Custom nginx configuration included (`nginx.conf`)
- Build argument: `VITE_APP_API_URL` for backend API configuration
- Exposes port 3000

### Development Server Configuration
- Vite dev server runs on port 3000 with polling enabled
- Host configured for container environments
- Strict port enforcement for consistent development experience

### ESLint Configuration
- Uses ESLint v9 with TypeScript ESLint integration
- React Hooks and React Refresh plugins enabled
- Configured for TypeScript files with browser globals
- Global ignores for `dist` directory

### CSS Framework
- Tailwind CSS v4 with custom design system
- CSS custom properties for theme colors and typography
- Radix UI color palette integration
- Dark mode support with class-based strategy
- **Animation Policy**: All animations have been completely removed from components for performance
  - Avoid using `animate-*`, `transition-*`, `fade-*`, or any animation classes
  - Loading spinners are static (no spinning animation)
  - Page transitions and hover effects are disabled