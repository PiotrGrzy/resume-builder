interface BaseFormContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function BaseFormContainer({
  children,
  title,
  subtitle,
}: BaseFormContainerProps) {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="space-y-1.5 text-center">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="text-muted-foreground text-sm">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
