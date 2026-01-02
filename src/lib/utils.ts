import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ResumeServerData } from "./types";
import { ResumeData } from "./validation";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function fileReplacer(key:  unknown, value: unknown) {
  if (value instanceof File) {
    return {
     name: value.name,
     type: value.type,
     size: value.size,
     lastModified: value.lastModified,
    };
  }
  return value;
}

export function mapToResumeValues(data: ResumeServerData): ResumeData {
  return {
    id: data.id,
    title: data.title || undefined,
    description: data.description || undefined,
    photo: data.photoUrl || undefined,
    firstName: data.firstName || undefined,
    lastName: data.lastName || undefined,
    jobTitle: data.jobTitle || undefined,
    city: data.city || undefined,
    country: data.country || undefined,
    phone: data.phone || undefined,
    email: data.email || undefined,
    workExperiences: data.workExperiences.map(workExperience => ({
      position: workExperience.position || undefined,
      company: workExperience.company || undefined,
      description: workExperience.description || undefined,
      startDate: workExperience.startDate?.toISOString().split("T")[0] || undefined,
      endDate: workExperience.endDate?.toISOString().split("T")[0] || undefined,
    })),
    educations: data.educations.map(education => ({
      school: education.school || undefined,
      degree: education.degree || undefined,
      startDate: education.startDate?.toISOString().split("T")[0] || undefined,
      endDate: education.endDate?.toISOString().split("T")[0] || undefined,
    })),
    skills: data.skills,
    summary: data.summary || undefined,
    borderStyle: data.borderStyle,
    colorHex: data.colorHex ,
  };
}