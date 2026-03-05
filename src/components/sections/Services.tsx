"use client";

import React from "react";
import { motion } from "framer-motion";

interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

const services: Service[] = [
  {
    id: "01",
    title: "Web Development",
    description:
      "Building high-speed, SEO-optimized websites using Next.js and modern tech stacks.",
    tags: ["Landing Page", "Business Websites", "Portfolios"],
  },
  {
    id: "02",
    title: "Graphic Design",
    description:
      "Creating premium brand identities and marketing materials that capture attention.",
    tags: ["Branding", "UI/UX", "Logos", "Banners"],
  },
  {
    id: "03",
    title: "Digital Growth",
    description:
      "Scaling your business through data-driven strategies and performance marketing.",
    tags: ["SEO", "Ads", "Analytics"],
  },
];

export default function ServiceSection() {
  return (
    <section className="overflow-x-hidden overflow-y-hidden py-26 relative flex px-6 md:px-12 lg:px-20 mb-16 bg-[#1C0333]">

      {/* Background blobs */}
      <div className="absolute -top-10 z-0 -right-10 w-100 h-80 bg-purple-500/5 rounded-bl-full animate-float" />
      <div className="absolute -top-10 z-0 -right-10 w-140 h-120 bg-purple-500/5 rounded-bl-full animate-float" />
      <div className="absolute -top-10 z-0 -right-10 w-180 h-160 bg-purple-500/5 rounded-bl-full animate-float" />

      <div className="absolute -bottom-10 z-0 -left-10 rotate-180 w-60 h-40 bg-purple-500/5 rounded-bl-full animate-float" />
      <div className="absolute -bottom-10 z-0 -left-10 w-100 rotate-180 h-80 bg-purple-500/5 rounded-bl-full animate-float" />
      <div className="absolute -bottom-10 z-0 -left-10 w-140 rotate-180 h-120 bg-purple-500/5 rounded-bl-full animate-float" />

      <div className="container mx-auto flex flex-col lg:flex-row gap-16 items-start">

        {/* Left Content */}
        <div className="w-full lg:w-2/5">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-manrope text-white font-bold tracking-widest uppercase text-sm"
          >
            Our Expertise
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-sans text-4xl md:text-5xl font-black text-white mt-4 leading-tight"
          >
            Solutions Tailored for Modern Brands.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-white font-manrope mt-6 text-lg leading-relaxed max-w-md"
          >
            We combine technical excellence with creative spark to help startups
            and established businesses win in the digital age.
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="w-full lg:w-3/5 flex flex-col md:flex-row gap-2">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ flex: 1.2 }}
              className="group relative flex-1 min-h-[400px] bg-slate-50 border border-slate-100 p-8 rounded-xl flex flex-col justify-between transition-all duration-500 hover:bg-purple-600 hover:border-purple-500"
            >
              <div>
                <span className="font-sans text-4xl font-black text-slate-200 group-hover:text-purple-400 transition-colors">
                  {service.id}
                </span>

                <h3 className="font-sans text-2xl font-bold text-slate-900 mt-8 group-hover:text-white transition-colors">
                  {service.title}
                </h3>

                <p className="font-manrope text-slate-500 mt-4 leading-relaxed group-hover:text-purple-100 transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 font-manrope">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white text-slate-600 text-xs font-bold rounded-full group-hover:bg-purple-500 group-hover:text-white transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}