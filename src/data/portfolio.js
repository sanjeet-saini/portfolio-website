// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Sanjeet Saini",
  role: "Frontend Developer",
  email: "sanjeetsaini91@gmail.com",
  github: "github.com/sanjeet-saini",
  githubUrl: "https://github.com/sanjeet-saini",
  linkedin: "linkedin.com/in/sanjeet-saini-880b1827a",
  linkedinUrl: "https://www.linkedin.com/in/sanjeet-saini-880b1827a",
  location: "Bahadurgarh, Haryana",
  photo: "profile-pic-2x.webp",
  // One file per screen density, so the browser never has to shrink a big photo (that made hair look jagged)
  photoSet: "profile-pic-1x.webp 1x, profile-pic-2x.webp 2x, profile-pic-3x.webp 3x",
  logo: "logo.webp",
  // Rebuild with `npm run resume` after editing resume/resume.html
  resume: "Sanjeet-Saini-Resume.pdf",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const heroChips = [
  `Location: ${profile.location}`,
  "Open for Internship",
];

export const miniCards = [
  { icon: "@", title: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "in", title: "LinkedIn", value: profile.linkedin, href: profile.linkedinUrl },
  { icon: "{ }", title: "GitHub", value: profile.github, href: profile.githubUrl },
  { icon: "◎", title: "Goal", value: "Frontend Developer Internship" },
];

export const stats = [
  { label: "Live", text: "Every project is deployed and working in the browser, not just code in a repository." },
  { label: "JavaScript", text: "Core app logic written in plain JavaScript, from canvas image editing to a mood-based music engine." },
  { label: "React", text: "Component-based UI with hooks and a modern Vite workflow, like this portfolio." },
  { label: "Responsive", text: "Layouts designed to work across mobile, tablet and desktop screens." },
];

export const skills = [
  {
    icon: "🌐",
    title: "Core Frontend",
    text: "Semantic HTML, modern CSS and JavaScript — DOM manipulation, events and ES6+ logic to build interactive apps from scratch.",
    chips: ["HTML5", "CSS3", "JavaScript (ES6+)", "DOM"],
  },
  {
    icon: "⚛️",
    title: "React",
    text: "Building component-based interfaces with state, props and hooks using a modern Vite workflow — this portfolio is built in React.",
    chips: ["React.js", "Hooks", "Components", "Vite"],
  },
  {
    icon: "🎨",
    title: "Styling & UI Frameworks",
    text: "Responsive layouts with Flexbox and Grid, utility-first styling with Tailwind CSS (used in DevTracker) and component-based styling with Bootstrap.",
    chips: ["Tailwind CSS", "Bootstrap", "Flexbox & Grid", "Responsive Design"],
  },
  {
    icon: "✨",
    title: "Animation",
    text: "Smooth UI motion with CSS transitions and keyframes, and GSAP animations for interactive interfaces (used in Moodify).",
    chips: ["GSAP", "CSS Animations", "Keyframes", "Transitions"],
  },
  {
    icon: "🧰",
    title: "Tools & Workflow",
    text: "Version control, package management and debugging tools I use in every project, plus AI tools to prototype ideas faster.",
    chips: ["Git", "GitHub", "VS Code", "npm", "Chrome DevTools", "AI-assisted development"],
  },
  {
    icon: "🖥️",
    title: "Backend (Growing)",
    text: "Built the REST API and SQLite database for ClientFlow CRM with Node.js and Express, and currently learning MongoDB.",
    chips: ["Node.js", "Express.js", "REST APIs", "SQLite", "MongoDB (learning)"],
  },
];

