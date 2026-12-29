import Image from "next/image";
import FeatureCard from "@/components/ui/FeatureCard";
import CashGraph from "../demos/CashGraph";
import SectionHeadingTitle from "../layout/SectionHeadingTitle";

const Features = () => {
  return (
    <section
      id="features"
      className="scroll-mt-24 md:scroll-mt-28 flex flex-col gap-10 md:gap-16"
    >
      <SectionHeadingTitle
        title="Take Control of Your Finances"
        description="Your all-in-one personal finance tracker built to simplify your money life — effortlessly log expenses, stay on top of income, and visualize your financial health in real time."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Synced Transactions"
          description="All your income and expenses in one place"
        >
          <Image
            src="/images/miniflowCards.svg"
            alt="Recent transactions: food, credits and salary"
            width={388}
            height={312}
            className="card-media origin-bottom h-auto w-full max-w-[310px]"
          />
        </FeatureCard>
        <FeatureCard
          title="Cash Overview"
          description="See how your money moves with simple, clear charts."
          interactive
        >
          <CashGraph />
        </FeatureCard>
        <FeatureCard
          title="All In One"
          description="Link all your wallets and accounts to track everything in one app."
          wideOnTablet
        >
          <Image
            src="/images/wallet mobile page ui.svg"
            alt="App screen listing linked crypto wallets"
            width={388}
            height={350}
            className="card-media origin-bottom h-auto w-full max-w-[310px]"
          />
        </FeatureCard>
      </div>
    </section>
  );
};

export default Features;
