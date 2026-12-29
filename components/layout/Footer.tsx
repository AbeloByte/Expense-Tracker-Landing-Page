import Image from "next/image";
import Link from "next/link";
import { RiInstagramFill } from "react-icons/ri";
import { IoLogoWhatsapp } from "react-icons/io";
import { SiLinkedin } from "react-icons/si";
import { FaFacebook, FaTelegram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

// No accounts yet: swap the <span> below for a link once these have URLs.
const socials = [
  { name: "Instagram", Icon: RiInstagramFill },
  { name: "WhatsApp", Icon: IoLogoWhatsapp },
  { name: "Telegram", Icon: FaTelegram },
  { name: "LinkedIn", Icon: SiLinkedin },
  { name: "Facebook", Icon: FaFacebook },
  { name: "X", Icon: BsTwitterX },
];

const linkClass = "nav-link justify-self-start hover:text-primary";

const Footer = () => {
  return (
    <footer className="container pt-10">
      <div className="grid grid-cols-1 gap-12 justify-items-center md:grid-cols-3 md:gap-8 md:mt-20 lg:mt-40 mb-12 md:mb-16">
        <div className="flex flex-col items-center gap-8">
          <h2 className="text-lg">Links</h2>
          <div className="grid grid-cols-2 items-center gap-x-6 gap-y-2">
            <Link href="#features" className={linkClass}>
              Features
            </Link>
            <Link href="#testimonials" className={linkClass}>
              Testimonials
            </Link>
            <span className="text-foreground-muted">Terms (soon)</span>
            <span className="text-foreground-muted">Privacy (soon)</span>
          </div>
        </div>

        <div>
          <div className="flex flex-col items-center gap-4 mb-4">
            <Image
              src="/Icons/Logomark.svg"
              alt=""
              width={64}
              height={64}
              className="size-16"
            />
            <h2 className="text-center">Expense Scout</h2>
          </div>
          <p className="text-center max-w-[300px]">
            Track every birr, budget smarter, and reach your goals.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <h2 className="text-lg text-center">Social Networks</h2>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-6 mt-4 md:mt-8 text-foreground-muted">
            {socials.map(({ name, Icon }) => (
              <li key={name} title={`${name} (coming soon)`}>
                <Icon size={20} aria-hidden />
                <span className="sr-only">{name} (coming soon)</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-foreground-muted">Coming soon</p>
        </div>
      </div>

      <p className="text-center my-6">
        <span className="font-semibold">©Out-Source</span>, All rights reserved
        2025
      </p>
    </footer>
  );
};

export default Footer;
