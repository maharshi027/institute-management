# Dinesh Chemistry Classes - Coaching Website

A modern, responsive website for Dinesh Chemistry Classes featuring student admission, gallery, results, testimonials, and contact sections.

## Features

- **Responsive Design** - Mobile-first, works seamlessly on all devices
- **Modern UI** - Built with React, Tailwind CSS, and Shadcn/UI components
- **Animation** - Smooth animations powered by Framer Motion
- **News Widget** - Live updates widget with pausable auto-scrolling
- **Email-Integrated Contact Form** - Nodemailer integration for admission inquiries
- **Email Notifications** - Automatic emails sent to admin and students
- **Gallery** - Image gallery with hover effects
- **Testimonials** - Student success stories and testimonials
- **Performance** - Optimized with Vite for fast loading

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Backend**: Node.js + Express
- **Styling**: Tailwind CSS + Shadcn/UI
- **Animations**: Framer Motion
- **Email Service**: Nodemailer
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Form Handling**: React Hook Form + Zod
- **Routing**: React Router v6

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)
- npm or yarn

### Installation

#### Frontend Setup

```bash
# Install frontend dependencies
npm install

# Set up environment variables
# Copy .env.example to .env and fill in your email credentials
```

#### Backend Setup

```bash
# Install backend dependencies
cd server
npm install

# Return to root directory
cd ..
```

### Running the Application

#### Development Mode (Both Client and Server)

```bash
# Start both client and server together
npm run dev:all
```

#### Separate Terminals

Terminal 1 - Start Backend Server:

```bash
npm run server:dev
```

Terminal 2 - Start Frontend:

```bash
npm run dev
```

#### Production Build

```bash
npm run build

# Preview production build
npm run preview
```

### Email Configuration

The contact form uses Nodemailer to send admission inquiries. To set it up:

1. **Create `.env` file** in the root directory
2. **Add email credentials**:

   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_FROM=admissions@dineshchemistry.in
   EMAIL_TO=admissions@dineshchemistry.in
   VITE_API_URL=http://localhost:3000
   ```

3. **For Gmail users**:
   - Enable 2-Factor Authentication
   - Generate [App Password](https://myaccount.google.com/apppasswords)
   - Use the generated password in `EMAIL_PASSWORD`

For detailed setup instructions, see [EMAIL_SETUP.md](./EMAIL_SETUP.md)

## Project Structure

```
src/
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ResultsGrid.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── NewsWidget.tsx
│   │   ├── ContactSection.tsx
│   │   ├── AnnouncementBanner.tsx
│   │   └── Footer.tsx
│   └── ui/
│       └── [shadcn components]
├── pages/
├── lib/
└── hooks/
```

## Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode

## Customization

### Colors and Theme

Update the CSS variables in `src/index.css` to change the color scheme.

### Images

Place images in `public/assets/` and reference them as `/assets/image-name.jpg`

### Content

Edit component files in `src/components/landing/` to update content and styling.

## Performance Optimization

- Images are optimized and reference-friendly
- Components use React lazy loading where applicable
- Tailwind CSS is purged of unused styles in production
- Vite provides fast Hot Module Replacement (HMR) in development

## Deployment

Build and deploy to any static hosting:

```bash
npm run build
```

The `dist` folder contains the production-ready files.

## License

All rights reserved © Dinesh Chemistry Classes 2026
