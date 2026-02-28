import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Php } from "@/components/ui/svgs/php";
import { Laravel } from "@/components/ui/svgs/laravel";
import { Ollama } from "@/components/ui/svgs/ollama";

export const DATA = {
  name: "Fadhiilah ahmad zikri",
  initials: "FAZ",
  url: "https://dillion.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Tech Enthusiast & Full-Stack Developer. Passionate about bridging the gap between intelligent systems and intuitive design. Constantly building side projects and exploring new frameworks.",
  summary:
    "I am an [Information Systems student](https://si.amikom.ac.id/) at [Amikom Yogyakarta](https://amikom.ac.id/) with a deep passion for software engineering and artificial intelligence.  I spend most of my time [building full-stack applications](https://github.com/Zoex2304) that integrate modern tech stacks with AI capabilities. Originally from Riau and now based in Yogyakarta, I love the entire development lifecycle—from [crafting intuitive UI/UX in Figma](/#skills) to writing robust backend logic. Right now, I am [actively looking for a full-stack developer internship](https://www.linkedin.com/in/fadhiilah-ahmad-zikri-aa4b14304/) to apply my skills to real-world, large-scale problems.",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "PHP", icon: Php },
    { name: "Laravel", icon: Laravel },
    { name: "Ollama", icon: Ollama },
    { name: "Java", icon: Java },
    { name: "C++", icon: Csharp },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "https://www.instagram.com/fdhlhzkri?igsh=MTZzbnBzemxpajJncg==", icon: Icons.instagram, label: "Instagram" },
  ],
  contact: {
    email: "hello@example.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Zoex2304",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/fadhiilah-ahmad-zikri-aa4b14304/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/FadhiilahahmadZ",
        icon: Icons.x,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@SocietyUnderpressure",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Freelance",
      href: "",
      badges: [],
      location: "Remote",
      title: "Full-Stack Web Developer",
      logoUrl: "",
      start: "2023",
      end: "2025",
      description:
        "Designed and developed full-stack web applications for various clients, handling end-to-end delivery from UI/UX to backend APIs and deployment.",
    },
  ],
  education: [
    {
      school: "Universitas Amikom Yogyakarta",
      href: "https://www.amikom.ac.id",
      degree: "Bachelor's Degree of Information Systems (S.Kom)",
      logoUrl: "/amikom.png",
      start: "2023",
      end: "Present",
    },
  ],
  projects: [
    {
      title: "NoteFiber",
      href: "https://github.com/Zoex2304/notefiber-fe-beta",
      dates: "Oct 2025 – Jan 2026",
      active: true,
      description:
        "AI-powered knowledge management web application with semantic search capability using vector embeddings. Designed for contextual retrieval, high performance, and local AI processing to ensure privacy and speed.",
      technologies: [
        "React", "TypeScript", "Vite", "Go (Fiber)", "PostgreSQL", "pgvector",
        "Redis", "NATS", "TailwindCSS", "Shadcn UI", "Zustand", "TanStack", "Framer Motion",
      ],
      links: [
        { type: "Backend", href: "https://github.com/Zoex2304/notefiber-be-beta", icon: <Icons.github className="size-3" /> },
        { type: "Frontend", href: "https://github.com/Zoex2304/notefiber-fe-beta", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/H4GOd8C9nGo?start=1961&end=1968",
    },
    {
      title: "tokoKita",
      href: "#",
      dates: "May 2025 – Jul 2025",
      active: true,
      description:
        "Full-featured e-commerce marketplace with real-time chat, Midtrans payment gateway, Google OAuth authentication, and seller dashboard for inventory and order management.",
      technologies: [
        "CodeIgniter 3", "MySQL", "Midtrans", "Node.js", "WebSockets", "Google OAuth", "Bootstrap 5",
      ],
      links: [],
      image: "",
      video: "https://www.youtube.com/embed/sLhW0pDCbfY?start=10&end=17",
    },
    {
      title: "Hybrid Recipe Recommender",
      href: "https://github.com/Zoex2304/sysrec-fe",
      dates: "Jan 2025 – Mar 2025",
      active: true,
      description:
        "Hybrid recommendation system combining collaborative and content-based filtering with temporal decay to address sparsity and cold-start challenges.",
      technologies: [
        "React", "TypeScript", "Python", "FastAPI", "Scikit-learn", "Pandas", "NumPy", "Recharts", "TailwindCSS",
      ],
      links: [
        { type: "Backend", href: "https://github.com/Zoex2304/sysrecomfood", icon: <Icons.github className="size-3" /> },
        { type: "Frontend", href: "https://github.com/Zoex2304/sysrec-fe", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/lhiFBTN_gA4?start=10&end=17",
    },
    {
      title: "PathGen CLI Tool",
      href: "https://github.com/Zoex2304/PathGen",
      dates: "2025",
      active: true,
      description:
        "Open-source CLI tool that converts tree-structure text into file and folder hierarchies. Includes rollback, execution profiles, and testing.",
      technologies: [
        "Python", "Typer", "Rich", "Pytest", "Pydantic",
      ],
      links: [
        { type: "Source", href: "https://github.com/Zoex2304/PathGen", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/zPpLZ4-T4FQ?start=10&end=17",
    },
    {
      title: "dryAudio",
      href: "https://github.com/Zoex2304/PRAA",
      dates: "Jan 2026 – Feb 2026",
      active: true,
      description:
        "Desktop read-aloud assistant using OCR and Microsoft Neural TTS with hotkeys and standalone packaging.",
      technologies: [
        "Python", "Edge-TTS", "PaddleOCR", "Flet",
      ],
      links: [
        { type: "Source", href: "https://github.com/Zoex2304/PRAA", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/Komn-hWamPM?start=10&end=17",
    },
    {
      title: "NestHood",
      href: "https://final-projek-uas-ppw-2790.vercel.app/",
      dates: "2024",
      active: true,
      description:
        "Netflix-inspired movie discovery platform integrating TMDB API with categorized browsing and filtering.",
      technologies: [
        "JavaScript", "jQuery", "AJAX", "Bootstrap 5",
      ],
      links: [
        { type: "Live", href: "https://final-projek-uas-ppw-2790.vercel.app/", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/Zoex2304/nestHood", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/NS9EK6cMsNU?start=10&end=17",
    },
    {
      title: "klarky",
      href: "https://github.com/Zoex2304/attendance-system",
      dates: "2024",
      active: true,
      description:
        "Real-time QR attendance platform with role-based access and instant updates.",
      technologies: [
        "CodeIgniter 3", "Node.js", "Socket.IO", "MySQL",
      ],
      links: [
        { type: "Source", href: "https://github.com/Zoex2304/attendance-system", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/PWbEtrQjMKE?start=10&end=17",
    },
    {
      title: "Covider",
      href: "https://github.com/Zoex2304/covider-fe",
      dates: "Nov 2025 – Dec 2025",
      active: true,
      description:
        "Full-stack COVID analytics platform with forecasting, anomaly detection, and interactive dashboards.",
      technologies: [
        "React", "TypeScript", "FastAPI", "Pandas", "Scikit-learn", "Ruptures", "Recharts",
      ],
      links: [
        { type: "Backend", href: "https://github.com/Zoex2304/COVIDER", icon: <Icons.github className="size-3" /> },
        { type: "Frontend", href: "https://github.com/Zoex2304/covider-fe", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/5a5XnJ4zfbg?start=15&end=22",
    },
    {
      title: "coLauncher",
      href: "https://github.com/Zoex2304/coLauncher",
      dates: "Feb 2026",
      active: true,
      description:
        "Lightweight Windows application launcher triggered by global hotkeys.",
      technologies: [
        "Python", "Windows API", "PyInstaller", "Inno Setup",
      ],
      links: [
        { type: "Source", href: "https://github.com/Zoex2304/coLauncher", icon: <Icons.github className="size-3" /> },
      ],
      image: "",
      video: "https://www.youtube.com/embed/toKeEeSnQVk?start=10&end=17",
    },
  ],
  hackathons: [],
} as const;
