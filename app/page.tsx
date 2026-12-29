import Features from "@/components/sections/Features";
import HeroSection from "@/components/sections/HeroSection";
import SpendWise from "@/components/sections/SpendWise";
import Confidentiality from "@/components/sections/Confidentiality";
import Testimonial from "@/components/sections/Testimonial";
import CTA from "@/components/sections/CTA";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className=" ">
      <Header />
      <HeroSection />
      {/* highlight section */}
      <div className="py-16 ">
        <p className="text-center font-medium">
          Launching soon in Ethiopia
        </p>
      </div>
      <div className="w-full h-px bg-linear-to-r from-transparent via-[#BFD3C7] to-transparent mb-16" />

      <main className="container flex flex-col gap-16 ">
        <Features />
        <SpendWise />
        <div className="w-full h-px bg-linear-to-r from-transparent via-[#BFD3C7] to-transparent " />
        <Confidentiality />
        <div className="w-full h-px bg-linear-to-r from-transparent via-[#BFD3C7] to-transparent " />
      </main>
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  );
}
