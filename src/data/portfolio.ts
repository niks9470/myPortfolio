/**
 * All site content lives here. Edit this file to update the portfolio.
 * Search for "EDITABLE" to find values you may want to confirm or fill in.
 */

export type SocialName = "GitHub" | "LinkedIn";

export interface Experience {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
}

export type ArtworkName = "voice" | "route" | "catalogue";

export interface Project {
  name: string;
  kind: string;
  description: string;
  features: string[];
  stack: string[];
  /** Shown until `image` is set. */
  artwork: ArtworkName;
  /** e.g. { src: "/projects/popgamma.png", alt: "PopGamma home screen" } */
  image?: { src: string; alt: string };
  /** Leave out if the source is private. */
  githubUrl?: string;
  live?: { label: string; url: string };
}

export interface Skill {
  name: string;
  /** Where it has been used. Falls back to the group's note. */
  usedIn?: string[];
}

export interface SkillGroup {
  name: string;
  note: string;
  skills: Skill[];
}

export const profile = {
  name: "Nikhil Kumar",
  roles: ["Flutter Developer", "Software Engineer", "AI Integration Enthusiast"],
  greeting: "Hi, I'm Nikhil Kumar.",
  headline: "Building Digital Experiences That Make a Difference.",
  intro:
    "I'm a Flutter Developer passionate about building beautiful, scalable applications and exploring the possibilities of AI-powered software.",
  // EDITABLE: set `open` to false to hide the indicator.
  availability: { open: true, label: "Available for opportunities" },
  // EDITABLE: set NEXT_PUBLIC_CONTACT_EMAIL. Email links stay hidden until then.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  // To update your resume, replace this file in /public and keep the name.
  resumeUrl: "/Nikhil-Kumar-Resume.pdf",
  socials: {
    GitHub: "https://github.com/niks9470",
    LinkedIn: "https://www.linkedin.com/in/nikhil-kumar-947009k",
  } satisfies Record<SocialName, string>,
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  statement:
    "I turn Figma files into Flutter apps people can actually use, then connect them to the APIs, data and AI that make them worth opening.",
  story: [
    "I've spent about a year and a half as a professional Flutter developer, after two internships that took me from first widgets to shipping features with a team. Today I work on PopGamma, an AI tutor app that is live on Google Play.",
    "Working on its voice mode changed what I want to build. I'm now going deeper into AI-powered software, and learning enough backend to understand the whole path from a tap to a response.",
  ],
  layers: [
    {
      name: "Interface",
      detail:
        "Responsive screens and full user flows, built from Figma designs with Flutter and Dart.",
    },
    {
      name: "Integration",
      detail:
        "REST APIs, Firebase, authentication and state that stays predictable as an app grows.",
    },
    {
      name: "Intelligence",
      detail:
        "Voice, speech-to-text and AI APIs, brought into products as features people can rely on.",
    },
  ],
};

export const experience: Experience[] = [
  {
    company: "NXTEN Technologies / PopGamma",
    role: "Flutter Developer",
    period: "Jul 2025 – Present", // EDITABLE
    current: true,
    summary:
      "Building and maintaining a production Flutter application, from new features to the releases that carry them.",
    highlights: [
      "Ship new features and enhancements to an app that is live on the Play Store.",
      "Integrated an AI-powered voice mode, speech-to-text processing and AI APIs.",
      "Implement screens and user flows, connected through REST APIs and Provider.",
      "Added Firebase Analytics to track behaviour and engagement by screen.",
      "Debug, test and release with a cross-functional team, using GitHub pull requests.",
    ],
    stack: ["Flutter", "Dart", "Provider", "REST APIs", "Firebase"],
  },
  {
    company: "AppKnit",
    role: "Flutter Developer Intern",
    period: "Mar 2025 – Jun 2025",
    summary: "Built responsive mobile and web apps with a focus on performance and UI.",
    highlights: [
      "Integrated REST APIs and Firebase for authentication, data, push notifications and AdMob.",
      "Handled complex navigation and reactive forms with GetX.",
      "Built UI to responsive design and accessibility standards.",
    ],
    stack: ["Flutter", "GetX", "REST APIs", "Firebase"],
  },
  {
    company: "LearningX",
    role: "Flutter Developer Intern",
    period: "Aug 2024 – Mar 2025",
    summary: "Developed cross-platform Android and iOS apps.",
    highlights: [
      "Integrated Firebase authentication, real-time database and cloud storage.",
      "Implemented role-based access control, with GetX for state management.",
      "Optimised performance on both Android and iOS.",
    ],
    stack: ["Flutter", "GetX", "Firebase"],
  },
];

export const education = {
  degree: "Bachelor of Technology",
  school: "Rajkiya Engineering College Azamgarh",
  period: "Nov 2021 – Jun 2025",
};

