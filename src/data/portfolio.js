// ─── Portfolio Data — Homen Warghane ────────────────────────────────────────
// All personal content lives here — edit freely to keep the portfolio current

export const personalInfo = {
  name: "Homen Warghane",
  title: "Full Stack Developer",
  subtitle: "Full Stack Developer | Problem Solver | Tech Enthusiast",
  email: "homenwarghane44@gmail.com",
  phone: "+91-8975607747",
  location: "Wardha, Maharashtra, India",
  github: "https://github.com/hwarghane",
  linkedin: "https://linkedin.com/in/homen-warghane",
  bio: "Aspiring Software Engineer with hands-on experience building full-stack web applications using the MERN stack, JavaScript, PHP, and MySQL. I thrive at the intersection of clean architecture and real-world impact — turning complex problems into scalable digital solutions.",
  bio2: "Strong foundation in Data Structures, Algorithms, and REST API development. Currently interning at CosmoGeek, where I build responsive React modules, integrate APIs, and collaborate with cross-functional teams to ship production-ready features.",
};

export const skills = {
  Frontend: [
    { name: "React.js",    icon: "⚛️", level: 88 },
    { name: "JavaScript",  icon: "🟨", level: 85 },
    { name: "HTML5",       icon: "🌐", level: 92 },
    { name: "CSS3",        icon: "🎨", level: 88 },
    { name: "Bootstrap",   icon: "🅱️", level: 80 },
    { name: "PHP",         icon: "🐘", level: 72 },
  ],
  Backend: [
    { name: "Node.js",     icon: "🟢", level: 82 },
    { name: "Express.js",  icon: "⚡", level: 80 },
    { name: "REST APIs",   icon: "🔗", level: 85 },
    { name: "MVC Arch.",   icon: "🏗️", level: 78 },
    { name: "Java",        icon: "☕", level: 75 },
    { name: "C / C++",     icon: "⚙️", level: 70 },
  ],
  Database: [
    { name: "MongoDB",     icon: "🍃", level: 82 },
    { name: "MySQL",       icon: "🐬", level: 80 },
    { name: "Mongoose",    icon: "🔷", level: 78 },
    { name: "REST CRUD",   icon: "📦", level: 85 },
  ],
  Tools: [
    { name: "Git",         icon: "🌿", level: 88 },
    { name: "GitHub",      icon: "🐙", level: 88 },
    { name: "VS Code",     icon: "💻", level: 92 },
    { name: "Figma",       icon: "🎭", level: 70 },
    { name: "DSA",         icon: "🧠", level: 75 },
    { name: "Algorithms",  icon: "📐", level: 72 },
  ],
};

export const projects = [
  {
    id: 1,
    title: "PG Rental Platform",
    description: "Full-stack property rental platform built with the MERN stack. Features 10+ database schemas, location-based search across 20+ listings, and REST APIs with CRUD operations that improved property management efficiency by 40%.",
    image: null,
    gradient: "from-blue-600 to-cyan-400",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "REST API"],
    demo: "#",
    github: "https://github.com/hwarghane",
    featured: true,
  },
  {
    id: 2,
    title: "Online Adaptive Examination System",
    description: "Adaptive exam platform implementing Bloom's Taxonomy across 6 difficulty levels. Supports 100+ student records with role-based auth, dynamic question difficulty algorithm, and automated scoring that cut manual evaluation by 60%.",
    image: null,
    gradient: "from-purple-600 to-pink-500",
    tags: ["JavaScript", "PHP", "MySQL", "MVC", "Bootstrap"],
    demo: "#",
    github: "https://github.com/hwarghane",
    featured: true,
  },
  {
    id: 3,
    title: "Event Management Web App",
    description: "Web platform supporting 100+ event registrations with Stripe payment gateway integration, responsive UI across all devices, and automated registration workflow that reduced manual coordination by 50%.",
    image: null,
    gradient: "from-cyan-500 to-blue-700",
    tags: ["React.js", "Node.js", "Stripe", "MongoDB", "Express.js"],
    demo: "#",
    github: "https://github.com/hwarghane",
    featured: true,
  },
];

export const experience = [
  {
    type: "work",
    title: "Web Developer Intern",
    company: "CosmoGeek",
    period: "Jan 2026 – Present",
    description: "Developed 5+ responsive web modules using React.js and JavaScript, improving UI consistency across desktop and mobile. Integrated REST APIs handling 100+ daily requests for dynamic data rendering. Optimised frontend components reducing page load time by 30%. Collaborated with a team of 4 developers to implement features and resolve 15+ bugs.",
    tags: ["React.js", "JavaScript", "REST APIs", "HTML", "CSS"],
  },
  {
    type: "education",
    title: "B.Tech – Computer Engineering",
    company: "Bajaj Institute of Technology, Wardha",
    period: "2022 – 2026",
    description: "Pursuing B.Tech in Computer Engineering with a CGPA of 6.7/10. Core coursework includes Data Structures, Algorithms, Database Management, Operating Systems, and Web Technologies. Coordinated technical events for 200+ participants during the college tech fest.",
    tags: ["DSA", "DBMS", "OS", "Web Tech", "Algorithms"],
  },
  {
    type: "education",
    title: "HSC – Maharashtra State Board",
    company: "Maharashtra State Board",
    period: "2022",
    description: "Completed Higher Secondary Certificate with 67.67%. Represented the college basketball team in 3+ inter-university tournaments alongside academics.",
    tags: ["Science", "Mathematics"],
  },
  {
    type: "education",
    title: "SSC – CBSE",
    company: "CBSE Board",
    period: "2020",
    description: "Completed Secondary School Certificate under CBSE with 71.5%, building a strong foundation in Mathematics and Science.",
    tags: ["Mathematics", "Science"],
  },
];

export const socialLinks = [
  { name: "GitHub",   icon: "github",   url: "https://github.com/hwarghane" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/homen-warghane" },
  { name: "Email",    icon: "email",    url: "mailto:homenwarghane44@gmail.com" },
];
