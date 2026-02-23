"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navLinks = [
  { href: "/services", label: "Service" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-background text-(--text) ">
      <div className="relative mx-auto flex min-h-24 max-w-400 items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center font-mono text-2xl md:text-3xl lg:text-4xl font-medium tracking-wide text-foreground"
        >
          <Image
            src="/icons/logo-light.png"
            alt="Hexatech Logo"
            width={512}
            height={512}
            className="h-14 w-12 mr-2 inline-block dark:hidden"
          />
          <Image
            src="/icons/logo-dark.png"
            alt="Hexatech Logo"
            width={512}
            height={512}
            className="h-14 w-12 mr-2 hidden dark:inline-block"
          />
          <p>HEXATECH</p>
        </Link>

        {/* Desktop CTA and Nav */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-8 pr-4   ">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center text-lg font-inter font-medium transition-colors hover:text-(--cta-bg)"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-md bg-primary hover:bg-primary-hover px-8 py-2 text-[18px] font-inter font-normal text-white transition hover:opacity-90"
          >
            Contact
          </Link>
          <ThemeToggle />
        </div>

        {/* Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          {!menuOpen && (
            <button
              onClick={() => setMenuOpen(true)}
              className="flex flex-col gap-1.5 p-2"
              aria-label="Open menu"
            >
              <span className="h-0.75 w-6 rounded bg-[#2563EB]" />
              <span className="h-0.75 w-6 rounded bg-[#2563EB]" />
              <span className="h-0.75 w-6 rounded bg-[#2563EB]" />
            </button>
          )}
        </div>
      </div>

      <div className="block lg:hidden absolute left-1/2 -translate-x-1/2 w-[60%] h-0.5 bg-linear-to-r from-[#2563EB]/5 via-[#000000]/5 to-[#2563EB]/5" />
      <div className="hidden lg:block lg:absolute lg:left-1/2 lg:-translate-x-1/2 w-[80%] h-px bg-linear-to-r from-[#2563EB]/2 via-[#000000]/5 to-[#2563EB]/2" />

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-0 right-0 z-50 h-screen max-h-[50vh] w-[60%] flex flex-col items-start gap-8 overflow-y-auto rounded-l-3xl bg-background px-6 pb-8 pt-20 shadow-xl lg:hidden">
          {/* Close */}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="absolute right-6 top-5 text-3xl text-[#2563EB]"
          >
            ×
          </button>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center  gap-6 text-lg font-inter font-medium transition-colors hover:text-(--cta-bg)"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-lg bg-(--cta-bg) px-4 py-2 text-lg font-medium text-white transition hover:opacity-90"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
