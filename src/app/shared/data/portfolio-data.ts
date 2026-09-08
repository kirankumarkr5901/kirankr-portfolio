// ---------------------------------------------------------------------------
// Single source of truth for everything the portfolio displays.
// Update your info here — every section component just renders these constants,
// so this is the only file you should need to touch to keep the site current.
// ---------------------------------------------------------------------------

import type {
  Profile,
  ExperienceEntry,
  SkillCategory,
  Project,
  EducationEntry,
  Certification,
  Achievement,
  FunFact,
} from '../models';

export const PROFILE: Profile = {
  name: 'Kirankumar K R',
  initials: 'KR',
  title: 'Full Stack Developer',
  tagline: 'Java · Spring Boot · Angular — shipping production features end to end',
  location: 'Bengaluru, India',
  email: 'kirankumarkr5901@gmail.com',
  phone: '+91 8088350427',
  linkedinUrl: 'https://linkedin.com/in/kirankumar-k-r-301149230',
  githubUrl: 'https://github.com/kirankumarkr5901',
  githubUsername: 'kirankumarkr5901',
  leetcodeUsername: 'kirankr2',
  instagramUrl: 'https://www.instagram.com/kirankr_56_',
  resumeUrl:
    'https://drive.google.com/file/d/1vHUZ-y1tpDPgcpsPvPNlzdi-uBQa5vZ0/view?usp=drive_link',
};

// Rotating role list for the hero's typewriter effect.
export const HERO_ROLES: string[] = [
  'Full Stack Developer (Java & Angular)',
  'Frontend Developer (Angular)',
  'Fitness-Driven Techie',
];

/**
 * The About section's opening line needs the dynamically-computed experience string
 * spliced in, so it's built as a function (called from AboutComponent with the current
 * value of `getExperienceDuration()`) rather than a static constant.
 */
export function getAboutSummary(experience: string): string {
  return (
    `Full stack developer with ${experience} at Amadeus Software Labs, shipping production ` +
    'features end to end — Java and Spring Boot REST services with Angular and TypeScript on the ' +
    'frontend — for a flight-booking platform used by 70% of Amadeus partner airlines. I built an ' +
    'AI agent skill that automates dependency-update workflows and saves ~90% of developer time, ' +
    'and led a design-system refactor that helped attract ~10% more airlines. As a designated ' +
    'mandatory approver on a codebase built by 40–50 developers, I review 10–15 PRs a week — and ' +
    'I enjoy explaining the "why" behind a design as much as writing the code.'
  );
}

// Rotating one-liners under the About heading — cycled on a timer.
export const ABOUT_TAGLINES: string[] = [
  "When I'm not untangling code, I'm untangling trail routes on a trek.",
  'Some bugs get fixed with coffee. The stubborn ones earn a victory bike ride.',
  'Cooking taught me the same lesson debugging did — patience wins eventually.',
];

export const FUN_FACTS: FunFact[] = [
  { emoji: '🥾', label: 'Trekking & hiking — great for thinking through a gnarly bug' },
  { emoji: '🚴', label: 'Long bike rides to celebrate finally cracking a stubborn bug' },
  { emoji: '🍳', label: "Cooking out of bachelor necessity — turns out it's basically debugging a recipe" },
  { emoji: '🏋️', label: 'Gym & running — keeps the body fit and the mind clear for the next sprint' },
];

