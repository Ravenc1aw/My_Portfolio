export type Project = {
  slug: string;        // used in the page address: /project/<slug>
  title: string;
  type: string;
  year: string;
  description: string; // short text on the project card
  overview: string;    // longer text on the details page
  stack: string[];     // tags on the details page
  image?: string;      // placeholder shown before the video loads (and fallback)
  video?: string;      // optional short demo video
  gallery?: string[];  // optional extra screenshots on the details page
  liveUrl?: string;
  status?: "in-progress"; // shows an "In progress" badge until you remove it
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
  { label: "Currently", value: "Software & Web Development" },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Build",
    title: "Full-stack development",
    description:
      "Web apps built end to end, from the interface people click on to the server and database behind it.",
    skills: [
      "TypeScript", "JavaScript", "React", "Next.js", "Tailwind", "HTML", "CSS",
      "Node.js", "PHP", "Laravel", "Filament", "Java", "PostgreSQL",
    ],
  },
  {
    category: "Tools",
    title: "Cloud & tools",
    description: "The tooling used to ship and maintain products.",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Render"],
  },
];

export const projects: Project[] = [
  {
    slug: "hues-drip",
    title: "Hues Drip",
    type: "E-commerce",
    year: "2026",
    description:
      "A clothing store for ladies, gents and unisex wear, with a full merchandise catalogue.",
    overview:
      "Hues Drip is a fashion brand dedicated to bringing style, confidence, and individuality to every wardrobe. Offering a unique collection of branded clothing for men, women, and unisex fashion lovers, Hues Drip has everything from stylish headwear and trendy tops to fashionable bottoms. Whether you're going for a casual everyday look or making a bold fashion statement, Hues Drip has the perfect drip to match your style.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/hues-drip.webp",
    video: "/projects/hues-drip.mp4",
    liveUrl: "https://hues-drip.vercel.app",
  },
  {
    slug: "gift-boutique",
    title: "The Gift Boutique",
    type: "E-commerce",
    year: "2026",
    description: "A gift shop for flowers, hampers, jewellery and more, with a searchable catalogue and a shopping cart.",
    overview: "The Gift Boutique is a one-stop destination for thoughtful gifts that bring joy and delight to every occasion. From elegant flower arrangements and curated hampers to exquisite jewelry and personalized keepsakes, The Gift Boutique offers a wide range of options to help you express your love, appreciation, and celebration. Whether you're shopping for birthdays, anniversaries, holidays, or special milestones, The Gift Boutique ensures that every gift is chosen with care and delivered with love.",
    stack: ["React", "TypeScript", "Tailwind"],
    image: "/projects/gift-boutique.webp",
    status: "in-progress",
  },
  {
    slug: "fit-fam",
    title: "Fit Fam Gym & Fitness",
    type: "Website",
    year: "2026",
    description:
      "A website for a gym and fitness centre, with programs, a photo gallery and membership plans.",
    overview: "Fit Fam Gym & Fitness is a fitness destination dedicated to helping individuals achieve their health and wellness goals. Whether you're looking to build strength, improve endurance, lose weight, or maintain a healthy lifestyle, Fit Fam provides an environment that motivates you to push your limits and become your best self. With a focus on fitness, consistency, and community, Fit Fam is where your fitness journey gets stronger.",
    stack: ["React", "Tailwind"],
    image: "/projects/fit-fam.webp",
    video: "/projects/fit-fam.mp4",
    liveUrl: "https://fitfam-gym-two.vercel.app/",
  },
  {
    slug: "urban-beauty-spa",
    title: "Urban Beauty Spa",
    type: "Website",
    year: "2025",
    description:
      "A website for a nail and beauty spa, with services, booking and a gallery of the work.",
    overview: "Urban Beauty Spa is your go-to destination for relaxation, self-care, and beautiful nails. Specializing in professional manicure and pedicure services, Urban Beauty Spa is dedicated to keeping your hands and feet looking fresh, elegant, and well-groomed. Whether you're looking for a simple, clean finish or a stylish nail transformation, enjoy a pampering experience that leaves you feeling refreshed and confident.",
    stack: ["React", "Tailwind"],
    image: "/projects/urban-beauty-spa.webp",
    video: "/projects/urban-beauty-spa.mp4",
    liveUrl: "https://nail-booking-front-end.vercel.app/",
  },
    {
    slug: "cloud-dental",
    title: "Cloud Dental",
    type: "Website",
    year: "2026",
    description:
      "A website for a dental clinic, featuring dental services, appointment booking, oral health information and a gallery of smile transformations.",
    overview: "**Cloud Dental** is dedicated to providing quality dental care and helping patients achieve healthy, confident smiles. With a focus on oral health, comfort, and patient satisfaction, Cloud Dental offers professional dental services in a welcoming and friendly environment. Whether it's routine dental check-ups, teeth cleaning, or other dental treatments, their goal is to make every smile healthier and brighter.",
    stack: ["React", "Tailwind"],
    image: "/projects/cloud-dental.webp",
    video: "/projects/cloud-dental.mp4",
    liveUrl: "https://cloud-dental.vercel.app/",
  },
  {
    slug: "aic-embakasi",
    title: "AIC Embakasi Village",
    type: "Website",
    year: "2026",
    description:
      "A website for a church community, with ministries, events and Sunday sermons linked to YouTube.",
    overview: "AIC Church Embakasi is a welcoming place of worship dedicated to spreading the love of Christ, nurturing spiritual growth, and building a strong community of faith. Through inspiring sermons, heartfelt worship, prayer, and fellowship, the church provides a place where individuals and families can grow closer to God, find encouragement, and connect with one another in a supportive Christian environment.",
    stack: ["React", "Tailwind"],
    image: "/projects/aic-embakasi.webp",
    video: "/projects/aic-embakasi.mp4",
    liveUrl: "https://aic-embakasi.vercel.app/",
  },

];

export const contact = {
  availability: "I'm open to projects, collaborations and internships.",
  links: [
    {
      label: "Email",
      text: "kibetelvis453@gmail.com",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=kibetelvis453@gmail.com",
    },
    { label: "GitHub", text: "github.com/Ravenc1aw", href: "https://github.com/Ravenc1aw" },
    { label: "LinkedIn", text: "linkedin.com/in/elvis-kibet", href: "https://www.linkedin.com/in/elvis-kibet" },
    { label: "WhatsApp", text: "+254 729 696 006", href: "https://wa.me/254729696006" },
  ],
};

export const footer = { city: "Nairobi" };