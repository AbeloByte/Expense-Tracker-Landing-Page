import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowDown } from "lucide-react";
import { CiCircleInfo } from "react-icons/ci";
import Image from "next/image";
const HeroSection = () => {
  return (
    <div className="lg:pt-4">
      <div>
        <div className="hero-container  bg-[url(/images/herodots.png)] bg-center bg-no-repeat inset-ring-2 inset-ring-white rounded-b-[50px] lg:rounded-[50px]    bg-white shadow-[0_18px_40px_#1C3A2A14]">
          <div className="text-center pt-[136px] md:pt-[174px] lg:pt-[158px] flex flex-col gap-8 mx-auto">
            {/* Hero Section Heading Texts */}
            <div className="flex flex-col gap-5">
              {/* label text */}
              <div>
                <div className="w-2xs inline-flex items-center  gap-3 bg-gray-100 border border-gray-200 rounded-full px-1.5 py-2 inset-shadow-sm ring-4 ring-white">
                  {/* Left "Beta" label */}
                  <span className="bg-primary text-white text-sm font-semibold pl-2 pr-4 py-1.5 rounded-full">
                    Beta
                  </span>

                  {/* Text and arrow */}
                  <span className="text-gray-800 font-medium text-base flex items-center gap-1">
                    Make Every Birr Count
                  </span>
                </div>
              </div>

              <div className="">
                <h1 className="text-[34px] sm:text-[42px] lg:text-[52px] font-semibold px-4 sm:px-10 lg:px-25 text-center text-balance leading-[1.2]">
                  Master Every Penny. Simplify Your Spending.
                </h1>
              </div>
              <div className="">
                <p className="mx-auto text-center max-w-[639px] px-4 md:px-0 md:text-[17px] text-foreground-muted">
                  Track every birr, budget smarter, and reach your goals—whether
                  you’re at home, at work, or on the move.
                </p>
              </div>
            </div>

            {/* Hero Section Button */}
            <div className="flex flex-col gap-4 mb-10 md:mb-16">
              <div>
                <Button asChild size="lg" className="has-[>svg]:px-5">
                  <Link href="#download" className="group">
                    Download App!
                    <ArrowDown
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-y-1"
                    />
                  </Link>
                </Button>
              </div>

              <div className="">
                <span>
                  <CiCircleInfo className="inline-block mr-1" />A Free Plan is
                  Available full access
                </span>
              </div>
            </div>
          </div>

          {/* Hero Section Image */}
          <div className="hero-shadow-bg overflow-hidden">
            <Image
              src="/images/hero-phones.webp"
              alt="Expense Scout app screens showing balance, spending chart and activity"
              width={2664}
              height={650}
              priority
              sizes="(max-width: 639px) 190vw, (max-width: 1391px) 100vw, 1360px"
              className="h-auto max-w-none w-[190%] -ml-[45%] sm:w-full sm:ml-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
