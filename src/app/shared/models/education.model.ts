export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  /** Public link to the certificate itself. Omit to render the card without a link. */
  url?: string;
}

export interface Achievement {
  title: string;
  detail: string;
}
