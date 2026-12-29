import Image from "next/image";
import { cn } from "@/lib/utils";
import CardHeadingTitle from "../layout/CardHeadingTitle";
import TryItBadge from "./TryItBadge";

interface BentoCardProps {
  icon: string;
  title: string;
  description: string;
  /** Picture or demo shown beside the text. */
  children: React.ReactNode;
  /** Card edge the media sits flush against. */
  edge?: "top" | "bottom" | "none";
  /** Put the media on the left on wide screens. */
  mediaFirst?: boolean;
  /** Label the card as a working demo. */
  interactive?: boolean;
}

const BentoCard = ({
  icon,
  title,
  description,
  children,
  edge = "bottom",
  mediaFirst = false,
  interactive = false,
}: BentoCardProps) => {
  return (
    <div
      className={cn(
        "surface-card reveal flex overflow-hidden",
        edge === "top" ? "flex-col-reverse justify-end" : "flex-col",
        mediaFirst ? "xl:flex-row-reverse" : "xl:flex-row",
        "xl:justify-between"
      )}
    >
      <div className="flex items-start gap-5 p-6 sm:p-8 md:flex-col xl:flex-1 xl:justify-between xl:p-10.5">
        <Image src={icon} width={56} height={56} alt="" className="card-icon shrink-0" />
        <div>
          <CardHeadingTitle title={title} description={description} />
          {interactive && <TryItBadge />}
        </div>
      </div>

      <div
        className={cn(
          "flex justify-center px-6 xl:w-[330px] xl:shrink-0 xl:px-0",
          mediaFirst ? "xl:pl-8" : "xl:pr-8",
          edge === "bottom" && "mt-auto items-end xl:mt-0 xl:pt-10.5",
          edge === "top" && "items-start xl:pb-10.5",
          edge === "none" && "my-auto items-center pb-8 xl:py-8"
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default BentoCard;
