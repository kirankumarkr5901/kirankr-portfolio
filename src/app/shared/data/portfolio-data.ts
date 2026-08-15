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
  FunFact,
} from '../models';

export const PROFILE: Profile = {
  name: 'Kirankumar K R',
  initials: 'KR',
  title: 'Full Stack Developer',
  tagline: 'Building enterprise-scale web apps with Angular & Java',
  location: 'Bengaluru, India',
  email: 'kirankumarkr5901@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/kirankumar-k-r-301149230',
  githubUrl: 'https://github.com/kirankumarkr5901',
  githubUsername: 'kirankumarkr5901',
  leetcodeUsername: 'kirankr2',
  instagramUrl: 'https://www.instagram.com/kirankr_56_',
  resumeUrl:
    'https://drive.google.com/file/d/1qZGR8iJfjtpQ2BaWkooWSCVo_X8tGgIk/view?usp=drive_link',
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
    `Full Stack Developer with ${experience} of professional experience, ` +
    'building end-to-end web applications with Angular, TypeScript, Java, and Spring Boot. ' +
    'I like turning gnarly technical problems into interfaces and APIs that just work — and I ' +
    'enjoy explaining the "why" behind them to non-technical folks just as much as writing the code.'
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
    role: 'Full Stack Developer',
    company: 'Amadeus Software Labs India',
    location: 'Bengaluru, India',
    startDate: 'Jan 2024',
    endDate: 'Present',
    bullets: [
      "Accelerated day-to-day development velocity — cutting turnaround time by 40–70% — by championing GitHub Copilot and AI-assisted workflows across the team's Angular and Java codebase.",
      'Extended travel-protection coverage to over 70% of partner airlines, by designing and shipping the Angular UI and Java/Spring Boot APIs for insurance, Hopper, and car-rental features inside a live flight-booking platform.',
      'Delivered two full insurance product releases end-to-end — from requirements to production support — by owning solution design, implementation, and testing across the Angular front end and Spring Boot services.',
      'Raised code quality and cut regressions across the team, as the designated mandatory code approver, by enforcing coding standards and best practices on every merged change.',
      'Kept releases shipping predictably, by managing CI/CD pipelines in Azure DevOps and driving Agile collaboration with product owners, designers, and QA.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Amadeus Software Labs India',
    location: 'Bengaluru, India',
    startDate: 'Feb 2023',
    endDate: 'Jan 2024',
    bullets: [
      'Gave developers a faster way to debug UI issues, by building an Angular/TypeScript Chrome extension for live component inspection and CSS manipulation.',
      'Enabled the extension to support international teams, by building localization-extraction features covering multiple languages.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'Angular', iconKey: 'angular' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript (ES6+)', iconKey: 'javascript' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'SCSS', iconKey: 'sass' },
      { name: 'RxJS', iconKey: 'rxjs' },
      { name: 'NgRx / Redux', iconKey: 'ngrx' },
      { name: 'Angular Material' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Spring Boot', iconKey: 'springboot' },
      { name: 'Spring MVC', iconKey: 'spring' },
      { name: 'Spring Data JPA', iconKey: 'spring' },
      { name: 'Hibernate', iconKey: 'hibernate' },
      { name: 'Node.js', iconKey: 'nodejs' },
    ],
  },
  {
    name: 'Databases',
    items: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    items: [
      { name: 'AWS' },
      { name: 'Azure DevOps' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Maven', iconKey: 'maven' },
    ],
  },
  {
    name: 'Tools & Testing',
    items: [
      { name: 'Postman', iconKey: 'postman' },
      { name: 'JUnit', iconKey: 'junit' },
      { name: 'Jasmine', iconKey: 'jasmine' },
      { name: 'Karma' },
      { name: 'JIRA', iconKey: 'jira' },
    ],
  },
];

// Practice/methodology skills — these don't have brand icons, so they're rendered as a
// plain tag list under the icon grid rather than forced into it with empty logos.
export const CORE_CONCEPTS: string[] = [
  'System Design (HLD/LLD)',
  'Scalability & Load Balancing',
  'Caching Strategies',
  'API Design',
  'Design Patterns',
  'Microservices Architecture',
  'RESTful APIs',
  'OOP',
  'Data Structures & Algorithms',
  'Agile / Scrum',
  'Multithreading',
  'Prompt Engineering',
];

export const PROJECTS: Project[] = [
  {
    name: 'Fit-Discipline',
    description:
      'A fitness and habit-tracking PWA built to make consistency easier: workouts, runs, ' +
      'body metrics, and daily habits all in one place, with gamified rewards to keep the ' +
      'streak going.',
    tech: ['Angular', 'TypeScript', 'PWA', 'Google Sign-In', 'Cloud Sync'],
    highlights: [
      'Workout & run tracking with a dedicated planner',
      'Habit management with a gamified rewards system',
      'Body metrics and goal tracking',
      'Installable PWA with Google Sign-In and cross-device cloud sync',
    ],
    liveUrl: 'https://kirankumarkr5901.github.io/fit-discipline-app/',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'PES University, Bengaluru',
    degree: 'B.Tech, Computer Science Engineering',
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
