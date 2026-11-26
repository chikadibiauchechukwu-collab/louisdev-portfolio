// All site copy and data lives here. Edit this file to update the portfolio.

// The CV lives in /public so it is served as a plain static file at this exact path.
// `fileName` is what the visitor's browser saves it as. Source of truth: the supplied CV PDF.
export const cv = {
  url: "/Anyanwu-Chikadibia-Uchechukwu-CV.pdf",
  fileName: "Anyanwu-Chikadibia-Uchechukwu-CV.pdf",
  fullName: "Anyanwu Chikadibia Uchechukwu",
  title: "Front-End Developer",
  education: "Software Engineering, Federal University of Technology, Owerri (FUTO)",
  educationLevel: "Undergraduate, Year 2",
  experience: "2+ years of hands-on front-end development and project-based work",
  seeking: "Front-end development opportunities, internships, freelance projects and junior roles",
};
export const CV_URL = cv.url;

export const profile = {
  name: "Louis Dev",
  legalName: "Anyanwu Chikadibia",
  role: "Front-End Developer",
  location: "Rivers State, Nigeria",
  email: "chikadibiauchechukwu@gmail.com",
  phone: "08107620605",
  portfolio: "https://louisdev-portfolio.vercel.app",
  available: "Open to freelance and remote work",
};

export const socials = {
  github: "https://github.com/chikadibiauchechukwu-collab",
  linkedin: "https://www.linkedin.com/in/louis-betrands-840a633a2",
  x: "https://x.com/Chikadibia24062",
  whatsapp: "https://wa.me/2348107620605",
  youtube: "https://youtube.com/@viscerion-p1h",
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  concept?: boolean;
  summary: string;
  stack: string[];
  image: string;
  live: string;
  repo: string;
};

export const projects: Project[] = [
  {
    slug: "louis-eatry",
    title: "Louis Eatry",
    kind: "Restaurant ordering site",
    summary:
      "A food-ordering website that puts the menu first: browsable categories, appetising photography, ordering options and clear contact details, laid out to be easy to use on a phone.",
    stack: ["HTML5", "Tailwind CSS", "JavaScript"],
    image: "/projects/eatry.webp",
    live: "https://louis-eatry.vercel.app/",
    repo: "https://github.com/chikadibiauchechukwu-collab/anyanwu-eatry",
  },
  {
    slug: "louis-mart",
    title: "Louis Mart",
    kind: "Sneaker e-commerce storefront",
    summary:
      "A premium sneaker storefront with a product catalogue, search, detailed product displays and a shopping flow, wrapped in a restrained, fashion-led visual style.",
    stack: ["HTML5", "Tailwind CSS", "Git"],
    image: "/projects/mart.webp",
    live: "https://louis-mart.vercel.app/",
    repo: "https://github.com/chikadibiauchechukwu-collab/LouisMart",
  },
  {
    slug: "alpine-crest",
    title: "Alpine Crest Capital",
    kind: "Corporate website",
    concept: true,
    summary:
      "A concept site for an imagined Swiss firm that acquires software businesses. It explores how a trust-led corporate page can walk an owner through valuing a company, submitting it, and getting in touch.",
    stack: ["HTML5", "JavaScript", "Framer Motion"],
    image: "/projects/alpine.webp",
    live: "https://alpine-crest.vercel.app/",
    repo: "https://github.com/chikadibiauchechukwu-collab/alpine-crest",
  },
];

export const services = [
  { name: "Frontend development", text: "Turning designs into responsive, accessible interfaces with React, TypeScript and Tailwind CSS.", points: ["Component-based builds", "API integration", "Careful performance work"] },
  { name: "Portfolio and personal sites", text: "Sites that present your work clearly and feel considered, with motion used where it helps.", points: ["Scroll-based storytelling", "Custom interactions", "SEO basics"] },
  { name: "Business and landing pages", text: "Focused pages for businesses, products and campaigns that load quickly and read well on any device.", points: ["Mobile-first layouts", "Lead capture forms", "Analytics setup"] },
  { name: "Restaurant websites", text: "Menus, galleries and contact details arranged so hungry visitors find what they need fast.", points: ["Interactive menus", "Photo galleries", "Local search basics"] },
  { name: "UI and UX design", text: "Wireframes through to high-fidelity prototypes in Figma, with the user's path in mind.", points: ["Wireframes", "Figma prototypes", "Component libraries"] },
  { name: "Website redesign", text: "Modernising an existing site's look, structure and speed without losing what makes the brand recognisable.", points: ["Accessibility improvements", "Content restructuring", "Migration to a modern stack"] },
];

export const process = [
  { title: "Discovery", text: "We talk through goals, audience and brand, and I review what you have today." },
  { title: "Design", text: "Wireframes and mockups so you see how it will look before any code is written." },
  { title: "Development", text: "I build it in the open, with regular demos so you can steer as it takes shape." },
  { title: "Launch and support", text: "Deployment, a performance check, and help after launch." },
];

export const journey = [
  { title: "It started with curiosity", text: "Seeing a friend's personal website made me want to understand how pages are built. I began with HTML and CSS." },
  { title: "Learning from a mentor", text: "A senior frontend engineer named Cisco taught me JavaScript fundamentals, Git workflows and how to debug methodically." },
  { title: "Learning to see like a designer", text: "A UI/UX designer introduced me to design systems, user research and prototyping, and changed how I build interfaces." },
  { title: "Moving into frameworks", text: "React's component model clicked quickly. Next.js, TypeScript and Tailwind CSS followed, each adding a layer to how I work." },
  { title: "Today", text: "I build with React, TypeScript and Tailwind CSS, and I'm still learning something new on most projects." },
];

export const stack = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Framer Motion", "Figma", "Git"];

export const lab = {
  name: "Viscerion Labs",
  handle: "@Viscerion-p1h",
  url: "https://youtube.com/@viscerion-p1h",
  subscribe: "https://youtube.com/@viscerion-p1h?sub_confirmation=1",
  description:
    "Unlock the extraordinary inside the human body. From AI anatomy to thought-provoking health stories, Viscerion Labs turns curiosity into discovery.",
  topics: ["Human anatomy", "3D health animation", "Health explained", "Nutrition", "Fitness", "Wellness"],
};
