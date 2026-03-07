"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const CtaBanner2 = () => {
  return (
    <div className="bg-linear-to-b from-violet-100 to-violet-50 py-24">
     <div className="container mx-auto mb-24 px-4 xl:px-0">
  <motion.div
    variants={container}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="relative overflow-hidden flex flex-col items-center 
    bg-gradient-to-r from-violet-900 via-purple-900 to-violet-800 
    rounded-2xl py-24"
  >

    {/* Pattern background */}
    <div
      className="absolute inset-0 opacity-20"
      style={{
        background: `
        linear-gradient(135deg, #e390f755 25%, transparent 25%) -40px 0/80px 80px,
        linear-gradient(225deg, #e390f7 25%, transparent 25%) -40px 0/80px 80px,
        linear-gradient(315deg, #e390f755 25%, transparent 25%) 0px 0/80px 80px,
        linear-gradient(45deg, #e390f7 25%, #ffffff 25%) 0px 0/80px 80px
        `,
      }}
    />

    {/* Bottom glow */}
    <div
      className="absolute bottom-[-140px] left-1/2 -translate-x-1/2 
      w-[850px] h-[350px] 
      bg-violet-700 blur-[160px] opacity-40 rounded-full"
    />

    {/* Soft center glow */}
    <div
      className="absolute inset-0 
      bg-gradient-to-b from-transparent via-purple-800/20 to-purple-900/40"
    />

    <div className="relative z-10 flex flex-col items-center">

      <motion.h2
        variants={item}
        className="text-3xl lg:text-5xl font-bold text-center mb-6 font-sans text-white"
      >
        Ready to Elevate Your Business?
      </motion.h2>

      <motion.p
        variants={item}
        className="text-center text-lg text-white/90 mb-8 w-[90%] lg:w-[60%] font-manrope"
      >
        Discover how our freelance tech solutions can transform your
        business. Contact us today for a free consultation!
      </motion.p>

      <motion.div variants={item} className="flex justify-center font-manrope">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          className="bg-purple-600 text-xl text-white px-12 py-3 rounded-lg hover:bg-purple-700 transition duration-300"
        >
          Get Started
        </motion.button>
      </motion.div>

    </div>
  </motion.div>
</div>
    </div>
  );
};

export default CtaBanner2;