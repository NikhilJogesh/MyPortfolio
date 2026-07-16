# MyPortfolio

Source code for my personal portfolio site, built with React and Vite.

Live: https://nikhiljogesh.vercel.app/

## Stack

- React 18
- Vite 5
- Tailwind CSS
- Framer Motion (animations)
- EmailJS (contact form)
- Lucide React (icons)

## Project structure

src/
  components/
    Layout.jsx
    Hero.jsx
    Projects.jsx
    Contact.jsx
  config.js      # personal info, project list, links — edit this to customize
  App.jsx
  main.jsx
  index.css
index.html

## Running locally

git clone https://github.com/NikhilJogesh/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev

The dev server runs on the default Vite port (usually http://localhost:5173).

## Build

npm run build

Output goes to dist/. Preview it locally with:

npm run preview

## Configuration

Most of the content (name, bio, project cards, social links, EmailJS keys) lives in src/config.js. Update the values there instead of digging through the components.

## Deployment

Deployed on Vercel — pushes to main build and deploy automatically.

## License

No license specified.
