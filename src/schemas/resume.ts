import { z } from 'zod';

/**
 * CV data contract. Keep this file in sync with the schema in the separate
 * my-cv-api repository (src/schema.ts).
 */

export const resumeUrlSchema = z.union([z.url(), z.literal('')]);

export const resumeBasicsSchema = z.strictObject({
  name: z.string(),
  label: z.string(),
  image: resumeUrlSchema,
  email: z.email(),
  phone: z.string(),
  address: z.string(),
  locationLink: resumeUrlSchema,
  linkedin: resumeUrlSchema,
  github: resumeUrlSchema,
});

export const resumeEducationSchema = z.strictObject({
  id: z.number().int(),
  institution: z.string(),
  area: z.string(),
  studyType: z.string(),
  startDate: z.string(),
  endDate: z.string(),
});

export const resumeExperienceSchema = z.strictObject({
  id: z.number().int(),
  company: z.string(),
  position: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  summary: z.string(),
  location: z.string(),
});

export const resumeSkillSchema = z.string();

export const resumeProjectSchema = z.strictObject({
  id: z.number().int(),
  name: z.string(),
  description: z.string(),
  projectUrl: resumeUrlSchema,
  imageSrc: resumeUrlSchema,
  online: z.boolean(),
});

export const resumeLanguageSchema = z.strictObject({
  id: z.number().int(),
  name: z.string(),
  level: z.string(),
});

export const resumeDataSchema = z.strictObject({
  basics: resumeBasicsSchema,
  education: z.array(resumeEducationSchema),
  work: z.array(resumeExperienceSchema),
  skills: z.array(resumeSkillSchema),
  projects: z.array(resumeProjectSchema),
  lang: z.array(resumeLanguageSchema),
});

export type ResumeBasics = z.infer<typeof resumeBasicsSchema>;
export type ResumeEducation = z.infer<typeof resumeEducationSchema>;
export type ResumeExperience = z.infer<typeof resumeExperienceSchema>;
export type ResumeSkill = z.infer<typeof resumeSkillSchema>;
export type ResumeProject = z.infer<typeof resumeProjectSchema>;
export type ResumeLanguage = z.infer<typeof resumeLanguageSchema>;
export type ResumeData = z.infer<typeof resumeDataSchema>;
