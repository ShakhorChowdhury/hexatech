"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";

interface Step {
  title: string;
  description: string;
  image: string;
}

const steps: Step[] = [
  {
    title: "1. The Scope",
    description:
      "Send us your project details. We review your goals and provide a fixed price and timeline within 24 hours.",
    image: "/email.png",
  },
  {
    title: "2. Design First",
    description:
      "We build your brand identity and UI in Figma. You approve the visuals before we write a single line of code.",
    image: "/design.png",
  },
  {
    title: "3. The Build",
    description:
      "Our small team develops your site. You get a private link to watch the progress in real-time.",
    image: "/work.png",
  },
  {
    title: "4. Delivery",
    description:
      "We go live, hand over all source files, and provide a video guide on how to manage your new site.",
    image: "/complete.png",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"], // FIXED (always tracks scroll)
  });

  const scaleProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <section
      ref={containerRef}
      className="relative py-12 px-6 overflow-hidden  xl:py-32 lg:min-h-screen items-center flex flex-col"
    >

        <div
    className="absolute inset-0 -z-10"
    style={{
      backgroundColor: "#ffffff",
      opacity: 0.1,
      backgroundSize: "20px 20px",
      backgroundImage:
        "repeating-linear-gradient(to right, #e390f7, #e390f7 1px, #ffffff 1px, #ffffff)",
    }}
  />

      <div className="container mx-auto flex flex-col items-center">
        <h2 className="text-base px-8 py-1 rounded-full bg-[#7C3AED] font-manrope font-normal mb-6 text-white text-center">
          How We Work
        </h2>

        <p className="text-slate-800 text-2xl max-w-3xl font-manrope text-center mb-20">
          Our process is simple and transparent. We work with you every step of
          the way to deliver a product that exceeds expectations.
        </p>

        <div className="relative w-full">
          {/* DESKTOP LINE */}
          <div className="hidden lg:block absolute top-[20px] left-0 w-full h-[3px] bg-slate-200" />

          <motion.div
            className="hidden lg:block absolute top-[20px] left-0 w-full h-[3px] bg-[#863ff1] origin-left z-10"
            style={{ scaleX: scaleProgress }}
          />

          {/* MOBILE LINE */}
          <div className="lg:hidden absolute left-[19px] top-0 w-[3px] h-full bg-slate-200" />

          <motion.div
            className="lg:hidden absolute left-[19px] top-0 w-[3px] h-full bg-[#5B21B6] origin-top z-10"
            style={{ scaleY: scaleProgress }}
          />

          {/* CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative pl-12 lg:pl-0 lg:pt-16">
                
                {/* DOT */}
                <div className="absolute left-0 top-0 w-10 h-10 rounded-full border-4 border-slate-50 bg-white shadow-sm z-20 flex items-center justify-center">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-[#5B21B6]"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                  />
                </div>

                {/* CARD */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white rounded-2xl h-full flex flex-col min-h-[350px] lg:border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-full h-60 rounded-xl overflow-hidden relative">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-contain transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="py-6">
                    <h3 className="font-sans text-2xl px-6 font-bold text-slate-900/80 mb-4">
                      {step.title}
                    </h3>

                    <p className="font-manrope text-slate-800 px-6 text-base leading-relaxed flex-grow">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}