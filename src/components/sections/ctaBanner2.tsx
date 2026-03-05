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
    <div>
      <div className="container mx-auto mb-24 px-4 xl:px-0">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center bg-linear-to-r from-violet-900 via-purple-900 to-violet-800 rounded-2xl py-24"
        >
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
        </motion.div>
      </div>
    </div>
  );
};

export default CtaBanner2;