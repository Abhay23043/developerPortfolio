import { Project, Experience } from './types';

export const personalInfo = {
  name: 'Abhay Jaiswal',
  role: 'Aspiring Software Engineer & MERN Developer',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDr5aMr_brOji2VDbu5N3kHIlvvtNZIkiyPM8VEpE6tEhIzRWVKK_zZpp87RRbog1khElcpyh1J09lLpcidZYSmZqJn0-3thrG1RWq5LCXya9vl4rytqvTDmFsYZ--uFXVtrmvGCM3O4uuVeNdGiBoYUWF8ZwahVk8lGdCH6TxmYDCcr58DaoivLeifrsi2D14Vz3qD7ZGuaCJ7PanCnHxiPF8h3FuuP6eUauAdT4k6rz7Yazq_2N9tGQzOm6rk9UiilYrupI7RIUbtFt4',
  aboutPortraitUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP7GPzpJeIUffY-GHLPGYacZ3Pqfqfs0tvfuqEyciuOl7pBKRXWTQsFskj7ee9qDCs1aOj-y1YzbNyFFQ9-7Gv83lEobg9N-CQPkuwV-nSvFi-rt6JGnmgEQzW2NB8QuVPDWIZKgm4-rR1W_COI5Opma6-AhIKbqMncwDaG_NW6je1ZDMzOaMhZU0ksIrn8htSSSoPcSTWMH4UOXl6pzMmr7OJ1XYTsxczE11SA2vO3kL_CZCAZ1RfQhYANzZIk1hLmTfAiToT-_L4ggs',
  tagline: 'Hi, I\'m Abhay Jaiswal. An Aspiring Software Engineer & MERN Developer passionate about building scalable web applications, rapid prototyping, and solving complex problems with code.',
  resumeUrl: 'https://drive.google.com/file/d/1Q0h_WFahUa17wuJDj_2VVRXHsuVcnhbC/view?usp=drive_link',
  email: 'abhayjaiswal457@gmail.com',
  location: 'Lucknow, UP',
  socials: {
    linkedin: 'https://in.linkedin.com/in/abhay-jaiswal-a3747730a',
    github: 'https://github.com/Abhay23043',
    instagram: 'https://www.instagram.com/abhayjais151/'
  },
  stats: {
    experienceYears: '0', // Student / Entry level
    projectsShipped: 3,
    unitCoverage: '99%',
    maxLatency: '50ms',
    certificates: '10+'
  }
};

export const coreSkills = [
  { name: 'C / C++', level: 70 },
  { name: 'JAVASCRIPT / React', level: 50 },
  { name: 'DSA', level: 60 },
  { name: 'MERN Developer', level: 65 }
];

export const skillsByCategory = {
  frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Responsive UI'],
  backend: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'SQL Basics'],
  tools: ['Git', 'GitHub', 'Netlify', 'Figma', 'Postman', 'VS Code', 'Vercel', 'Firebase'],
  languages: ['English', 'Hindi', 'Nepali'],
  interests: ['Travelling', 'Books Reading', 'Gaming', 'Tech Prototyping']
};

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'ScholarEase',
    description: 'Scholarship assistance platform streamlining applications for students. Generated ₹10,000+ in revenue with an end-to-end dashboard.',
    category: 'ai', // Classified under 'ai' / selected as live AI-core in user layout
    tags: ['REACT', 'NODE.JS', 'MONGODB'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh7F-Em4KA9aqgkync_4ZEscmxFjF5O27for77H-hxel1MM_WKE12-QVsRO7jF6qm6MHkcDQxNa-J-Cpk1P0ZMdIfrKsDWYb_gSFOrnRrxTQkEL3o0gp8xRCutl5xutkAp14ZaKHr1jkHMLa6cd-NZHtNfqitT3NowGgDwCRP66tCxWduW3VPQl8GqPvNQHMbrvRf2Gey9vD3GugNmmzQtfHDP5jxH9xzWVpjldH_wBBAOxohA8Uf8yYfb2T9wd2uZm0tYFnTBqokGBKg',
    liveUrl: 'https://schlorease.vercel.app',
    badge: 'LIVE'
  },
  {
    id: '2',
    title: 'Personal Portfolio',
    description: 'Responsive personal website showcasing projects and skills, styled in premium dark futuristic tech aesthetic, hosted on GitHub Pages.',
    category: 'mobile',
    tags: ['HTML5', 'CSS3', 'JAVASCRIPT', 'RESPONSIVE'],
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    badge: 'V 1.0'
  },
  {
    id: '3',
    title: 'Responsive Web Dev',
    description: 'Demonstrating advanced web design principles, UI components, and modern clean standards in a single, robust codebase.',
    category: 'web',
    tags: ['HTML', 'CSS', 'GITHUB'],
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    liveUrl: '#',
    badge: 'GITHUB'
  }
];

export const ongoingProject = {
  title: 'MERN Stack E-Commerce Engine',
  description: 'Building a scalable e-commerce platform with real-time inventory tracking and high-performance server modules for lightning-fast catalog querying.',
  progress: 65,
  status: 'COMPILING_CORE_MODULES...',
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAessaPC56YmhhIUFnwmEFvUORGNxCkHI3q7ahXGoaGAf4oHyPXbvEndFo7mr9yO5KgnIIXD9ZYAQ3BIz6O27PT5dsErYTilGuXZ4MKMX6qpU_tmCgZqPr2SpY4IS8mlLQFfGyo8I7Xzbfy-faLBiirOhVD_siEs-NHh92yYytjEoISYiVEp-7MLsNbGIgydKuOlyYBqSgNEuFHoJ0RBBNPb9myWv6FSfaM4UlTBE3eVkU1QqFwbyIASuktUPuwHwIKmA2JX4MVLxbb'
};

export const experiencesData: Experience[] = [
  {
    id: 'exp-1',
    role: 'Founder and CEO',
    company: 'ScholarEase',
    period: 'OCTOBER 2025 — PRESENT',
    description: 'Leading the development and vision of ScholarEase, a dedicated scholarship assistance website designed to streamline application workflows and discovery for thousands of aspirants.',
    tags: ['Leadership', 'MERN Stack', 'Product Strategy'],
    icon: 'rocket_launch',
    type: 'Startup Founder'
  },
  {
    id: 'exp-2',
    role: 'Software Engineering Intern',
    company: 'CodeAlpha',
    period: 'NOVEMBER 2025 — DECEMBER 2025',
    description: 'Completed an intensive internship focusing on contemporary web application engineering, participating in component design, local state handling, and interactive elements.',
    tags: ['Web Dev', 'React', 'Problem Solving'],
    icon: 'code',
    type: 'Technical Internship'
  }
];
