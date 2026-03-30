# Sachin Dashboard — PRD

## Original Problem Statement
Build a modern, responsive portfolio dashboard for Sachin Rao K (Senior ETL & TDM Specialist, 14+ years). Sections: Home, About, Professional Experience, Skills, Projects, AI Learning, Personal Gallery, Sports & Fitness, Contact. Features: Dark/light mode, smooth scrolling, file upload, SendGrid email, resume download, WhatsApp integration.

## Architecture
- **Frontend**: React.js + Tailwind CSS + Shadcn UI + Framer Motion + Phosphor Icons
- **Backend**: FastAPI + MongoDB + SendGrid + Emergent Object Storage
- **Database**: MongoDB (collections: gallery_items, contact_messages)

## User Personas
- Recruiters viewing Sachin's portfolio
- Sachin managing gallery/content

## What's Been Implemented (March 2026)
- Hero section with role headline, value tagline, 2 CTAs, impact metrics
- About section with concise bio and quick facts
- Experience section with 3 companies, measurable impact metrics, awards
- Skills section with 6 categorized cards and animated progress bars
- Projects section with 5 project cards, live demo links
- AI Learning section with 8 topics, search filter, WhatsApp CTA
- Personal gallery with image/video upload via object storage
- Sports section with chess and yoga accordion (4 semesters, S-VYASA link)
- Contact section with SendGrid form, WhatsApp, social links
- Dark/light theme toggle with active nav highlighting
- Resume download (updated PDF)

## Prioritized Backlog
- P0: SendGrid sender verification (user action needed)
- P1: Add actual LinkedIn/GitHub profile URLs
- P2: SEO meta tags and favicon
- P2: Mobile responsiveness fine-tuning
- P3: Scroll animations with Lenis smooth scroll
