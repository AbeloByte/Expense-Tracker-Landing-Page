import Image from "next/image";
import { MdDownloadForOffline } from "react-icons/md";
import { FaApple } from "react-icons/fa";

interface StoreBadgeProps {
  icon: React.ReactNode;
  store: string;
}

// Not a link yet: the app has no store pages. Turn it into one when it does.
const StoreBadge = ({ icon, store }: StoreBadgeProps) => (
  <div className="flex w-[180px] items-center gap-3 bg-foreground border-4 border-white rounded-[40px] px-6 py-2 lg:w-[190px]">
    {icon}
    <div className="flex flex-col gap-0.5 text-left leading-none">
      <p className="text-[11px] text-gray-300">Coming soon on</p>
      <p className="font-(family-name:--font-heading) text-white text-sm font-semibold">
        {store}
      </p>
    </div>
  </div>
);

const CTA = () => {
  return (
    <section
      id="download"
      className="hero-container bottom-section-dot scroll-mt-10 md:scroll-mt-0 bg-center bg-no-repeat rounded-[50px] bg-white shadow-[0_18px_40px_#1C3A2A14]"
    >
      <div className="hero-shadow-bg overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          {/* Left Content: its left edge follows .container at every width */}
          <div className="flex shrink-0 flex-col gap-6 px-4 py-12 text-center sm:px-6 md:gap-8 md:py-16 md:pr-0 md:text-left lg:pl-10 xl:pl-[max(2.5rem,calc(50%-606px))]">
            <p className="text-lg lg:text-xl font-medium">
              Ready to make every birr count?
            </p>

            <h2 className="flex flex-col gap-2 text-[40px] lg:text-5xl leading-none font-bold">
              <span className="flex gap-4 lg:gap-7 items-center justify-center md:justify-start">
                Download
                <MdDownloadForOffline size={40} aria-hidden />
              </span>
              <span>Mobile App</span>
            </h2>

            {/* Store badges */}
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row md:justify-start lg:gap-5">
              <StoreBadge
                icon={<FaApple color="white" size={23} aria-hidden />}
                store="App Store"
              />
              <StoreBadge
                icon={
                  <Image
                    src="/Icons/playStore.svg"
                    alt=""
                    width={23}
                    height={23}
                    className="size-[23px]"
                  />
                }
                store="Google Play"
              />
            </div>

            <p>Download and watch your spending get smarter.</p>
          </div>

          {/* Right Image: flush with the section edge, where the arm is cropped */}
          <Image
            src="/images/mobile-in-hand.webp"
            alt="Hand holding a phone running the Expense Scout app"
            width={1696}
            height={1184}
            sizes="(max-width: 767px) 100vw, (max-width: 1391px) 60vw, 760px"
            className="ml-auto h-auto w-full max-w-[560px] self-end md:w-auto md:min-w-0 md:flex-1 md:max-w-[760px]"
          />
        </div>
      </div>
    </section>
  );
};

export default CTA;
