import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  nodejs,
  mongodb,
  git,
  docker,
  shopify,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Next.js / React",
    icon: backend,
  },
  {
    title: "Node.js / REST APIs",
    icon: web,
  },
  {
    title: "Python / Django",
    icon: creator,
  },
  {
    title: "Three.js / WebGL",
    icon: mobile,
  },
  {
    title: "Shopify E-Commerce",
    icon: shopify,
  },
];

const technologies = [
  {
    name: "Python",
    icon: backend,
  },
  {
    name: "Django",
    icon: web,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "SQLite / SQL",
    icon: git,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Three.js",
    icon: threejs,
  },
  {
    name: "Next.js",
    icon: "/next.svg",
  },
  {
    name: "Shopify",
    icon: shopify,
  },
];

const experiences = [
  {
    title: "Full Stack Developer",
    company_name: "Lock My College · Lucknow",
    icon: web,
    iconBg: "#383E56",
    date: "Oct 2026 - Present",
    points: [
      "Built the CAT 2026 Percentile Predictor in Next.js so MBA applicants can estimate their percentile and chances of an IIM interview.",
      "Develop and deploy admissions applications on Vercel, from responsive React interfaces to backend workflows.",
      "Work with marketing on mobile-first landing pages, SEO metadata and Open Graph previews.",
    ],
  },
  {
    title: "Data Science Intern",
    company_name: "Softpro India · Lucknow",
    icon: backend,
    iconBg: "#383E56",
    date: "Jul 2025 - Aug 2025",
    points: [
      "Cleaned product quality datasets and explored patterns in Python.",
      "Built a product quality estimator with visualizations to help teams evaluate quality improvements.",
    ],
  },
  {
    title: "Achievements & Certifications",
    company_name: "Softpro India · Academics · Basketball",
    icon: docker,
    iconBg: "#E6DEDD",
    date: "2020 - 2025",
    points: [
      "Data Science Internship Certification – Softpro India.",
      "Silver Medalist in Mathematics Olympiad.",
      "Two-time Gold Medalist (Zonal) and Silver Medalist (State-Level) in Basketball Championships.",
    ],
  },
  {
    title: "B.Tech - Computer Science Engineering",
    company_name: "Babu Banarasi Das Northern India Institute of Technology",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Aug 2022 - May 2026",
    points: [
      "Graduated with CGPA: 7.2/10.",
      "Relevant coursework: Data Structures, Algorithms, Databases, Machine Learning.",
      "Programming: Python, JavaScript, SQL.",
      "Web Development: Django, React JS, Node JS, HTML 5, CSS 3, Shopify (Liquid).",
      "Data Science: data cleaning, preprocessing, exploratory data analysis (EDA) and visualization.",
      "Databases: SQLite, MongoDB.",
      "Tools: Git, Linux, VS Code.",
      "Built a Django e-commerce app with authentication, product management and order processing.",
    ],
  },
  {
    title: "Intermediate (CBSE)",
    company_name: "Loyola High School, Patna",
    icon: web,
    iconBg: "#383E56",
    date: "Apr 2020 - May 2022",
    points: [
      "Completed Intermediate education (CBSE).",
    ],
  },
  {
    title: "High School (CBSE)",
    company_name: "Nalanda Heritage School, Bihar",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Apr 2019 - Mar 2020",
    points: [
      "Completed High School (CBSE).",
    ],
  },
];

const projects = [
  {
    name: "CAT 2026 Percentile Predictor",
    description: "I built a Next.js tool for MBA applicants. It applies CAT marking rules as students enter section scores, then estimates their percentile and potential IIM interview calls by category and exam slot.",
    tags: ["Next.js", "React", "Vercel"],
    image: "/projects/predictor.jpg",
    url: "https://predictor.lockmycollege.in",
  },
  {
    name: "EventCount",
    description: "I built the registration and check-in flow for events. Attendees receive a unique QR code when they register. Organizers scan it at the venue and track attendance in real time.",
    tags: ["FullStack", "QR", "Vercel"],
    image: "/projects/eventcount.jpg",
    url: "https://eventcount-delta.vercel.app",
  },
  {
    name: "Virasat by India",
    description: "I built a 3D storefront for a perfume and watch brand using Three.js. I developed the catalog, product pages and journal, and used WebP images and search metadata across the site.",
    tags: ["Three.js", "WebGL", "SEO"],
    image: "/projects/virasat.jpg",
    url: "https://perfume-main-virasat.vercel.app",
  },
  {
    name: "Vaayu Drop",
    description: "I built a peer-to-peer file sharing app with previews, chat and transfers to multiple recipients. At a print counter, customers can scan a QR code, share files without signing up and get a pickup token.",
    tags: ["PWA", "PeerToPeer", "QR"],
    image: "/projects/vaayudrop.jpg",
    url: "https://www.vaayudrop.online",
  },
  {
    name: "Shopify Storefronts",
    description: "I customized Shopify themes and product pages for client stores using Liquid, HTML, CSS and JavaScript. Each store has its own branding and responsive product layouts.",
    tags: ["Shopify", "Liquid", "JavaScript"],
    image: "/projects/rugzari.jpg",
    url: "https://rugzari.in",
    live_links: ["rugzari.in", "giftondemand.in", "movva.co.in", "hazaraorchards.com", "owlskyindia.com"],
  },
  {
    name: "Product Quality Estimator",
    description: "During my internship at Softpro India, I cleaned product data in Python, explored patterns and built an estimator with visualizations to support product quality decisions.",
    tags: ["Python", "EDA", "Visualization"],
    image: "/projects/estimator.jpg",
    url: "https://product-quality-estimator-j2er.vercel.app/",
  },
];

export { services, technologies, experiences, projects };
