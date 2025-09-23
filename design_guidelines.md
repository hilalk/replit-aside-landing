# Aside Marketing Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern SaaS landing pages like Linear and Notion, focusing on clean minimalism with strategic animation to showcase the product's core functionality.

## Core Design Elements

### A. Color Palette
- **Primary Background**: #1A2071 (deep blue)
- **Primary Text**: White (#FFFFFF) 
- **Button Background**: White (#FFFFFF)
- **Button Text**: #1A2071 (matching background for contrast)
- **Accent Elements**: Subtle white/transparent overlays for depth

### B. Typography
- **Font Family**: Avenir (all weights)
- **Body Text**: White color, 14px, 400 weight, 22px line-height, -0.43px letter-spacing
- **Headings**: Avenir medium/bold weights in white
- **Button Text**: Avenir 400 weight in #1A2071

### C. Layout System
- **Spacing Units**: Tailwind units of 4, 8, 16, 24 for consistent rhythm
- **Container**: Centered with max-width constraints
- **Responsive Breakpoints**: Mobile-first approach with tablet and desktop considerations

### D. Component Library

#### Primary Button
- **Shape**: Fully rounded (100px border-radius)
- **Layout**: Inline-flex, column direction, centered content
- **Background**: White with #1A2071 text
- **Animation**: Slides up when Lottie completes

#### Lottie Animation
- **Behavior**: Scroll-controlled scrubbing (3 seconds forward/back)
- **Placement**: Central hero element
- **Integration**: React-lottie-player with scroll event listeners

#### Beta Signup Modal
- **Style**: Clean white modal with rounded corners
- **Fields**: Name and email with Avenir styling
- **Confirmation**: Custom message mentioning info@aside.actor contact

#### Footer
- **Links**: Refunds, Privacy, Terms, Support (white text)
- **Attribution**: "made with ❤️ by Penguins from Pluto" (linked)
- **Layout**: Simple horizontal layout with proper spacing

### E. Page Structure
1. **Hero Section**: Lottie animation with scroll interaction
2. **CTA Section**: Animated beta signup button
3. **Footer**: Navigation links and attribution

### F. Animations
- **Lottie Scrubbing**: Primary interaction tied to scroll position
- **Button Entrance**: Slide-up animation when Lottie completes
- **Modal Transitions**: Smooth fade-in/out for signup form

## Technical Integration
- **Email Service**: SendGrid integration for beta signups to info@aside.actor
- **Responsive Design**: Mobile-first with smooth scaling
- **Performance**: Optimized Lottie rendering and scroll event handling

## Key Design Principles
- **Minimalist Focus**: Single-purpose landing with clear conversion path
- **Animation-Driven**: Lottie interaction as primary engagement element
- **High Contrast**: White text on deep blue for excellent readability
- **Conversion-Optimized**: Clear, prominent CTA with streamlined signup flow