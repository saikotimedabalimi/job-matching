# JobMatch AI

Premium responsive landing page created for the **Acdyon Technologies Frontend Challenge — “Build It Like You Mean It”**.

## Product overview

JobMatch AI is an AI-powered job discovery concept. It explores how a resume could be interpreted as a candidate profile, then used to surface relevant, explainable job recommendations. The product visual and resume analysis are clearly marked demonstrations. The live job panel reads current listings from Remote OK’s public feed and sends Apply clicks to the URL supplied by that source.

## Highlights

- Responsive dark product landing page, designed for 390px through desktop widths
- Interactive resume-upload demonstration with an honest simulated analysis flow
- Live public job feed with client-side role/skill relevance ranking and source-linked Apply actions
- Explainable job-match accordion and dynamically updating live job filters
- Sticky responsive navigation, scroll reveals, controlled dashboard motion, and Konami-code easter egg
- Semantic HTML, keyboard access, focus states, and reduced-motion support
- No framework, visual library, stock imagery, fake social proof, or external product claims

## Tech stack

HTML5, CSS3, and vanilla JavaScript. Google Fonts and the browser-readable Remote OK public job feed are the only external requests; there are no framework or package dependencies.

## Project structure

```text
job-matching/
├── index.html
├── css/
│   ├── base.css
│   ├── components.css
│   ├── responsive.css
│   └── variables.css
├── js/
│   ├── demo.js
│   ├── easter-egg.js
│   ├── main.js
│   └── navigation.js
├── demoimages/
│   └── screenshots
├── README.md
├── DECISIONS.md
└── demoimgaes/
    └── screenshots
```

## Run locally

Open `index.html` in a browser, or serve the directory with any static server. For example, with Node installed: `npx serve .`

## Deployment

This is a static site and can be deployed to GitHub Pages, Netlify, Vercel, or any static host. Publish the project root; no build step or environment variables are required.

## Design decisions

The experience uses one restrained lime accent against a near-black UI to make the product hierarchy and key actions feel deliberate. The dashboard is built directly in CSS rather than an image so it remains crisp, accessible, and responsive.

## AI usage disclosure

AI tools were used for brainstorming UI patterns, reviewing implementation approaches, and accelerating boilerplate generation. The final layout, interaction behavior, responsive implementation, copy constraints, and accessibility checks were reviewed and adjusted manually. Unsupported claims were intentionally excluded.

## Screenshots

![Desktop overview](./demoimgaes/Screenshot%202026-08-19%20003433.png)

![Job details panel](./demoimgaes/Screenshot%202026-08-19%20003504.png)

![Mobile dashboard](./demoimgaes/Screenshot%202026-08-19%20003515.png)

![Responsive layout](./demoimgaes/Screenshot%202026-08-19%20003538.png)

## Links

- Live demo: _to be added_
- GitHub: _to be added_
- Demo images:
  - [Screenshot 1](./demoimgaes/Screenshot%202026-08-19%20003433.png)
  - [Screenshot 2](./demoimgaes/Screenshot%202026-08-19%20003504.png)
  - [Screenshot 3](./demoimgaes/Screenshot%202026-08-19%20003515.png)
  - [Screenshot 4](./demoimgaes/Screenshot%202026-08-19%20003538.png)
