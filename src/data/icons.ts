import type { IconType } from "react-icons";
import { FiCode, FiLayers, FiServer } from "react-icons/fi";
import { FaJava, FaHtml5, FaCss3Alt, FaAws } from "react-icons/fa";
import {
  SiTypescript, SiJavascript, SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiSvelte,
  SiTailwindcss, SiBootstrap, SiSass, SiRedux, SiVite,
  SiNodedotjs, SiExpress, SiPhp, SiLaravel, SiLivewire, SiComposer, SiPython, SiGo, SiKotlin,
  SiC, SiCplusplus, SiDart, SiFlutter,
  SiPostgresql, SiMysql, SiMongodb, SiSqlite, SiRedis, SiSupabase, SiFirebase, SiPrisma, SiGraphql,
  SiDocker, SiGit, SiGithub, SiGitlab, SiVercel, SiNetlify, SiRender, SiRailway,
  SiDigitalocean, SiCloudflare, SiNginx, SiApache, SiLinux, SiUbuntu,
  SiPostman, SiFigma, SiNpm, SiJest, SiStripe, SiPandas, SiJupyter,
} from "react-icons/si";

type Entry = { icon: IconType; color: string };

// Keys are the skill names exactly as you write them in data.ts (case doesn't matter).
const registry: Record<string, Entry> = {
  // Languages
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  PHP: { icon: SiPhp, color: "#777bb4" },
  Java: { icon: FaJava, color: "#e76f00" },
  Python: { icon: SiPython, color: "#3776ab" },
  Go: { icon: SiGo, color: "#00add8" },
  Kotlin: { icon: SiKotlin, color: "#7f52ff" },
  Dart: { icon: SiDart, color: "#0175c2" },
  C: { icon: SiC, color: "#5c6bc0" },
  "C++": { icon: SiCplusplus, color: "#00599c" },
  HTML: { icon: FaHtml5, color: "#e34f26" },
  CSS: { icon: FaCss3Alt, color: "#1572b6" },

  // Frontend
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs, color: "#121829" },
  "Vue.js": { icon: SiVuedotjs, color: "#42b883" },
  Angular: { icon: SiAngular, color: "#dd0031" },
  Svelte: { icon: SiSvelte, color: "#ff3e00" },
  Tailwind: { icon: SiTailwindcss, color: "#38bdf8" },
  Bootstrap: { icon: SiBootstrap, color: "#7952b3" },
  Sass: { icon: SiSass, color: "#cc6699" },
  Redux: { icon: SiRedux, color: "#764abc" },
  Vite: { icon: SiVite, color: "#646cff" },
  Flutter: { icon: SiFlutter, color: "#02569b" },

  // Backend
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  Express: { icon: SiExpress, color: "#121829" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" },
  Livewire: { icon: SiLivewire, color: "#fb70a9" },
  Filament: { icon: FiLayers, color: "#fdae4b" }, // no official icon in react-icons
  Composer: { icon: SiComposer, color: "#885630" },
  "REST APIs": { icon: FiServer, color: "#117a8b" },
  GraphQL: { icon: SiGraphql, color: "#e10098" },
  Prisma: { icon: SiPrisma, color: "#2d3748" },

  // Databases
  PostgreSQL: { icon: SiPostgresql, color: "#336791" },
  MySQL: { icon: SiMysql, color: "#4479a1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  SQLite: { icon: SiSqlite, color: "#003b57" },
  Redis: { icon: SiRedis, color: "#dc382d" },
  Supabase: { icon: SiSupabase, color: "#3ecf8e" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },

  // Cloud, hosting and DevOps
  Docker: { icon: SiDocker, color: "#2496ed" },
  Vercel: { icon: SiVercel, color: "#121829" },
  Render: { icon: SiRender, color: "#121829" },
  Railway: { icon: SiRailway, color: "#121829" },
  Netlify: { icon: SiNetlify, color: "#00c7b7" },
  AWS: { icon: FaAws, color: "#ff9900" },
  DigitalOcean: { icon: SiDigitalocean, color: "#0080ff" },
  Cloudflare: { icon: SiCloudflare, color: "#f38020" },
  Nginx: { icon: SiNginx, color: "#009639" },
  Apache: { icon: SiApache, color: "#d22128" },
  Linux: { icon: SiLinux, color: "#121829" },
  Ubuntu: { icon: SiUbuntu, color: "#e95420" },

  // Tools
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub, color: "#121829" },
  GitLab: { icon: SiGitlab, color: "#fc6d26" },
  Postman: { icon: SiPostman, color: "#ff6c37" },
  Figma: { icon: SiFigma, color: "#f24e1e" },
  npm: { icon: SiNpm, color: "#cb3837" },
  Jest: { icon: SiJest, color: "#c21325" },
  Stripe: { icon: SiStripe, color: "#635bff" },

  // Data
  Pandas: { icon: SiPandas, color: "#150458" },
  Jupyter: { icon: SiJupyter, color: "#f37626" },
};

const fallback: Entry = { icon: FiCode, color: "#117a8b" };

// Lookup ignores upper/lower case, so "github" and "GitHub" both work
const lookup = new Map(Object.entries(registry).map(([k, v]) => [k.toLowerCase(), v]));

export function getIcon(name: string): Entry {
  return lookup.get(name.toLowerCase()) ?? fallback;
}