export const FUN_QUOTE = 'Between gym reps and git commits — consistency is the whole game.';

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Software Development Engineer 1',
    company: 'Amadeus Software Labs India',
    location: 'Bengaluru, India',
    startDate: 'Jan 2024',
    endDate: 'Present',
    bullets: [
      'Built an AI agent skill that autonomously updates dependencies, runs tests, validates, commits and raises Azure DevOps PRs, saving ~90% of developer time, and drove GitHub Copilot adoption that lifted team throughput an estimated 40–70% per sprint.',
      'Refactored SCSS theming onto CSS custom properties for a uniform white-label design system across the product, helping attract ~10% more airlines and lifting company revenue.',
      'Shipped travel-protection, Hopper and car-rental journeys end to end for a platform serving 70% of partner airlines, spearheading 3 critical features delivered 15% ahead of the projected launch date.',
      'Owned end-to-end design and implementation of 2 RESTful services on controller–service–repository layering, authoring OpenAPI/Swagger specs and setting team-wide API design standards.',
      'Held the quality gate as designated mandatory approver on a codebase built by 40–50 developers, reviewing 10–15 PRs weekly (~600/year) across Java services and Angular modules.',
      'Delivered 2 major releases with a zero-rollback record at ~90% code coverage, using JUnit, Jasmine/Karma and Playwright across Azure DevOps CI/CD pipelines.',
      'Eliminated recurring stale-state defects across a multi-step booking journey by designing 2 NgRx feature stores with effects and RxJS streams governing 50+ Angular components.',
      'Lifted application performance ~2% and smoothed the user experience by splitting and redesigning oversized Angular components into focused, reusable units.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Amadeus Software Labs India',
    location: 'Bengaluru, India',
    startDate: 'Feb 2023',
    endDate: 'Jan 2024',
    bullets: [
      "Drove adoption by an estimated 80% of the department's developers with an internal Chrome extension for live Angular component inspection, CSS manipulation and localization-string extraction.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'Angular 22', iconKey: 'angular' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'SCSS', iconKey: 'sass' },
      { name: 'RxJS', iconKey: 'rxjs' },
      { name: 'NgRx / Redux', iconKey: 'ngrx' },
      { name: 'Angular Material' },
      { name: 'Reactive Forms' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Java 17', iconKey: 'java' },
      { name: 'Spring Boot', iconKey: 'springboot' },
      { name: 'Spring MVC', iconKey: 'spring' },
      { name: 'Spring Data JPA', iconKey: 'spring' },
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'OpenAPI / Swagger' },
      { name: 'JWT' },
      { name: 'Node.js', iconKey: 'nodejs' },
    ],
  },
  {
    name: 'Databases',
    items: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQL' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'Redis' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    items: [
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Azure DevOps CI/CD' },
      { name: 'AWS' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Maven', iconKey: 'maven' },
    ],
  },
  {
    name: 'Testing & Tools',
    items: [
      { name: 'JUnit', iconKey: 'junit' },
      { name: 'Jasmine', iconKey: 'jasmine' },
      { name: 'Karma' },
      { name: 'Playwright' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'JIRA', iconKey: 'jira' },
    ],
  },
  {
    name: 'AI-Assisted Dev',
    items: [
      { name: 'GitHub Copilot', iconKey: 'github' },
      { name: 'Custom AI Agent Skills' },
      { name: 'Structured Prompting' },
    ],
  },
];

// Practice/methodology skills — these don't have brand icons, so they're rendered as a
// plain tag list under the icon grid rather than forced into it with empty logos.
export const CORE_CONCEPTS: string[] = [
  'System Design (HLD/LLD)',
  'REST API Design',
  'Microservices Architecture',
  'Design Patterns',
  'Scalability & Load Balancing',
  'Caching Strategies',
  'SCSS Theming & CSS Variables',
  'Responsive Design & WCAG',
  'Code Review Ownership',
  'Performance Optimization',
  'OOP',
  'Data Structures & Algorithms',
  'Multithreading',
  'Agile / Scrum',
  'Prompt Engineering',
];

export const PROJECTS: Project[] = [
  {
    name: 'DailyForge',
    description:
      'A self-tracking habit and fitness platform built to make consistency easier: workouts, ' +
      'habits, runs, body metrics, and job applications in one place, with a points economy ' +
      'that rewards the streak and penalises the habits you want to quit.',
    tech: ['Angular', 'RxJS', 'SCSS', 'Java', 'Spring Boot', 'REST', 'JWT', 'Firebase'],
    highlights: [
      'Three-layer build — Angular/RxJS frontend, Java/Spring Boot REST services secured with JWT, Firebase data layer',
      'Create, log and track workouts, habits, runs, body metrics and job applications',
      'Points economy on a central store — earned for logged activities, spent on rewards, deducted as penalties for habits to quit',
      'Each domain built as a lazy-loaded Angular feature module',
    ],
    liveUrl: 'https://daily-forge-648.pages.dev/',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'PES University, Bengaluru',
    degree: 'B.Tech, Computer Science and Engineering',
    period: '2019 – 2023',
    detail: 'CGPA: 7.89 / 10',
  },
  {
    institution: 'Independent PU College, Hosapete',
    degree: 'Pre-University College (PUC)',
    period: '2017 – 2019',
    detail: '89.17%',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    date: 'Jul 2026',
    url: 'https://drive.google.com/file/d/19MBhSIc6dn_sKcyNAbZeGoCLt4YBCnUu/view?usp=drive_link',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Rank 5 — Amadeus AIRgorithm Geeks',
    detail: 'Company-wide annual coding competition, as part of a 4-member team',
  },
];
