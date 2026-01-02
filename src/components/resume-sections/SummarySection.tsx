import { ResumeSectionProps } from "../ResumePreview";

export default function SummarySection({ resumeData }: ResumeSectionProps) {
  const { summary, colorHex } = resumeData;
  if (!summary) return null;

  return (
    <>
      <hr
        className="break-inside-avoid border-2"
        style={{ borderColor: colorHex }}
      />
      <div className="space-y-3">
        <p className="text-lg font-semibold" style={{ color: colorHex }}>
          Professional profile
        </p>
        <div className="text-sm whitespace-pre-line">{summary}</div>
      </div>
    </>
  );
}
