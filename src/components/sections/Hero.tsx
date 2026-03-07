"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // fixed easing
    },
  },
};

const imageAnim: Variants = {
  hidden: { opacity: 0, x: 60 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1], // fixed easing
    },
  },
};

const Hero = () => {
  return (
    <section className="relative mb-12">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundColor: "#ffffff",
          opacity: 0.05,
          backgroundImage: `
        linear-gradient(#e390f7 2.3px, transparent 2.3px),
        linear-gradient(to right, #e390f7 2.3px, #ffffff 2.3px)
      `,
          backgroundSize: "128px 128px",
        }}
      />
      <div className="container mx-auto flex flex-col lg:flex-row justify-between lg:px-4 xl:px-0 pt-14 md:pt-18 lg:pt-28 xl:pt-32 pb-16 lg:pb-24 xl:pb-32 2xl:pb-36">
        {/* Left */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full flex flex-col items-center mb-16 lg:mb-0 lg:items-start"
        >
          <motion.div
            variants={item}
            className="bg-[#7C3AED] px-8 py-2 rounded-full mb-5"
          >
            <p className="font-inter font-medium text-[12px] lg:text-[14px] text-white">
              Fast · Reliable · Scalable
            </p>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-sans font-semibold text-center lg:text-start text-4xl md:text-5xl lg:text-4xl xl:text-[56px] lg:max-w-[90%] text-foreground mb-4 md:leading-[1.2]"
          >
            Web Development & Graphic Design for Modern Brands
          </motion.h1>

          <motion.p
            variants={item}
            className="text-[14px] md:text-[17px] lg:text-[16px] leading-6 lg:leading-8 text-center lg:text-start xl:text-[19px] max-w-[90%] font-manrope font-normal mb-8 text-foreground"
          >
            We help startups and small businesses build fast, modern websites
            and visuals that convert visitors into customers.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-row gap-4 lg:gap-6 mb-8"
          >
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="font-manrope font-semibold text-[16px] bg-primary hover:bg-primary-hover shadow-sm shadow-black/40 text-white px-10 lg:px-16 py-3 rounded-md transition-colors duration-100"
              >
                Start Project
              </motion.button>
            </Link>

            <Link href="/#projects">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="font-manrope font-semibold text-[16px] border border-[#A78BFA] hover:text-hoverText px-6 lg:px-8 py-3 rounded-md transition-colors duration-100"
              >
                View Works
              </motion.button>
            </Link>
          </motion.div>

          <motion.p
            variants={item}
            className="text-xs w-[80%] italic text-foreground/60 mb-12 text-center lg:text-start"
          >
            * Get a free project estimate in under 24 hours. No commitment
            required.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-row xl:w-2xl items-center justify-center text-center lg:text-start mx-2 lg:mx-0 py-4 md:border-t border-black/10 gap-2 xl:gap-6 font-sans bg-gray-300/5 md:shadow-md lg:p-4 rounded-lg"
          >
            <div className="font-manrope flex flex-col lg:flex-row items-center gap-2 px-4 lg:px-0">
              <Image
                src="/icons/project-launch.png"
                alt="Rapid Deployment"
                width={100}
                height={50}
                className="h-8 w-8"
              />
              <p className="text-xs lg:text-sm font-semibold text-foreground/60">
                Rapid Deployment
              </p>
            </div>

            <div className="w-0.5 h-12 lg:h-6 bg-heroDivider/10"></div>

            <div className="flex flex-col lg:flex-row items-center gap-2">
              <Image
                src="/icons/graphic-designer.png"
                alt="UIUX"
                width={100}
                height={50}
                className="h-8 w-8"
              />
              <p className="text-xs lg:text-sm font-semibold text-foreground/60">
                Pixel-Perfect UI/UX
              </p>
            </div>

            <div className="w-0.5 h-12 lg:h-6 bg-heroDivider/10"></div>

            <div className="flex flex-col lg:flex-row items-center gap-2">
              <Image
                src="/icons/speedometer.png"
                alt="PageSpeed"
                width={100}
                height={50}
                className="h-8 w-8"
              />
              <p className="text-xs lg:text-sm font-semibold text-foreground/60">
                90+ PageSpeed Score
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={imageAnim}
          initial="hidden"
          animate="show"
          className="w-full flex items-center md:justify-center"
        >
          <Image
            src="/hero-image.svg"
            alt="Hero Image"
            width={600}
            height={400}
            className="w-full md:w-[500px] max-w-[600px] h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
