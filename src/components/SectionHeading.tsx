interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  headingId?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  headingId,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass} gap-4`}>
      {eyebrow && (
        <span
          className={`text-sm font-semibold uppercase tracking-widest ${
            light ? "text-earth-300" : "text-earth-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        id={headingId}
        className={`max-w-2xl text-3xl font-semibold sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-forest-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-lg ${light ? "text-forest-100" : "text-forest-700"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
