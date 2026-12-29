import { cn } from "@/lib/utils";
import HeadingTitle from "../layout/CardHeadingTitle";
import TryItBadge from "./TryItBadge";

interface FeatureCardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  /** Span the full row on tablets, where the grid has two columns. */
  wideOnTablet?: boolean;
  /** Label the card as a working demo. */
  interactive?: boolean;
}

const FeatureCard = ({
  title,
  description,
  children,
  wideOnTablet = false,
  interactive = false,
}: FeatureCardProps) => {
  return (
    <div
      className={cn(
        "surface-card reveal flex flex-col gap-6 overflow-hidden pt-8 px-6 sm:px-8 xl:px-10",
        wideOnTablet &&
          "md:max-lg:col-span-2 md:max-lg:flex-row md:max-lg:justify-between"
      )}
    >
      <div>
        <HeadingTitle title={title} description={description} />
        {interactive && <TryItBadge />}
      </div>
      <div className="mt-auto flex items-center justify-center">{children}</div>
    </div>
  );
};

export default FeatureCard;
