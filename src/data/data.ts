export type Project = {
  title: string;
  type: string;
  year: string;
  description: string;
  image?: string;
  detailsUrl: string;
  liveUrl?: string;
};

export type SkillGroup = {
  category: string;
  title: string;
  description: string;
  skills: string[];
};

export const profile = {
  firstName: "Elvis",
  lastName: "Kibet",
  location: "Nairobi, Kenya",
  education: "Bsc. Statistics and IT",
  focus: "Full-stack, web apps and UI",
  portraits: [
    { src: "/portrait.webp", alt: "Illustrated portrait of Elvis Kibet" },
    { src: "/portrait-alt.webp", alt: "Alternate portrait of Elvis Kibet" },
  ],
    bio: [
    "I'm a Full Stack Developer who builds web apps from the interface people click on to the server and database behind it.",
    "I care about clean code, clear design and products that are simple to use.",
  ],
};

export const currentRole = {
  title: "Full Stack Developer",
  place: "The Cooperative University of Kenya",
};


export const aboutCards = [
  { label: "Role", value: "Full Stack Developer" },
  { label: "Based in", value: "Nairobi, Kenya" },
  { label: "Works across", value: "Frontend, backend and design" },
  { label: "Currently", value: "Software Development" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Build",
    title: "Full-stack development",
    description: "Web apps built end to end, from the interface people click on to the server and database behind it.",
    skills: [
      "TypeScript", "JavaScript", "React", "Next.js", "Tailwind", "HTML", "CSS", "Python",
      "Node.js", "PHP", "Laravel", "Filament", "Java", "PostgreSQL", "MongoDB", "MySQL", "Express",
    ],
  },
  {
    category: "Tools",
    title: "Cloud & tools",
    description: "The tooling used to ship and maintain products.",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Render", "Railway", "Vite", "Supabase"],
  },
];

export const projects: Project[] = [
  {
    title: "Hues Drip",
    type: "E-commerce",
    year: "2026",
    description: "A clothing store for ladies, gents and unisex wear, with a full merchandise catalogue.",
    image: "/hues-drip.webp",
    detailsUrl: "#",
    liveUrl: "https://hues-drip.vercel.app/",
  },
  {
    title: "Urban Beauty Spa",
    type: "Website",
    year: "2026",
    description: "A website for a nail and beauty spa, with services, booking and a gallery of the work.",
    image: "/urban-beauty-spa.webp",
    detailsUrl: "#",
    liveUrl: "http://nail-booking-front-end.vercel.app/",
  },
  {
    title: "Fit Fam Gym & Fitness",
    type: "Website",
    year: "2026",
    description: "A website for a gym and fitness centre, with programs, a photo gallery and membership plans.",
    image: "/fit-fam.webp",
    detailsUrl: "#",
    liveUrl: "https://fitfam-gym-two.vercel.app/",
  },
  {
    title: "AIC Embakasi Village",
    type: "Website",
    year: "2026",
    description: "A website for a church community, with ministries, events and Sunday sermons linked to YouTube.",
    image: "/aic-embakasi.webp",
    detailsUrl: "#",
    liveUrl: "https://aic-embakasi.vercel.app/",
  },
];

export const contact = {
  availability: "I'm open to projects, collaborations and internships.",
  links: [
    { label: "Email", text: "kibetelvis453@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kibetelvis453@gmail.com" },
    { label: "GitHub", text: "github.com/Ravenc1aw", href: "https://github.com/Ravenc1aw/" },
    { label: "LinkedIn", text: "linkedin.com/in/elvis-kibet", href: "https://linkedin.com/in/elvis-kibet" },
    { label: "WhatsApp", text: "+254 729 696 006", href: "https://wa.me/254729696006" },
  ],
};

export const footer = { city: "Nairobi" };