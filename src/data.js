/* ============================================================
   EDIT ME — ALL SITE CONTENT LIVES HERE
   Change any text, link, or list below and it updates the
   whole site. No need to touch component files for content.
   ============================================================ */

export const profile = {
  name: "Shrivaishnavi A",
  initials: "SV",
  // Put a real photo at /public/profile.jpg and switch this to true
  useProfileImage: false,
  profileImageSrc: "/profile.jpg",
  roles: [
    "Computer Science Engineering Student",
    "Aspiring Full Stack Developer",
    "Frontend Developer"
  ],
  tagline:
    "I build responsive, user-focused web applications while continuously expanding my knowledge in modern software development. Passionate about creating innovative digital experiences and always eager to learn emerging technologies.",
  resumeUrl: "/Resume.pdf", // point this at your resume PDF, e.g. "/resume.pdf"
  badges: ["⚛ React", "JS ES6+", "HTML5", "CSS3", "Node.js", "GitHub"],
  stats: [
    { label: "YEAR OF B.E. CSE", value: 2 },
    { label: "PROJECTS BUILT", value: 4 },
    { label: "CORE TECHNOLOGIES", value: 6 },
    { label: "% DRIVEN TO LEARN", value: 100 }
  ]
};

export const about = {
  paragraphs: [
    "I am a passionate <b>Computer Science Engineering student</b> with a strong interest in modern web development, software engineering, and building impactful digital solutions. I enjoy transforming ideas into responsive, user-friendly, and visually appealing web applications.",
    "I believe in learning by building real-world projects. Every project helps me strengthen my understanding of programming concepts, UI/UX design, and scalable application development. I constantly explore new technologies and best practices to become a better developer every day.",
    "My long-term vision is to become a skilled <b>Full Stack Developer</b>, contribute to innovative software products, participate in national-level hackathons, work on AI-powered applications, and solve meaningful real-world problems through technology."
  ],
  goals: [
    "Become an industry-ready Full Stack Developer",
    "Build high-quality real-world projects",
    "Gain internship opportunities",
    "Work with startups and companies",
    "Build a strong GitHub portfolio",
    "Participate in national hackathons",
    "Start freelancing as a web developer",
    "Learn Machine Learning after mastering web development"
  ]
};

export const skillGroups = [
  {
    icon: "FE",
    title: "Frontend",
    tags: ["HTML5", "CSS", "JavaScript ES6+", "React.js", "Responsive Design", "Flexbox", "CSS Grid"]
  },
  {
    icon: "{}",
    title: "Programming",
    tags: ["Java (basics)", "Data Structures", "Algorithms", "Problem Solving"]
  },
  {
    icon: "→",
    title: "Currently Learning",
    tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "MERN Stack"]
  },
  {
    icon: "⚙",
    title: "Tools & Technologies",
    tags: ["GitHub", "VS Code", "npm", "Canva"]
  },
  {
    icon: "◎",
    title: "Areas of Interest",
    tags: ["Full Stack Dev", "AI", "UI/UX", "Open Source", "Hackathons"]
  },
  {
    icon: "✦",
    title: "Soft Skills",
    tags: ["Communication", "Leadership", "Adaptability", "Time Mgmt"]
  }
];

export const softSkills = [
  "Quick Learner", "Team Collaboration", "Leadership", "Time Management",
  "Communication", "Adaptability", "Creativity", "Critical Thinking"
];

export const experience = {
  period: "2024 — Present",
  title: "Independent Learning & Project Building",
  description:
    "Currently focusing on academic learning while building practical experience through personal projects, continuous learning, coding practice, and participation in technical activities. Every project is an opportunity to apply concepts from class to real, working software.",
  focus: ["Frontend Projects", "DSA Practice", "MERN Stack Learning", "Hackathon Prep"]
};

// EDIT: swap "#" for real GitHub / live demo links on each project
export const projects = [
  {
    tag: "01 · WEB APP",
    glyph: "⌘",
    title: "Personal Portfolio Website",
    description: "A responsive personal portfolio built to showcase my skills, projects, and journey as a developer.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    github: "#",
    demo: "#"
  },
  {
    tag: "02 · PRODUCTIVITY",
    glyph: "✎",
    title: "Notes Manager",
    description: "A clean, fast note-taking app for creating, organizing, and managing notes with a focus on usability.",
    stack: ["React.js", "JavaScript", "CSS Grid"],
    github: "#",
    demo: "#"
  },
  {
    tag: "03 · E-COMMERCE",
    glyph: "🛒",
    title: "E-Commerce Website",
    description: "A responsive online storefront concept with product listings, cart interactions, and a checkout flow.",
    stack: ["React.js", "JavaScript", "Responsive UI"],
    github: "#",
    demo: "#"
  },
  {
    tag: "04 · SOCIAL IMPACT",
    glyph: "✚",
    title: "Blood Donation Platform",
    description: "A platform concept connecting blood donors and recipients, aimed at making donation faster to coordinate.",
    stack: ["React.js", "JavaScript", "UI/UX"],
    github: "#",
    demo: "#"
  }
];

export const education = {
  degree: "Bachelor of Engineering — Computer Science & Engineering",
  institution: "Nehru Institute of Engineering and Technology (NIET), Coimbatore, India",
  status: "Currently pursuing",
  year: "Second Year",
  focus: "Software Engineering & Web Development"
};

export const achievements = [
  "Successfully completed foundational learning in HTML, CSS, JavaScript, and React.",
  "Completed a Basics of Data Structures and Algorithms certification.",
  "Continuously improving problem-solving and programming skills.",
  "Actively building projects to strengthen practical development experience.",
  "Preparing for internships, freelance opportunities, and software development careers.",
  "Interested in participating in innovation challenges and hackathons."
];

export const services = [
  {
    num: "/ 01",
    title: "Frontend Development",
    description: "Building clean, interactive user interfaces with modern JavaScript and React, from wireframe to working product."
  },
  {
    num: "/ 02",
    title: "Responsive Websites",
    description: "Designing layouts that adapt smoothly across mobile, tablet, and desktop using Flexbox and CSS Grid."
  },
  {
    num: "/ 03",
    title: "React Development",
    description: "Component-based applications built with reusable, maintainable React code following modern best practices."
  }
];

// EDIT: replace with your real details
export const contact = {
  email: "shrivaishnavi1234@gmail.com",
  
  linkedin: { label: "linkedin.com/in/shrivaishnavi-a", url: "https://www.linkedin.com/in/shrivaishnavi-a-59a1a1372" },
  github: { label: "github.com/shrivaishnavi-a", url: "#" },
  location: "Coimbatore, Tamil Nadu, India"
};

export const navItems = [
  { label: "Home", ext: "", href: "" },
  { label: "About", ext: "", href: "#about" },
  { label: "Skills", ext: "", href: "#skills" },
  { label: "Projects", ext: "", href: "#projects" },
  { label: "Education", ext: "", href: "#education" }
];

export const mobileNavItems = [
  { label: "home", href: "#home" },
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "education", href: "#education" },
  { label: "achievements", href: "#achievements" },
  { label: "services", href: "#services" },
  { label: "contact_me()", href: "#contact" }
];
