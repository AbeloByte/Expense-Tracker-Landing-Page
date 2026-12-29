import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
interface TestimonialCardProps {
  image?: string;
  description?: string;
  fullname?: string;
  position?: string;
  furtherClass?: string;
}
const TestimonialCard = ({
  image,
  description,
  fullname,
  position,
  furtherClass,
}: TestimonialCardProps) => {
  return (
    <div
      className={cn(
        "h-full px-6 rounded-[32px] sm:rounded-[44px] border bg-card border-[#D5E4DB] py-6 md:min-h-[380px] flex flex-col justify-between transition-colors duration-300 hover:border-[#9FCBB0]",
        furtherClass
      )}
    >
      <div className="flex flex-col gap-4">
        <Avatar className="w-24 h-24 md:w-32 md:h-32">
          <AvatarImage src={image} alt={fullname} />
          <AvatarFallback>{fullname?.charAt(0)}</AvatarFallback>
        </Avatar>

        <p className="text-black text-base font-medium">{description}</p>
      </div>

      <div className="mt-4">
        <p className="script-font text-[26px]">{fullname}</p>
        <p className="text-foreground-muted text-sm">{position}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
