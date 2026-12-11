# Mohammed Sahal K — Portfolio Website

Modern, responsive personal portfolio website for **Mohammed Sahal K**, a BCA student specializing in **Robotic Automation and Deep Learning AI** at **Srinivas University, Mangalore**, showcasing Full-Stack / MERN Stack Web Development, AI/ML, and Automation capabilities.

## Features

- **Responsive Sections**: Home/Hero (animated typing effect, profile placeholder, social links, Resume Download & View Projects CTAs), About Me, Skills (7 organized categories), Education, Experience & Internships, Projects (with category filters, quick-view modal, and dedicated `/projects/:slug` detail views), Certifications, Achievements, Services (8 core offerings), Resume Preview & PDF Download, Contact Form, and Footer.
- **Dark / Light Theme Toggle**: Default dark navy/black theme with electric blue accents, persisted in `localStorage`.
- **Backend API (Node.js + Express + MongoDB)**:
  - `POST /api/contact`: Validates and saves contact form submissions to MongoDB (`ContactMessage`) or gracefully falls back to `data/messages.json` if `MONGODB_URI` is not configured.
  - `POST /api/analytics/visit` & `GET /api/analytics/summary`: Privacy-friendly first-party visitor analytics (`VisitorStat` in MongoDB or `data/analytics.json` fallback).
  - `GET /api/resume/download`: Downloads `public/assets/resume/Mohammed_Sahal_K_Resume.pdf` and tracks download count.
- **SEO & UX Polish**: Open Graph & Twitter meta tags, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, scroll progress bar, IntersectionObserver scroll reveal animations, custom `404.html` page, and preloader.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: Copy `.env.example` to `.env` and add your `MONGODB_URI` (if omitted, the server automatically uses local JSON storage in `./data`).
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:5000` in your browser.

## Customizing Placeholders

- Replace placeholder social links, email address, internship entries, certifications, achievements, and project GitHub/live demo links in `public/index.html` and `public/js/data.js`.
- Replace `public/assets/images/profile-avatar.svg` with your personal photo and `public/assets/resume/Mohammed_Sahal_K_Resume.pdf` with your finalized resume PDF.
