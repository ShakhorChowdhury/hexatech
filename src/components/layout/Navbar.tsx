"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navLinks = [
  { href: "/Home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/hire", label: "Hire Us" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-background text-(--text)"
    >
      <div className="relative mx-auto flex min-h-24 xl:max-w-335 2xl:max-w-400 items-center justify-between px-2 md:px-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className="h-12 w-12 bg-[image:var(--logo)] bg-contain bg-center bg-no-repeat"
            aria-hidden
          />
          <span className="font-logo text-2xl md:text-3xl lg:text-4xl font-medium tracking-wide text-foreground">
            HEXATECH
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-8 pr-4">
            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={link.href}
                  className="text-lg font-manrope font-medium transition-colors hover:text-(--cta-bg)"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/contact"
              className="whitespace-nowrap rounded-md bg-primary hover:bg-primary-hover px-8 py-2 text-[18px] font-inter font-normal text-white transition"
            >
              Contact
            </Link>
          </motion.div>

          <ThemeToggle />
        </div>

        {/* Mobile Hamburger */}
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

      {/* Divider */}
      <div className="block lg:hidden absolute left-1/2 -translate-x-1/2 w-[60%] h-0.5 bg-linear-to-r from-[#2563EB]/5 via-[#000000]/5 to-[#2563EB]/5" />
      <div className="hidden lg:block lg:absolute lg:left-1/2 lg:-translate-x-1/2 w-[80%] h-px bg-linear-to-r from-[#2563EB]/2 via-[#000000]/5 to-[#2563EB]/2" />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="absolute top-0 right-0 z-50 h-screen max-h-[50vh] w-[60%] flex flex-col items-start gap-8 overflow-y-auto rounded-l-3xl bg-background px-6 pb-8 pt-20 shadow-xl lg:hidden"
          >
            {/* Close */}
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute right-6 top-5 text-3xl text-[#2563EB]"
            >
              ×
            </button>

            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-manrope font-medium transition-colors hover:text-(--cta-bg)"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-lg bg-(--cta-bg) px-4 py-2 text-lg font-medium text-white transition"
              >
                Contact
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;