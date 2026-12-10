
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const { scrollY } = useScroll();

  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled && !menuOpen;
  const lightHeader = !isTransparent;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  const isActive = (path: string) => pathname === path;

  const aboutActive =
    pathname.startsWith("/about") || pathname === "/team";

  const closeMenu = () => {
    setMenuOpen(false);
    setAboutOpen(false);
  };

  const linkStyle = (path: string) =>
    `px-3 py-2 text-sm transition-colors duration-200 ${
      isActive(path)
        ? lightHeader
          ? "font-semibold text-[#0B3A4A]"
          : "font-semibold text-white"
        : lightHeader
          ? "font-medium text-[#52666B] hover:text-[#387F91]"
          : "font-medium text-white/80 hover:text-white"
    }`;

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent text-white shadow-none"
          : "bg-[#FAFAF7] text-[#183B42] shadow-[0_2px_12px_rgba(20,50,55,0.04)]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="relative z-10 flex shrink-0 items-center"
        >
          <Image
            src="/vrflogo.png"
            alt="Vital Rights Foundation"
            width={160}
            height={60}
            className={`transition-all duration-300 ${
              isTransparent ? "" : "brightness-0 opacity-80"
            }`}
            style={{ height: "auto" }}
            priority
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 lg:flex">

          <Link href="/" className={linkStyle("/")}>
            Home
          </Link>

          {/* ABOUT DROPDOWN */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={`flex items-center gap-1.5 px-3 py-2 text-sm transition-colors duration-200 ${
                aboutActive
                  ? lightHeader
                    ? "font-semibold text-[#0B3A4A]"
                    : "font-semibold text-white"
                  : lightHeader
                    ? "font-medium text-[#52666B] hover:text-[#387F91]"
                    : "font-medium text-white/80 hover:text-white"
              }`}
            >
              About Us

              <ChevronDown
                size={15}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </button>

            {/* DESKTOP SUBMENU */}
            <div className="invisible absolute left-0 top-full w-56 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-xl bg-white p-2 shadow-[0_12px_40px_rgba(20,50,55,0.12)] ring-1 ring-[#E6ECE9]">

                <Link
                  href="/about"
                  className={`block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-[#F1F5F2] ${
                    isActive("/about")
                      ? "font-semibold text-[#387F91]"
                      : "text-[#40565B]"
                  }`}
                >
                  Our Story
                </Link>

                <Link
                  href="/team"
                  className={`block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-[#F1F5F2] ${
                    isActive("/team")
                      ? "font-semibold text-[#387F91]"
                      : "text-[#40565B]"
                  }`}
                >
                  Our Team / Partners
                </Link>

              </div>
            </div>
          </div>

          <Link href="/programms" className={linkStyle("/programms")}>
            What We Do
          </Link>

          <Link href="/resources" className={linkStyle("/resources")}>
            Resources
          </Link>

          <Link href="/donations" className={linkStyle("/donations")}>
            Support Us
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="hidden items-center justify-center rounded-full bg-[#0B3A4A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#245A64] lg:inline-flex"
        >
          Contact Us
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setAboutOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden ${
            lightHeader
              ? "text-[#0B3A4A]"
              : "text-white"
          }`}
        >
          {menuOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`absolute left-0 right-0 top-full bg-[#FAFAF7] px-5 pb-6 shadow-[0_18px_30px_rgba(20,50,55,0.10)] transition-all duration-200 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1">

          <Link
            href="/"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className={linkStyle("/")}
          >
            Home
          </Link>

          {/* ABOUT MOBILE */}
          <div>
            <button
              type="button"
              onClick={() => setAboutOpen(!aboutOpen)}
              aria-expanded={aboutOpen}
              className={`flex w-full items-center justify-between px-3 py-3 text-left text-sm transition-colors duration-200 ${
                aboutActive
                  ? "font-semibold text-[#0B3A4A]"
                  : "font-medium text-[#52666B] hover:text-[#387F91]"
              }`}
            >
              About Us

              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  aboutOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* MOBILE SUBMENU */}
            <div
              className={`grid transition-all duration-200 ${
                aboutOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="ml-5 mt-1 flex flex-col gap-1 pl-3">

                  <Link
                    href="/about"
                    tabIndex={menuOpen && aboutOpen ? 0 : -1}
                    onClick={closeMenu}
                    className={`px-3 py-2 text-sm transition-colors hover:text-[#387F91] ${
                      isActive("/about")
                        ? "font-semibold text-[#0B3A4A]"
                        : "text-[#718287]"
                    }`}
                  >
                    Our Story
                  </Link>

                  <Link
                    href="/team"
                    tabIndex={menuOpen && aboutOpen ? 0 : -1}
                    onClick={closeMenu}
                    className={`px-3 py-2 text-sm transition-colors hover:text-[#387F91] ${
                      isActive("/team")
                        ? "font-semibold text-[#0B3A4A]"
                        : "text-[#718287]"
                    }`}
                  >
                    Our Team / Partners
                  </Link>

                </div>
              </div>
            </div>
          </div>

          <Link
            href="/programms"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className={linkStyle("/programms")}
          >
            What We Do
          </Link>

          <Link
            href="/resources"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className={linkStyle("/resources")}
          >
            Resources
          </Link>

          <Link
            href="/donations"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className={linkStyle("/donations")}
          >
            Support Us
          </Link>

          {/* CONTACT CTA */}
          <Link
            href="/contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
            className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-[#0B3A4A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#245A64]"
          >
            Contact Us
          </Link>

        </nav>
      </div>
    </header>
  );
}
