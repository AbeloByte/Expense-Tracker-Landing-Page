import { MousePointerClick } from "lucide-react";

/** Marks a card whose contents are a working demo. */
const TryItBadge = () => (
  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#DCEBE3] px-3 py-1 text-xs font-medium">
    <MousePointerClick size={13} aria-hidden /> Try it
  </span>
);

export default TryItBadge;
