import { ResumeData } from "@/lib/validation";
import { cn } from "@/lib/utils";
import useDimensions from "@/hooks/useDimensions";
import { useRef } from "react";
import PersonalInfoHeader from "./resume-sections/PersonalInfoHeader";
import SummarySection from "./resume-sections/SummarySection";
import WorkExperienceSection from "./resume-sections/WorkExperienceSection";
import EducationSection from "./resume-sections/EducationSection";
import SkillsSection from "./resume-sections/SkillsSection";

interface ResumePreviewProps {
  resumeData: ResumeData;
  className?: string;
}

export interface ResumeSectionProps {
  resumeData: ResumeData;
}

export default function ResumePreview({
  resumeData,
  className,
}: ResumePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width } = useDimensions(containerRef as React.RefObject<HTMLElement>);

  return (
    <div
      className={cn(
        "aspect-[210/297] h-fit w-full bg-white text-black",
        className,
      )}
      ref={containerRef}
    >
      <div
        style={{ zoom: (1 / 794) * width }}
        className={cn("space-y-6", !width && "invisible")}
      >
        <pre>{JSON.stringify(resumeData, null, 2)}</pre>
        <PersonalInfoHeader resumeData={resumeData} />
        <SummarySection resumeData={resumeData} />
        <WorkExperienceSection resumeData={resumeData} />
        <EducationSection resumeData={resumeData} />
        <SkillsSection resumeData={resumeData} />
      </div>
    </div>
  );
}
