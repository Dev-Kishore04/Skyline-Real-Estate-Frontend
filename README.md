# Skyline - Premium Corporate Real Estate Website

## 📋 Overview

**Skyline** is a premium corporate real estate website developed using **React.js** and **Tailwind CSS**, designed to showcase a professional real estate organization's residential, commercial, and luxury developments through a modern, responsive, and visually engaging interface.

This digital platform serves as a comprehensive solution for presenting the company's real estate portfolio, ongoing and completed projects, industry expertise, customer success stories, and core services. Built with reusable React components and optimized performance, Skyline provides a seamless browsing experience across all devices while strengthening brand credibility, attracting potential clients and investors, and effectively communicating the company's vision, values, and achievements in the real estate industry.

## ✨ Key Features

- **Professional Portfolio Showcase** - Display residential, commercial, and luxury property developments with high-quality imagery
- **Project Showcase** - Detailed project pages with descriptions, images, specifications, and project timelines
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Modern UI/UX** - Clean, professional interface built with Tailwind CSS for consistent styling
- **Interactive Components** - Engaging cards, galleries, and interactive elements for better user engagement
- **Property Inquiry System** - Contact forms for potential clients to inquire about properties
- **About & Contact Pages** - Comprehensive information about the company and easy contact options
- **Service Highlights** - Detailed breakdown of core services offered
- **Success Stories** - Customer testimonials and completed project showcases
- **Fast Performance** - Optimized build and loading times with Vite

## 🛠 Tech Stack

### Frontend
- **React.js 19.2.0** - Modern JavaScript library for building user interfaces
- **React Router DOM 7.13.1** - Client-side routing for multi-page navigation
- **Tailwind CSS 4.2.1** - Utility-first CSS framework for responsive design
- **React Icons 5.5.0** - Beautiful icon library for enhanced UI

### Backend & Database
- **Supabase 2.45.0** - PostgreSQL-based backend-as-a-service for data management

### Build & Development Tools
- **Vite 7.3.1** - Next-generation frontend build tool for blazing fast development
- **ESLint 9.39.1** - Code quality and consistency linting

## 📁 Project Structure

```
skyline/
├── public/
│   └── images/
│       ├── icons/              # Icon assets
│       ├── mapIcons/           # Map-related icons
│       └── orange-i's/         # Brand-specific icons
├── src/
│   ├── components/
│   │   ├── Card.jsx            # Reusable card component
│   │   ├── Enquiry.jsx         # Inquiry/contact form
│   │   ├── Footer.jsx          # Footer component
│   │   ├── Gallery.jsx         # Image gallery component
│   │   ├── NavBar.jsx          # Navigation bar
│   │   ├── Properties.jsx      # Properties listing
│   │   └── Properties_2.jsx    # Alternative properties view
│   ├── pages/
│   │   ├── Home.jsx            # Home landing page
│   │   ├── About.jsx           # About company page
│   │   ├── Contact.jsx         # Contact page
│   │   ├── Projects.jsx        # Projects listing page
│   │   └── ProjectDetail.jsx   # Individual project details
│   ├── data/
│   │   └── projects.js         # Projects data configuration
│   ├── lib/
│   │   └── supabaseClient.js   # Supabase configuration
│   ├── assets/                 # Static assets
│   ├── App.jsx                 # Root app component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles
├── eslint.config.js            # ESLint configuration
├── vite.config.js              # Vite configuration
├── package.json                # Project dependencies
├── index.html                  # HTML template
└── README.md                   # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd skyline
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env.local` file in the root directory with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## 📦 Available Scripts

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module reloading for real-time development.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Locally preview the production build before deployment.

### Lint Code
```bash
npm run lint
```
Runs ESLint to check code quality and consistency across the project.

## 🎨 Component Overview

### Core Components
- **NavBar** - Main navigation with responsive menu
- **Card** - Reusable component for displaying property/project cards
- **Gallery** - Image gallery for property showcases
- **Properties** - Display listings of available properties
- **Enquiry** - Contact form for client inquiries
- **Footer** - Footer with links and information

### Pages
- **Home** - Landing page with hero section and featured projects
- **About** - Company information and expertise
- **Contact** - Contact information and messaging form
- **Projects** - Complete portfolio of projects
- **ProjectDetail** - Detailed view of individual projects

## 💾 Data Management

Project data is managed through:
- **Local Data** - `src/data/projects.js` for static project information
- **Supabase** - Cloud database for dynamic content and user inquiries

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Deploy to other platforms
The production build (`npm run build`) generates a `dist/` folder that can be deployed to any static hosting platform.

## 📋 Features in Detail

### Portfolio Management
- Showcase multiple property categories (Residential, Commercial, Luxury)
- High-resolution image galleries for each project
- Detailed project specifications and features

### Client Engagement
- Inquiry forms for interested clients
- Contact page with multiple communication options
- Customer testimonial sections

### Professional Branding
- Consistent design language across all pages
- Professional color scheme and typography
- Responsive layout that maintains brand integrity

### Performance Optimization
- Fast initial page load with Vite
- Optimized images and assets
- Lazy loading support for better performance
- Minified and optimized production builds

## 🔒 Security & Best Practices

- ESLint configured for code quality
- Secure Supabase integration with authentication
- Environment variables for sensitive data
- Responsive design prevents security vulnerabilities
- Regular dependency updates recommended

## 🚦 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Future Enhancements

- TypeScript integration for enhanced type safety
- Advanced filtering and search functionality
- Virtual tours for properties
- User account system for saved properties
- Email notifications for new projects
- SEO optimization
- Analytics integration

## 📞 Support & Contact

For inquiries about this website or services, please use the contact form on the website or reach out through the provided contact information.

## 📄 License

This project is proprietary and confidential. All rights reserved to the organization.

---

**Built with ❤️ using React.js, Tailwind CSS, and modern web technologies.**
