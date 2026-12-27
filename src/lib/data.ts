import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";

const dataDir = resolve(process.cwd(), "src/data");

function load<T>(file: string): T {
  return parse(readFileSync(resolve(dataDir, file), "utf8")) as T;
}

export interface Role {
  company: string;
  position: string;
  location: string;
  start_date: string | number;
  end_date: string | number;
  summary?: string;
  highlights?: string[];
}

export interface Education {
  institution: string;
  location: string;
  area: string;
  studyType: string;
  start_date: string | number;
  end_date: string | number;
  honors?: string;
}

export interface SkillGroup {
  name: string;
  keywords: string;
}

export interface Cv {
  name: string;
  label: string;
  location: string;
  summary: string;
  sections: {
    Experience: Role[];
    Education: Education[];
    Skills: SkillGroup[];
  };
}

interface Socials {
  github_username: string;
  linkedin_username: string;
  cv_pdf: string;
}

interface Repositories {
  github_users: string[];
  github_repos: string[];
}

export const getCv = () => load<{ cv: Cv }>("cv.yml").cv;

export const getRepositories = () => load<Repositories>("repositories.yml");

export interface SocialLink {
  label: string;
  ariaLabel?: string;
  href: string;
  icon: "github" | "linkedin" | "file";
}

export function getSocialLinks(): SocialLink[] {
  const socials = load<Socials>("socials.yml");
  return [
    {
      label: "GitHub",
      href: `https://github.com/${socials.github_username}`,
      icon: "github" as const,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/in/${socials.linkedin_username}`,
      icon: "linkedin" as const,
    },
    {
      label: "Resume",
      ariaLabel: "Resume (PDF)",
      href: socials.cv_pdf,
      icon: "file" as const,
    },
  ];
}

export const cvPdfPath = () => load<Socials>("socials.yml").cv_pdf;

export const portraitPath = "/assets/img/angela-guardian-portrait.jpg";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatDate(date: string | number): string {
  const text = String(date);
  if (text.toLowerCase() === "present") return "Present";
  const match = text.match(/^(\d{4})-(\d{2})$/);
  if (!match) return text;
  return `${months[Number(match[2]) - 1]} ${match[1]}`;
}

export const formatRange = (start: string | number, end: string | number) =>
  `${formatDate(start)} – ${formatDate(end)}`;
