My Portfolio
A modern, high-performance personal portfolio website built with React, Vite, and Tailwind CSS. It features a clean, dark-themed UI with smooth scroll animations and live integration with your GitHub projects.

Live Demo: nikhiljogesh.vercel.app

Features
Dynamic Project Showcase – Fetches your latest public repositories directly from the GitHub API.

Contact Form – Integrated with EmailJS to send messages directly to your inbox.

Smooth Animations – Scroll-triggered animations powered by Framer Motion.

Responsive Design – Fully optimized for mobile, tablet, and desktop viewports.

Dark Theme – Professional color scheme with a glassmorphism header.

Tech Stack
React 18 – UI library

Vite – Build tool and development server

Tailwind CSS – Utility-first styling

Framer Motion – Animation library

Lucide React – Icon set

EmailJS – Client-side email sending

Getting Started
Prerequisites
Node.js (v16 or later)

npm or yarn

Installation
Clone the repository:

bash
git clone https://github.com/NikhilJogesh/MyPortfolio.git
cd MyPortfolio
Install dependencies:

bash
npm install
Configure EmailJS (optional – required for the contact form to work):

Create an account at EmailJS

Set up a service and email template

Open src/config.js and add your credentials:

js
export const EMAILJS_SERVICE_ID = 'your_service_id';
export const EMAILJS_TEMPLATE_ID = 'your_template_id';
export const EMAILJS_PUBLIC_KEY = 'your_public_key';
Start the development server:

bash
npm run dev
Open http://localhost:5173 in your browser.

Building for Production
bash
npm run build
The build output will be in the dist folder, ready for deployment to any static hosting service (Vercel, Netlify, etc.).

Project Structure
text
MyPortfolio/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── config.js          # GitHub username & EmailJS keys
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
Customization
Change the hero content – Edit src/components/Hero.jsx

Update your GitHub username – Change GITHUB_USERNAME in src/config.js

Modify the color scheme – Update Tailwind classes or extend the theme in tailwind.config.js

Add or remove sections – Edit src/App.jsx

License
This project is open source and available under the MIT License.
