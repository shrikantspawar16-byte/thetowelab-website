# The Towe Lab Website

A modern, responsive academic research website for The Towe Lab at University Hospitals Cleveland Medical Center and Case Western Reserve University School of Medicine.

## Overview

This website showcases the research, publications, team members, and achievements of The Towe Lab, which focuses on translating surgical innovation into scalable, evidence-backed practice through clinical trials, registry analysis, and translational projects.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Accessible**: Built with accessibility in mind (ARIA labels, keyboard navigation)
- **Fast Performance**: Optimized CSS and JavaScript with debounced scroll events
- **Easy to Customize**: Well-organized code structure for easy modifications

## Project Structure

```
towe-lab-website/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # JavaScript functionality
├── images/             # Image assets
├── assets/             # Other assets (PDFs, documents, etc.)
└── README.md           # This file
```

## Sections

1. **Home**: Hero section with lab mission
2. **About**: Information about the lab and leadership
3. **Research**: Key research areas and focus
4. **Publications**: Academic publications (expandable)
5. **Team**: Team members and principal investigator
6. **Alumni**: Former lab members and their achievements
7. **Funding**: Funding sources and partnerships
8. **Contact**: Contact information and inquiry form

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No dependencies, pure JS
- **Google Fonts**: Inter font family
- **Responsive**: Mobile-first approach

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for testing)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

### Using a Local Server

For better development experience, use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Customization Guide

### Updating Content

#### Add Team Members

Edit `index.html` in the Team section:

```html
<div class="team__card">
    <div class="team__image">
        <img src="images/team-member.jpg" alt="Name">
    </div>
    <div class="team__info">
        <h3>Member Name</h3>
        <p class="team__role">Position</p>
        <p class="team__title">Title/Credentials</p>
    </div>
</div>
```

#### Add Publications

Uncomment and modify the publications array in `js/main.js`:

```javascript
const publications = [
    {
        title: "Your Publication Title",
        authors: "Author 1, Author 2, Author 3",
        journal: "Journal Name, 2025",
        link: "https://doi.org/..."
    }
];
```

#### Update Colors

Modify CSS variables in `css/styles.css`:

```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --primary-dark: #1d4ed8;     /* Darker shade */
    --accent-color: #0ea5e9;     /* Accent color */
}
```

### Adding Images

1. Add images to the `images/` folder
2. Update the `src` attributes in `index.html`
3. Recommended dimensions:
   - Team photos: 400x400px (square)
   - Hero images: 1920x1080px
   - Icons: 512x512px

## Deployment

This website is configured to use **clean URLs without `.html` extensions**, providing a professional appearance with URLs like `/about` and `/research` instead of `/about.html`.

### How Clean URLs Work

The site includes configuration files for different hosting platforms:
- `.htaccess` - For Apache servers (traditional web hosting)
- `netlify.toml` - For Netlify deployment
- `vercel.json` - For Vercel deployment

These configurations:
1. Serve files without `.html` extensions (e.g., `/about` instead of `/about.html`)
2. Automatically redirect old `.html` URLs to clean URLs
3. Add security headers and caching optimizations

### Deploy to Netlify (Recommended)

Netlify automatically supports clean URLs with the included `netlify.toml` configuration.

```bash
# Option 1: Drag and Drop
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop the `towe-lab-website` folder
3. Your site will be live with clean URLs instantly

# Option 2: Netlify CLI
npm install -g netlify-cli
cd towe-lab-website
netlify deploy --prod
```

### Deploy to Vercel

Vercel automatically supports clean URLs with the included `vercel.json` configuration.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd towe-lab-website
vercel --prod
```

### Deploy to GitHub Pages

GitHub Pages requires a different approach for clean URLs:

1. Create a GitHub repository
2. Push your code
3. Go to Settings > Pages
4. Select main branch as source
5. Note: GitHub Pages has limitations with clean URLs for static sites

### Deploy to Traditional Hosting (Apache)

If using traditional web hosting with Apache:

1. Upload all files including `.htaccess`
2. Ensure mod_rewrite is enabled on the server
3. The `.htaccess` file will handle clean URLs automatically

### Deploy to Surge

Surge has limited support for clean URLs. For best results, use Netlify or Vercel instead.

```bash
# Install surge globally
npm install -g surge

# Deploy
cd towe-lab-website
surge
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Add a blog section for research updates
- [ ] Integrate with a CMS for easy content management
- [ ] Add search functionality for publications
- [ ] Implement a news/events section
- [ ] Add filtering for publications by year/topic
- [ ] Integrate with Google Scholar API
- [ ] Add social media links and sharing
- [ ] Implement dark mode toggle

## Contact Form Integration

The contact form is currently set up with a basic handler. To make it functional, you can integrate with:

- **FormSpree**: Simple form backend
- **Netlify Forms**: If hosting on Netlify
- **EmailJS**: Client-side email service
- **Custom backend**: Your own API endpoint

Example integration with FormSpree:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- Your form fields -->
</form>
```

## Contributing

If you're a team member and want to update content:

1. Edit the HTML content directly in `index.html`
2. Add images to the `images/` folder
3. Update styles in `css/styles.css` if needed
4. Test locally before deploying

## License

Copyright © 2025 The Towe Lab. All rights reserved.

## Support

For questions or issues, contact: towe.lab@example.org

---

Built with care for academic research excellence.
