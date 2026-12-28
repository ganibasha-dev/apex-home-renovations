# 🏠 Apex Home Renovations

A modern, responsive, full-stack web application built for **Apex Home Renovations**—a local home remodeling and construction business. Designed with a futuristic 3D glassmorphism aesthetic, interactive project galleries, and seamless lead capture to help local service businesses showcase their craftsmanship and convert visitors into clients.

---

## ✨ Key Features

- **Futuristic 3D & Glassmorphism UI:** Sleek dark-mode interface featuring frosted glass cards, neon accents, interactive 3D perspective tilt hover effects, and smooth scroll animations.
- **Interactive Project Showcase Gallery:** Filterable portfolio (**All**, **Kitchens**, **Bathrooms**, **Exteriors**) with clickable project cards that open detailed before-and-after modal views.
- **Core Services Grid:** Clean breakdown of renovation specialties with custom iconography and clear service descriptions.
- **Meet Our Team Section:** Specialist profiles highlighting experience, roles, and craftsmanship philosophy to build customer trust.
- **Client Testimonials:** Verified customer reviews showcasing real project outcomes across different renovation categories.
- **Quote Request & Lead Capture:** Interactive contact and free quote form backed by **Supabase** database integration, paired with complete business hours and contact details.
- **Fully Responsive Layout:** Optimized for desktop, tablet, and mobile viewports with collapsible navigation.

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling & Animations:** Tailwind CSS, Custom 3D CSS Perspective Effects, Lucide Icons
- **Backend & Database:** Supabase (PostgreSQL database for quote submissions)
- **Deployment:** Vercel / GitHub

---

## 🚀 Getting Started (Run Locally)

Follow these steps to run the project on your local machine:

1. **Clone the repository**
   ```bash
   git clone https://github.com
   cd apex-home-renovations
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`) to view the site.

---

## 📁 Project Structure

```text
apex-home-renovations/
├── src/               # React components, pages, and styling
├── supabase/          # Database schema and configuration
├── index.html         # Main HTML entry point
├── package.json       # Project dependencies and scripts
├── tailwind.config.js # Tailwind CSS theme and styling configuration
└── vite.config.ts     # Vite build tool configuration
```

---

## 📸 Presentation & Live Demo Highlights

During a live walkthrough, explore:
1. **Hero & Sticky Navigation:** Smooth scrolling across sections and responsive mobile menu behavior.
2. **Interactive Gallery Filters:** Toggle between renovation categories and click any card to inspect project details.
3. **Free Quote Form:** Submit a sample inquiry to test real-time form validation and submission feedback.
