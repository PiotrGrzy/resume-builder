import { Button } from "@/components/ui/button";
import { Circle, LucideProps, Square, Squircle } from "lucide-react";

interface BorderStyleButtonProps {
  borderStyle: string | undefined;
  onChange: (borderStyle: string) => void;
}

export const BorderStyles = {
  SQUARE: "square",
  CIRCLE: "circle",
  SQUIRCLE: "squircle",
};

const borderStyles = Object.values(BorderStyles);

export default function BorderStyleButton({
  borderStyle,
  onChange,
}: BorderStyleButtonProps) {
  const handleClick = () => {
    const currentIndex = borderStyle ? borderStyles.indexOf(borderStyle) : 0;
    const nextIndex = (currentIndex + 1) % borderStyles.length;
    onChange(borderStyles[nextIndex]);
  };

  const renderIcon = () => {
    if (borderStyle === BorderStyles.SQUARE)
      return <Square className="size-5" />;
    if (borderStyle === BorderStyles.CIRCLE)
      return <Circle className="size-5" />;
    return <Squircle className="size-5" />;
  };

  return (
    <Button
      variant="outline"
      size="icon"
      title="Change resume border style"
      onClick={handleClick}
    >
      {renderIcon()}
    </Button>
  );
}