// `image` is optional: cards without one show a placeholder until a screenshot is added.
export const projects = [
  {
    title: "ClientFlow CRM – Full Stack",
    featured: true,
    image: "projectimg/clientflow-v2.webp",
    stack: ["React", "Node.js", "Express", "SQLite", "React Router"],
    text: "A full-stack CRM for managing customers, a sales pipeline and follow-up tasks, with a REST API, a SQLite database and automated tests.",
    points: [
      "Customers, leads and tasks with full CRUD, search, filters and sorting",
      "Express REST API with server-side validation and SQLite (cascade deletes)",
      "Live dashboard totals, 5-stage pipeline and API tests with node:test",
    ],
    link: "https://sanjeet-saini.github.io/clientflow-crm-fullstack/",
    code: "https://github.com/sanjeet-saini/clientflow-crm-fullstack",
  },
  {
    title: "DevTracker",
    image: "projectimg/tracker-v2.webp",
    stack: ["React", "Tailwind CSS", "Chart.js", "Vite"],
    text: "A developer productivity dashboard that tracks daily coding time, tasks and skill growth, with charts and smart tips based on your data.",
    points: [
      "Coding timer with weekly analytics chart and task completion doughnut chart",
      "Task planner, skill tracker and live GitHub repo activity via the GitHub API",
      "Rule-based smart insights, dark/light mode and data saved in localStorage",
    ],
    link: "https://sanjeet-saini.github.io/tracker/",
    code: "https://github.com/sanjeet-saini/tracker",
  },
  {
    title: "Smart Portfolio Builder",
    image: "projectimg/portfolio-builder-v2.webp",
    stack: ["React", "Vite", "Drag & Drop API", "localStorage"],
    text: "A no-code portfolio generator: fill in a form, see the portfolio update live, rearrange it by dragging, then export it as a ready-to-host HTML file.",
    points: [
      "Drag and drop to reorder sections and projects",
      "3 themes, 4 templates, mobile preview and zoom",
      "Export to HTML, print as CV/PDF and auto-save in the browser",
    ],
    link: "https://sanjeet-saini.github.io/portfolio_builder-/",
    code: "https://github.com/sanjeet-saini/portfolio_builder-",
  },
  {
    title: "Moodify – Music Player",
    image: "projectimg/moodify-v2.webp",
    stack: ["JavaScript", "GSAP", "Canvas API", "localStorage"],
    text: "A mood-based music player: type how you feel and it builds a matching playlist, with GSAP animations and mood-coloured particle effects.",
    points: [
      "Mood engine that maps your input to happy, sad, chill, gym and more",
      "Search, favourites, listening stats and remembered volume",
      "Full player controls with GSAP-animated UI and canvas particles",
    ],
    link: "https://sanjeet-saini.github.io/moodify/",
    code: "https://github.com/sanjeet-saini/moodify",
  },
  {
    title: "Image Editor",
    image: "projectimg/photo editor app.png",
    stack: ["JavaScript", "Canvas API", "CSS Filters"],
    text: "A browser-based photo editor: upload an image, adjust it with live filters, rotate or flip it, and download the edited result.",
    points: [
      "Brightness, contrast, saturation, invert and blur with a live slider",
      "Rotate left/right and flip horizontally or vertically",
      "Reset all edits and save the final image via canvas",
    ],
    link: "https://sanjeet-saini.github.io/image-editor-app/",
    code: "https://github.com/sanjeet-saini/image-editor-app",
  },
  {
    title: "Wall Color Visualizer",
    image: "projectimg/wall color project.png",
    stack: ["JavaScript", "Fetch API", "JSON", "CSS"],
    text: "Preview paint colours on real room photos — pick a room, choose a colour and click any wall to see it painted instantly.",
    points: [
      "4 room types: living room, bedroom, kitchen and kids room",
      "Colour palette loaded from JSON with auto-generated shades",
      "Paint individual walls, with undo and reset",
    ],
    link: "https://sanjeet-saini.github.io/wall-color-visualization/",
    code: "https://github.com/sanjeet-saini/wall-color-visualization",
  },
];

