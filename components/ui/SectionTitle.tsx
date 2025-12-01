"use client";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionTitle = ({ title, subtitle, className = "" }: SectionTitleProps) => {
  const words = title.split(" ");
  const firstWord = words[0];
  const middleWords = words.slice(1, -1).join(" ");
  const lastWord = words.length > 1 ? words[words.length - 1] : "";

  return (
    <div className={className}>
      {subtitle && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-2" style={{ fontFamily: "var(--font-body)" }}>
          {subtitle}
        </p>
      )}
      <h2 className="section-title-styled">
        <span className="first-word">{firstWord}</span>
        {middleWords && <span className="text-navy"> {middleWords}</span>}
        {lastWord && <span className="last-word"> {lastWord}</span>}
      </h2>
    </div>
  );
};

export default SectionTitle;

