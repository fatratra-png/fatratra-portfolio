export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  liveLabel?: string;
  githubUrl: string;
  logo: string;
};

export type SkillGroup = "Interfaces" | "Backend" | "Mobile" | "AI" | "Tools";

export type Skill = {
  name: string;
  group: SkillGroup;
};

export type Social = {
  label: string;
  url: string;
};

export type Content = {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  lede: string;
  about: string[];
  skills: Skill[];
  projects: Project[];
  socials: Social[];
  email: string;
  location: string;
};

export const content: Content = {
  name: "Ny Fatratra RAFANOMEZANTSOA",
  shortName: "Fatratra",
  role: "Backend and mobile developer",
  tagline: "Like thunder gonna shake the ground!",
  lede: "I build the backend, then the mobile app you actually touch. Quiet systems, loud interfaces.",

  about: [
    "I'm Ny Fatratra, a backend and mobile developer in Antananarivo. I started with interfaces — the details people feel but never name. Then I moved into backend, because I wanted those interfaces to hold up under real use.",
    "These days I work across React, React Native, Java/Spring and PostgreSQL. I like APIs that stay boring and screens that don't.",
  ],

  skills: [
    { name: "TypeScript", group: "Interfaces" },
    { name: "React", group: "Interfaces" },
    { name: "Next.js", group: "Interfaces" },
    { name: "Java", group: "Backend" },
    { name: "Spring Boot", group: "Backend" },
    { name: "Express", group: "Backend" },
    { name: "REST APIs", group: "Backend" },
    { name: "PostgreSQL", group: "Backend" },
    { name: "Supabase", group: "Backend" },
    { name: "Neon", group: "Backend" },
    { name: "Python", group: "Backend" },
    { name: "React Native", group: "Mobile" },
    { name: "Kotlin", group: "Mobile" },
    { name: "Dart", group: "Mobile" },
    { name: "Claude", group: "AI" },
    { name: "Codex", group: "AI" },
    { name: "Git", group: "Tools" },
    { name: "GitHub", group: "Tools" },
    { name: "Vercel", group: "Tools" },
  ],

  projects: [
    {
      id: 1,
      title: "HEI STDhub",
      description:
        "The campus platform for HEI, built by students for students. Posts and announcements, course archives, real-time chat and pings over Socket.IO, and a drag-and-drop Kanban where the student office sorts everyone's suggestions. Installable as a PWA with push notifications, rate-limited and sized for 500+ users.",
      tags: ["React", "JavaScript", "Tailwind", "Express", "PostgreSQL"],
      liveUrl: "",
      githubUrl: "https://github.com/hei-tech-dev-team/hei-stdhub",
      logo: "/assets/hei-stdhub.png",
    },
    {
      id: 2,
      title: "Irery",
      description:
        "Irery means alone in Malagasy: your own quiet bubble. Pick one of 19 soundscapes and the screen becomes a place, rain on a window or a moonlit sea, drawn live by shaders that react to the sound. No account, no backend, no network: everything ships inside the app.",
      tags: ["React Native", "Expo", "Skia", "TypeScript"],
      liveUrl: "",
      githubUrl: "https://github.com/fatratra-png/irery",
      logo: "/assets/irery.png",
    },
    {
      id: 3,
      title: "Haven API",
      description:
        "The backend behind Haven, a small wellbeing app. A Spring Boot API that serves a daily quote, stores mood-journal entries and keeps track of short rest sessions, on PostgreSQL. It's live: try today's quote.",
      tags: ["Java", "Spring Boot", "PostgreSQL"],
      liveUrl: "https://haven-api-lz01.onrender.com/api/quotes/today",
      liveLabel: "Live API",
      githubUrl: "https://github.com/fatratra-png/haven-api",
      logo: "",
    },
    {
      id: 4,
      title: "Erakdago",
      description:
        "An interactive way to discover Madagascar. Explore destinations on a map, plan a trip around where you are, and connect with the local tourism scene. React Native up front, a Spring Boot and PostgreSQL API underneath.",
      tags: [
        "React Native",
        "Google Maps API",
        "Expo Location",
        "Java",
        "Spring Boot",
        "PostgreSQL",
      ],
      liveUrl: "",
      githubUrl: "https://github.com/erakdago/erakdago-api",
      logo: "/assets/erakdago.png",
    },
    {
      id: 5,
      title: "Zahavan'ia",
      description:
        "A journalistic investigation assistant for Madagascar, in Malagasy, French and English. It takes a rumour from WhatsApp or Facebook through a real newsroom process: verify, add context, reach an expert, find an angle. The AI always shows its evidence, and the confidence score is computed by code, never by the model. Top 6 at the 2026 FANILO Hackathon (IFM).",
      tags: ["Next.js", "TypeScript", "OpenRouter", "Supabase", "Zod"],
      liveUrl: "https://zahavania.vercel.app/",
      liveLabel: "Visit site",
      githubUrl: "https://github.com/orbyte-1024/zahavania",
      logo: "/assets/zahavania.png",
    },
    {
      id: 6,
      title: "Feo",
      description:
        "Henoy ara. A music player on the YouTube catalogue, with an AI that keeps the music going: endless radio, a playlist from one sentence, search by describing a song, and mixes that learn from what you finish and skip. Songs only: films, sketches and hour-long compilations are filtered out.",
      tags: ["React", "Expo", "TypeScript", "PostgreSQL", "OpenRouter"],
      liveUrl: "https://feo-swart.vercel.app",
      liveLabel: "Visit site",
      githubUrl: "https://github.com/fatratra-png/feo",
      logo: "/assets/feo.png",
    },
    {
      id:7,
      title: "Aahaarloop",
      description:
        "Good food deserves another destination. A food-rescue workspace that gets surplus food to nearby kitchens, shelters and volunteers before its pickup deadline, with matching you can explain: distance, storage, quantity and needs. Web and Android from one monorepo, built for the Codebenders ACE BUILDERS 2026 hackathon.",
      tags:["Next.js","TypeScript","Neon","Sightengine","React Native"],
      liveUrl:"https://aahaarloop.vercel.app",
      liveLabel:"Visit site",
      githubUrl:"https://github.com/dinozaoro/aahaarloop",
      logo:"/assets/aahaarloop.png"
    },
    {
      id: 8,
      title: "Olympe",
      description:
        "Olympe makes the web readable for everyone. It reads pages aloud, adapts text size, contrast and fonts, understands plain requests like \"make the text bigger and read the page\", and keeps working on a weak connection. No account, offline first, no health data, in French, Malagasy and English. Born at the Inclusion à travers le digital hackathon in Antananarivo.",
      tags: ["Next.js", "React Native", "TypeScript", "Neon", "Zod", "ElevenLabs"],
      liveUrl: "https://olympe-mg.vercel.app",
      liveLabel: "Visit site",
      githubUrl: "https://github.com/orbyte-1024/olympe",
      logo: "/assets/olympe.jpg",
    },
  ],

  socials: [
    {
      label: "GitHub",
      url: "https://github.com/fatratra-png",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ny-fatratra-rafanomezantsoa-87799b3a9/",
    },
  ],

  email: "fatratra.rafanomezantsoa@gmail.com",
  location: "Antananarivo, Madagascar",
};
