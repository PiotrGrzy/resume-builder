import { ResumeSectionProps } from "../ResumePreview";
import { formatDate } from "date-fns";

export default function EducationSection({ resumeData }: ResumeSectionProps) {
  const { educations, colorHex } = resumeData;

  const notEmptyEducation = educations?.filter(
    (edu) => Object.values(edu).filter(Boolean).length > 0,
  );

  if (!notEmptyEducation || notEmptyEducation.length === 0) return null;

  return (
    <>
      <hr
        className="break-inside-avoid border-2"
        style={{ borderColor: colorHex }}
      />
      <div className="space-y-3">
        <p className="text-lg font-semibold" style={{ color: colorHex }}>
          Education
        </p>
        {notEmptyEducation.map((edu, index) => (
          <div key={index} className="break-inside-avoid space-y-1">
            <div
              className="flex items-center justify-center text-sm font-semibold"
              style={{ color: colorHex }}
            >
              <span>{edu.degree}</span>
              {edu.startDate && (
                <span>
                  {edu.startDate &&
                    `${formatDate(edu.startDate, "MM/yyyy")} ${edu.endDate ? `- ${formatDate(edu.endDate, "MM/yyy")}` : ""}`}
                </span>
              )}
            </div>
            <p className="text-xs font-semibold">{edu.school}</p>
          </div>
        ))}
      </div>
    </>
  );
}
