interface SectionHeadingTitleProps {
  title: string;
  description: string;
}

const SectionHeadingTitle = ({
  title,
  description,
}: SectionHeadingTitleProps) => {
  return (
    <div>
      {" "}
      {/* Heading Content */}
      <div className="reveal max-w-4xl">
        <div className="flex flex-col gap-3 md:gap-4">
          <h2 className="font-bold text-[28px] md:text-[38px] leading-tight">{title}</h2>
          <p className="text-base md:text-[17px] max-w-[847px] text-foreground-muted">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SectionHeadingTitle;
