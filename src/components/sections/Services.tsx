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
    description: "Building high-speed, SEO-optimized websites using Next.js and modern tech stacks.",
    tags: ["Landing Page", "Business", "Tailwind"],
  },
  {
    id: "02",
    title: "Graphic Design",
    description: "Creating premium brand identities and marketing materials that capture attention.",
    tags: ["Branding", "UI/UX", "Logos"],
  },
  {
    id: "03",
    title: "Digital Growth",
    description: "Scaling your business through data-driven strategies and performance marketing.",
    tags: ["SEO", "Ads", "Analytics"],
  },
];

export default function ServiceSection() {
  return (
    <section className="overflow-x-hidden py-24 relative min-h-[100vh] flex items-center px-6 md:px-12 lg:px-20 mb-16 bg-[#1C0333]">
      
      <div className="absolute -top-10 z-0 -right-10 w-120 h-120 bg-purple-500/5 rounded-bl-full  animate-float" />
     <div className="absolute -top-10 z-0 -right-10 w-180 h-180 bg-purple-500/5 rounded-bl-full  animate-float" />
     <div className="absolute -top-10 z-0 -right-10 w-240 h-240 bg-purple-500/5 rounded-bl-full  animate-float" />
     
     
      <div className=" container  mx-auto flex flex-col lg:flex-row gap-16 items-start">
    

        {/* --- Left Side: Content --- */}
        <div className="w-full lg:w-2/5 lg:sticky lg:top-32">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white font-bold tracking-widest uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mt-4 leading-tight"
          >
            Solutions Tailored for Modern Brands.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white mt-6 text-lg leading-relaxed max-w-md"
          >
            We combine technical excellence with creative spark to help startups 
            and established businesses win in the digital age.
          </motion.p>
          

        </div>

        {/* --- Right Side: Long Cards --- */}
        <div className="font-sans w-full lg:w-3/5 flex flex-col md:flex-row gap-2">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ flex: 1.2 }} // Subtle expansion effect on hover
              className="group relative flex-1 min-h-[500px] bg-slate-50 border border-slate-100 p-8 rounded-xl flex flex-col justify-between transition-all duration-500 hover:bg-purple-600 hover:border-purple-500"
            >
              <div>
                <span className="text-4xl font-black text-slate-200 group-hover:text-purple-400 transition-colors">
                  {service.id}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-8 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 mt-4 leading-relaxed group-hover:text-purple-100 transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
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