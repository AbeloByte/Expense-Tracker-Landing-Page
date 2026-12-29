"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Testimonials" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The menu is hidden from md up, so an open one must not keep the page inert.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && menuRef.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const openMenu = () => {
    menuRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 transition-[padding] duration-300 motion-reduce:transition-none",
        scrolled ? "pt-3" : "pt-8"
      )}
    >
      <div className="container">
        <div
          className={cn(
            "pointer-events-auto w-full bg-white rounded-full border border-[#DEE5ED] flex items-center justify-between h-16 md:h-[72px] px-4 md:px-6 transition-shadow duration-300",
            scrolled && "shadow-[0_8px_30px_#8C96A933]"
          )}
        >
          <Link href="#top" className="flex gap-2 items-center rounded-full">
            <Image src="/images/Logo.png" alt="" width={38} height={38} />
            <span className="font-semibold text-lg md:text-[20px]">
              Expense Scout
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="hidden md:flex flex-1 justify-center gap-5 items-center font-medium text-foreground-secondary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="lg" className="hidden md:inline-flex">
            <Link href="#download">Get the App</Link>
          </Button>

          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={openMenu}
            className="md:hidden p-2.5 rounded-full cursor-pointer transition active:scale-90 hover:bg-gray-100"
          >
            <HiMenu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile menu. A modal <dialog> handles Escape and keeps focus inside. */}
      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
        className="pointer-events-auto m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] translate-x-full bg-white shadow-lg transition-[translate,display,overlay] transition-discrete duration-300 open:translate-x-0 starting:open:translate-x-full motion-reduce:transition-none backdrop:bg-black/40 md:hidden"
      >
        <div className="flex h-full flex-col gap-6 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image src="/images/Logo.png" alt="" width={30} height={30} />
              <span className="font-semibold">Expense Scout</span>
            </div>
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="p-2.5 -mr-2.5 rounded-full cursor-pointer transition active:scale-90 hover:bg-gray-100"
            >
              <HiX size={20} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-3 text-lg font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="lg" className="mt-auto w-full">
            <Link href="#download" onClick={closeMenu}>
              Get the App
            </Link>
          </Button>
        </div>
      </dialog>
    </header>
  );
};

export default Header;
