# World Unity Foundation Website

A modern, Apple-inspired React website for World Unity Foundation - an NGO dedicated to building world peace, providing resources to the needy, and supporting volunteering activities.

## Features

- **Apple-Style Aesthetic**: Clean, minimalist design with smooth animations and transitions
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Services Slider**: Interactive carousel showcasing all 7 service categories
- **Comprehensive Pages**:
  - Home: Hero, Motto, Mission, Impact Stats, Services Slider, Success Stories, Testimonials, Partners, Newsletter
  - Services: Detailed grid view of all 7 service categories
  - Volunteer: Application form with benefits section and volunteer stories
  - Donate: Donation form with impact calculator and transparency information
- **Interactive Components**: Forms with validation, animated counters, carousels
- **SEO Optimized**: Semantic HTML and meta tags for better search engine visibility

## Tech Stack

- **React** 18+ with Vite
- **React Router DOM** for navigation
- **Tailwind CSS** for styling
- **Swiper.js** for carousels/sliders
- **React Icons** for icon components

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "WUF"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
WUF/
├── src/
│   ├── components/
│   │   ├── Layout/          # Header, Footer
│   │   ├── Home/            # Home page components
│   │   ├── Services/        # Services components
│   │   ├── Volunteer/       # Volunteer form
│   │   └── Donate/          # Donation form
│   ├── pages/               # Main pages
│   ├── data/                # Static data (services, testimonials, etc.)
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML entry point
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies
```

## Services

The website showcases 7 core service categories:

1. Humanitarian Aid & Relief Services
2. Education & Skill Development
3. Healthcare & Wellness Services
4. Poverty Alleviation & Economic Empowerment
5. Environmental Sustainability
6. Peacebuilding & Global Unity Initiatives
7. Community Development Programs

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Update the data files in `src/data/` to modify:
- Services information
- Testimonials
- Success stories
- Partner organizations

### Forms

Form submissions are currently simulated. To connect to a backend:
1. Update the `handleSubmit` functions in:
   - `src/components/Volunteer/VolunteerForm.jsx`
   - `src/components/Donate/DonationForm.jsx`
   - `src/components/Home/Newsletter.jsx`
   - `src/components/Layout/Footer.jsx`
2. Replace the setTimeout simulation with actual API calls

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2025 World Unity Foundation. All rights reserved.

## Contact

For questions or support:
- Email: info@worldunityfoundation.org
- Phone: +1 (416) 555-0123
- Address: 123 Unity Street, Toronto, ON M5V 3A8, Canada
