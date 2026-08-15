export interface SkillItem {
  name: string;
  /** Key into TECH_ICONS (tech-icon.data.ts). Falls back to a text badge when absent. */
  iconKey?: string;
}

export interface SkillCategory {
  name: string;
  items: SkillItem[];
}