export const certifications = [
  {
    name: "Flutter Developer",
    url: "https://drive.google.com/file/d/1TQXvye_XSVdF4oLjkdLz3Q90_tIn6NPT/view",
  },
  {
    name: "Java Programming",
    url: "https://www.linkedin.com/posts/nikhil-kumar-947009k_connections-codsoft-java-activity-7118859757485985792-l2cE",
  },
  {
    name: "Python",
    url: "https://www.linkedin.com/posts/nikhil-kumar-947009k_python-programming-coding-activity-7058705122436014080-DvF7",
  },
];

/**
 * The first project gets the large feature layout.
 * To add a project, copy an entry. To add a screenshot, put the file in
 * /public/projects and set `image`.
 */
export const projects: Project[] = [
  {
    name: "PopGamma",
    kind: "AI tutor app",
    description:
      "A learning app for children aged 8 to 14, with structured lessons and an AI tutor they can talk to in real time.",
    features: [
      "Real-time voice conversations using the Gemini Live API over WebSocket",
      "Google, Apple and guest sign-in with Firebase",
      "State management across AI conversations, child profiles, credits and notifications",
      "Automated iOS deployments with Fastlane and GitHub Actions",
    ],
    stack: ["Flutter", "Dart", "BLoC", "Provider", "Gemini Live API", "Firebase", "Amplitude"],
    artwork: "voice",
    live: {
      label: "View on Google Play",
      url: "https://play.google.com/store/apps/details?id=com.nxten.lovinglee",
    },
  },
  {
    name: "Food Delivery App",
    kind: "Mobile app",
    description: "A cross-platform food delivery app with payments built in.",
    features: [
      "In-app payments through Stripe",
      "Real-time data, authentication and media storage with Firebase",
      "Responsive interface across devices",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Stripe"],
    artwork: "route",
    githubUrl: "https://github.com/niks9470/Food-Delivery-App",
  },
  {
    name: "E-Commerce App",
    kind: "Mobile app",
    description: "A shopping app that covers the path from browsing to checkout.",
    features: [
      "Product categories and sorting",
      "Shopping cart and payment gateway",
      "Real-time product and user data in Firestore",
    ],
    stack: ["Flutter", "Dart", "Firestore"],
    artwork: "catalogue",
    githubUrl: "https://github.com/niks9470/Shopping-app",
  },
];

const allWork = ["PopGamma", "AppKnit", "LearningX", "Food Delivery App", "E-Commerce App"];
const thisSite = ["This portfolio"];

export const skillGroups: SkillGroup[] = [
  {
    name: "Mobile Development",
    note: "My core discipline.",
    skills: [
      { name: "Flutter", usedIn: allWork },
      { name: "Dart", usedIn: allWork },
      { name: "Provider", usedIn: ["PopGamma"] },
      { name: "BLoC", usedIn: ["PopGamma"] },
      { name: "GetX", usedIn: ["AppKnit", "LearningX"] },
      { name: "Firebase", usedIn: allWork },
    ],
  },
  {
    name: "Frontend",
    note: "Taking the same care to the web.",
    skills: [
      { name: "React", usedIn: thisSite },
      { name: "Next.js", usedIn: thisSite },
      { name: "TypeScript", usedIn: thisSite },
      { name: "Tailwind CSS", usedIn: thisSite },
    ],
  },
  {
    name: "Backend",
    note: "Working basics, and growing.",
    skills: [
      { name: "REST APIs", usedIn: ["PopGamma", "AppKnit"] },
      { name: "Node.js", usedIn: ["CRUD practice project on GitHub"] },
      { name: "Express.js" },
      { name: "PostgreSQL" },
    ],
  },
  {
    name: "AI Development",
    note: "Where I'm investing most of my learning.",
    skills: [
      { name: "AI API Integration", usedIn: ["PopGamma"] },
      { name: "LLM Fundamentals" },
      { name: "Prompt Engineering" },
    ],
  },
  {
    name: "Tools",
    note: "Part of my development workflow.",
    skills: [
      { name: "Git", usedIn: ["PopGamma"] },
      { name: "GitHub", usedIn: ["PopGamma"] },
      { name: "Postman" },
      { name: "Figma" },
      { name: "VS Code" },
      { name: "Android Studio" },
    ],
  },
];

export const exploring = [
  {
    name: "Artificial Intelligence",
    note: "How models work, where they fail, and what that means for the software around them.",
  },
  {
    name: "AI-powered Applications",
    note: "Products where AI solves a real problem, starting with voice and learning.",
  },
  {
    name: "LLM Integrations",
    note: "Streaming, context and prompts that hold up outside a demo.",
  },
  {
    name: "Modern Web Development",
    note: "React, Next.js and TypeScript. This site is part of the practice.",
  },
  {
    name: "Scalable Architecture",
    note: "Structuring apps so that the tenth feature is as easy to add as the first.",
  },
];

export const contact = {
  headline: "Have an Interesting Project in Mind?",
  text: "Let's connect and build something meaningful together.",
};
