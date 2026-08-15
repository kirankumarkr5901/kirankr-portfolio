export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string; // "Present" for the current role
  /** Each bullet is already phrased in XYZ form: "Accomplished X, as measured by Y, by doing Z." */
  bullets: string[];
}