// Built with AI tools under my direction; shown in their own section.
export const aiProjects = [
  {
    title: "Begum Virtual Boutique",
    image: "projectimg/begum.webp",
    stack: ["JavaScript", "Three.js", "CSS", "AI tools"],
    text: "A fashion store demo you walk through room by room. Dresses hang on a rail and move like real cloth, and each product drops into a shopping bag when you add it.",
    points: [
      "4 rooms and 16 products, with swipe, arrow and keyboard navigation",
      "Size guide, search, filters, cart and a demo checkout",
      "English, Hindi and Arabic, plus night mode",
    ],
    link: "https://sanjeet-saini.github.io/Begum-Virtual-boutique/",
    code: "https://github.com/sanjeet-saini/Begum-Virtual-boutique",
  },
  {
    title: "Kulhad & Ice",
    image: "projectimg/kulhad.webp",
    stack: ["React", "Tailwind CSS", "GSAP", "WebGL", "AI tools"],
    text: "An iced coffee ordering demo. When you change the flavour, glossy liquid pours down the screen and the whole page changes colour.",
    points: [
      "4 flavours you can switch with arrows, keyboard or swipe",
      "Size, quantity and live price",
      "Working bag that stays saved after a reload",
    ],
    link: "https://sanjeet-saini.github.io/kulhad-and-coffe/",
    code: "https://github.com/sanjeet-saini/kulhad-and-coffe",
  },
  {
    title: "Aquarium 404 Page",
    image: "projectimg/aquarium.webp",
    stack: ["JavaScript", "Three.js", "Rapier Physics", "GLSL", "AI tools"],
    text: "A 404 page where the browser window is a water tank. The glass digits float, and the water moves when you shake the window or tilt your phone.",
    points: [
      "Cursor stirs the water and can pick up and throw the digits",
      "Fish, crabs and seaweed that react to the movement",
      "Falls back to a 2D version when WebGL is not available",
    ],
    link: "https://sanjeet-saini.github.io/aquarium-404/",
    code: "https://github.com/sanjeet-saini/aquarium-404",
  },
  {
    title: "Glass Reveal Effect",
    image: "projectimg/glass-reveal.webp",
    stack: ["JavaScript", "WebGL", "GLSL", "AI tools"],
    text: "A landing page where a marble statue sleeps behind 12 frosted glass panes. Hover over a pane and it clears to show gold cracks and blue crystal flowers.",
    points: [
      "When every pane is open, the glass flies away in 3D",
      "Brand name appears behind the statue’s head",
      "Reveal idea inspired by @studio.putto",
    ],
    link: "https://sanjeet-saini.github.io/glass-reveal-effect/",
    code: "https://github.com/sanjeet-saini/glass-reveal-effect",
  },
  {
    title: "Ember & Oak Restaurant",
    image: "projectimg/ember.png",
    stack: ["JavaScript", "Canvas API", "CSS", "AI tools"],
    text: "A restaurant landing page where a burger builds itself as you scroll. I created the burger video, converted it into image frames, then used AI to build the scroll animation and the page.",
    points: [
      "My role: video creation, frame conversion and directing the AI with prompts",
      "Scroll-driven canvas animation of 180+ frames with a loading progress bar",
      "Menu with 5 category tabs and an auto-playing reviews carousel",
    ],
    link: "https://sanjeet-saini.github.io/ember-and-oak-restaurant/",
    code: "https://github.com/sanjeet-saini/ember-and-oak-restaurant",
  },
  {
    title: "AUREL – Animated Landing Page",
    image: "projectimg/aurel.png",
    stack: ["JavaScript", "GSAP", "SVG", "AI tools"],
    text: "A creative studio landing page built completely with AI from my prompts and design direction, focused on motion and interaction.",
    points: [
      "Liquid SVG mask that follows the mouse and reveals a second image",
      "Click anywhere on the hero to change the images",
      "GSAP headline slider and scroll-triggered animations",
    ],
    link: "https://sanjeet-saini.github.io/animated-landing-page/",
    code: "https://github.com/sanjeet-saini/animated-landing-page",
  },
  {
    title: "Santa Is Watching",
    image: "projectimg/santa.webp",
    stack: ["JavaScript", "Canvas API", "CSS", "AI tools"],
    text: "A one-screen Christmas page. Santa peeks up from the bottom and only his eyes move, following your cursor or finger.",
    points: [
      "Smooth eye tracking built from separate face and iris layers",
      "Two layers of canvas snow that drift with a quick cursor move",
      "Respects the reduced motion setting",
    ],
    link: "https://sanjeet-saini.github.io/santa-watching/",
    code: "https://github.com/sanjeet-saini/santa-watching",
  },
];

export const timeline = [
  {
    meta: "Education",
    title: "Bachelor of Computer Applications (BCA)",
    text: "Indira Gandhi National Open University (IGNOU) — Pursuing, Final Semester",
    points: [
      "Focused on frontend development and practical project building",
      "Developing strong web fundamentals and logic-building ability",
    ],
  },
  {
    meta: "Education",
    title: "Senior Secondary (12th)",
    text: "Deep Chand Public School, CBSE — 2022",
    points: ["Academic foundation supporting present technical learning journey"],
  },
  {
    meta: "Hands-on",
    title: "Project-Based Learning",
    text: "I learn new tools by shipping real projects with them",
    points: [
      "React + Node.js + Express + SQLite in ClientFlow CRM; React + Tailwind CSS in DevTracker",
      "GSAP and the Canvas API in Moodify; AI-assisted builds for AUREL and Ember & Oak",
    ],
  },
  {
    meta: "Languages",
    title: "Communication",
    text: "Hindi (Native), English (Intermediate)",
    points: ["Actively improving my English communication every day"],
  },
];

export const strengths = [
  { icon: "🚀", title: "Ships Working Projects", text: "I take ideas all the way to a deployed, usable app — not just a design or half-finished code." },
  { icon: "🧩", title: "Problem Solving", text: "Comfortable breaking a feature into steps and writing the JavaScript logic for it myself." },
  { icon: "🔁", title: "Learns by Building", text: "I pick up new tools like React, Tailwind and GSAP by using them in real projects." },
  { icon: "✨", title: "Eye for UI", text: "I care about spacing, motion and responsiveness so interfaces feel polished on every screen." },
];

export const whyChips = [
  "Responsive UI",
  "Interactive JavaScript",
  "React Projects",
  "Clean Code",
  "Internship Ready",
];
