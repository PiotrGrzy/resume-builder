import { z } from "zod";

const optionalString = z.string().trim().optional().or(z.literal(""));

export const generalInfoSchema = z.object({
  title: optionalString,
  description: optionalString,
});

export type GeneralInfo = z.infer<typeof generalInfoSchema>;

export const personalInfoSchema = z.object({
  photo: z
    .custom<File | undefined>()
    .refine((file) => !file || (file instanceof File && file.type.startsWith("image/")), {
      message: "Photo must be an image file",
    })
    .refine((file) => !file || file.size <= 1024 * 1024 * 4, {
      message: "Photo must be less than 4MB",
    }),
  firstName: optionalString,
  lastName: optionalString,
  jobTitle: optionalString,
  city: optionalString,
  country: optionalString,
  phone: optionalString,
  email: optionalString,
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;

export const workExperienceSchema = z.object({
  workExperiences: z.array(z.object({
    company: optionalString,
    position: optionalString,
    startDate: optionalString,
    endDate: optionalString,
    description: optionalString,
  })).optional(),
});

export type WorkExperience = z.infer<typeof workExperienceSchema>;


export const educationSchema = z.object({
  educations: z.array(z.object({
    school: optionalString,
    degree: optionalString,
    startDate: optionalString,
    endDate: optionalString,
  })).optional(),
});

export type Education = z.infer<typeof educationSchema>;

export const skillsSchema = z.object({
  skills: z.array(z.string().trim()).optional(),
});

export type Skills = z.infer<typeof skillsSchema>;

export const summarySchema = z.object({
  summary: optionalString,
});

export type Summary = z.infer<typeof summarySchema>;

export const resumeSchema = z.object({
  ...generalInfoSchema.shape,
  ...personalInfoSchema.shape,
  ...workExperienceSchema.shape,
  ...educationSchema.shape,
  ...skillsSchema.shape,
  ...summarySchema.shape,
  colorHex: optionalString,
  borderStyle: optionalString,
});

// we ara omitting photo type to adjust it with string(photo url) and null(deleted photo) values
// which we later will get from backend after upload
export type ResumeData = Omit<z.infer<typeof resumeSchema>, "photo"> & {
  id?: string;
  photo?: File | string | null;
};

export const generateSummarySchema = z.object({
  jobTitle: optionalString,
  ...workExperienceSchema.shape,
  ...educationSchema.shape,
  ...skillsSchema.shape,
});

export type GenerateSummaryInput = z.infer<typeof generateSummarySchema>;

