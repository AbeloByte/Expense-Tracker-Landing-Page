interface TrustCardProps {
  headingTitle: string;
  trustDescription: string;
  image: string;
  furtherClass: string;
}
import Image from "next/image";

const TrustCard = ({
  image,
  headingTitle,
  trustDescription,
  furtherClass,
}: TrustCardProps) => {
  return (
    <div className="group reveal w-full max-w-[563px] mx-auto sm:mx-0 flex flex-col gap-5 ">
      <div className="flex flex-col justify-between  items-center sm:items-start">
        <Image src={image} width={56} height={56} alt="" className="card-icon" />
      </div>
      <div className="flex flex-col text-center gap-2 sm:text-left">
        <p className="text-xl font-bold ">{headingTitle}</p>
        <p className={`text-base text-foreground-muted ${furtherClass}`}>
          {trustDescription}
        </p>
      </div>
    </div>
  );
};

export default TrustCard;
