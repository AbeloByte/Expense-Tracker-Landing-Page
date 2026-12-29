import React from "react";

interface HeadingTitleProps {
  title: string;
  description?: string;
  className?: string;
}

const CardHeadingTitle = ({
  title,
  description,
  className,
}: HeadingTitleProps) => {
  return (
    <div className={className}>
      <div className="font-bold">
        <h2 className="text-xl md:text-2xl">{title}</h2>
      </div>
      {description && <p className="mt-1 text-[15px] text-foreground-muted">{description}</p>}
    </div>
  );
};

export default CardHeadingTitle;
