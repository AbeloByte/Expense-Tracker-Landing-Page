import Image from "next/image";
import SavingsGoal from "../demos/SavingsGoal";
import SpendingDemo from "../demos/SpendingDemo";
import CardHeadingTitle from "../layout/CardHeadingTitle";
import SectionHeadingTitle from "../layout/SectionHeadingTitle";
import BentoCard from "../ui/BentoCard";
import TryItBadge from "../ui/TryItBadge";

const pictureClass = "card-media origin-bottom h-auto w-full max-w-[309px]";

const SpendWise = () => {
  return (
    <div className="flex flex-col gap-10 md:gap-16">
      <SectionHeadingTitle
        title="Save Smart. Spend Wise."
        description="Your finances, your way — track every expense, build better budgets, and hit your savings goals. With smart tools and simple visuals, managing money has never felt this easy or this rewarding."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {/* Wide Bento */}
        <div className="surface-card reveal flex flex-col gap-6 p-6 sm:p-8 md:col-span-2 md:flex-row md:justify-between xl:p-10.5">
          <div className="flex items-start gap-5 md:max-w-[250px] md:flex-1 md:flex-col md:justify-between">
            <Image
              src="/Icons/ClippathgroupIcon.svg"
              width={56}
              height={56}
              alt=""
              className="card-icon shrink-0"
            />
            <div>
              <CardHeadingTitle
                title="Analysis Through Category"
                description="See where your money goes by category."
              />
              <TryItBadge />
            </div>
          </div>
          <div className="min-w-0 md:flex-1">
            <SpendingDemo />
          </div>
        </div>

        <BentoCard
          icon="/Icons/SoketIcon.svg"
          title="Bank/Wallet Connect"
          description="Link wallets and accounts easily."
        >
          <Image
            src="/images/CryptoExchange.svg"
            alt="App screen connecting a Binance exchange account"
            width={309}
            height={331}
            className={pictureClass}
          />
        </BentoCard>
        <BentoCard
          icon="/Icons/money path.svg"
          title="Saving Plans"
          description="Set goals and watch your savings grow."
          edge="none"
          interactive
        >
          <SavingsGoal />
        </BentoCard>
        <BentoCard
          icon="/Icons/book icon.svg"
          title="Budget Plans"
          description="Create budgets that fit your life."
          mediaFirst
        >
          <Image
            src="/images/Budget plan ui.svg"
            alt="App screen listing monthly budgets and their progress"
            width={310}
            height={331}
            className={pictureClass}
          />
        </BentoCard>
        <BentoCard
          icon="/Icons/security Icon.svg"
          title="Security"
          description="Your data stays safe and private."
          edge="top"
        >
          <Image
            src="/images/finger print.svg"
            alt="App lock screen with fingerprint and passcode options"
            width={309}
            height={259}
            className={`${pictureClass} origin-top`}
          />
        </BentoCard>
      </div>
    </div>
  );
};

export default SpendWise;
