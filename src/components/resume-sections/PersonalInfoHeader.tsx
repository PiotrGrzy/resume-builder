import Image from "next/image";
import { useEffect, useState } from "react";
import { ResumeSectionProps } from "../ResumePreview";
import { BorderStyles } from "@/app/(main)/editor/BorderStyleButton";

export default function PersonalInfoHeader({ resumeData }: ResumeSectionProps) {
  const {
    firstName,
    lastName,
    email,
    phone,
    city,
    country,
    jobTitle,
    photo,
    colorHex,
    borderStyle,
  } = resumeData;
  const [photoSrc, setPhotoSrc] = useState(photo instanceof File ? "" : photo);

  useEffect(() => {
    const objectUrl = photo instanceof File ? URL.createObjectURL(photo) : "";
    if (objectUrl) {
      setPhotoSrc(objectUrl);
    }
    if (photo === null) {
      setPhotoSrc("");
    }
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [photo]);

  return (
    <div className="flex items-center space-x-6 p-6">
      {photoSrc && (
        <Image
          src={photoSrc}
          alt="Author photo"
          width={100}
          height={100}
          className="aspect-square object-cover"
          style={{
            borderRadius:
              borderStyle === BorderStyles.SQUARE
                ? "0"
                : borderStyle === BorderStyles.CIRCLE
                  ? "9999px"
                  : "10%",
          }}
        />
      )}
      <div className="space-y-2">
        <p className="text-3xl font-bold" style={{ color: colorHex }}>
          {firstName} {lastName}
        </p>
        <p className="font-medium" style={{ color: colorHex }}>
          {jobTitle}
        </p>
        <p className="text-xs text-gray-500">
          {city}
          {city && country ? ", " : ""}
          {country}
          {(city || country) && (phone || email) ? " • " : ""}
          {phone}
          {phone && email ? " • " : ""}
          {email}
        </p>
      </div>
    </div>
  );
}
