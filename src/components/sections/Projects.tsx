"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  liveLink: string;
}

// --- Mock Data ---
const projects: Project[] = [
  {
    id: 1,
    title: "Grind-Ctrl",
    category: "Web Development",
    description: "A high-performance dashboard built with Next.js and Tailwind, optimized for real-time tracking.",
    imageUrl: "/1.png",
    liveLink: "#"
  },
  {
    id: 2,
    title: "Brightpath",
    category: "Graphic Design",
    description: "Full brand identity including logo design, typography, and visual guidelines for a tech startup.",
    imageUrl: "/2.png",
    liveLink: "#"
  },
  {
    id: 3,
    title: "Brightpath",
    category: "Web Development",
    description: "A secure, user-centric mobile-first interface for a decentralized finance platform.",
    imageUrl: "/3.png",
    liveLink: "#"
  },
  {
    id: 4,
    title: "Abstract Illustration",
    category: "Graphic Design",
    description: "Custom geometric illustrations designed for high-end digital marketing campaigns.",
    imageUrl: "/4.jpg",
    liveLink: "#"
  },
    {
    id: 5,
    title: "Abstract Illustration",
    category: "Graphic Design",
    description: "Custom geometric illustrations designed for high-end digital marketing campaigns.",
    imageUrl: "/4.jpg",
    liveLink: "#"
  },
    {
    id: 6,
    title: "Abstract Illustration",
    category: "Graphic Design",
    description: "Custom geometric illustrations designed for high-end digital marketing campaigns.",
    imageUrl: "/4.jpg",
    liveLink: "#"
  }
];

export default function PortfolioMasonry() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on 'Esc' key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="min-h-screen container mx-auto mb-8 px-4 xl:px-0">


      <div className="flex flex-col items-start">
      
        <div className="lg:flex items-center justify-center lg:gap-8 mb-16">
        <h2 className="font-sans font-semibold text-5xl text-slate-900 text-start ">Featured Projects</h2>
        <div className="hidden lg:block h-12 w-0.5 bg-purple-500/50 "></div>
        <p className="text-start font-inter text-lg text-black max-w-xl  ">Explore our portfolio of innovative projects across web development, graphic design, and digital marketing.</p>
        </div>
        {/* --- Masonry Grid --- */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className="relative break-inside-avoid cursor-pointer group overflow-hidden rounded-lg border border-purple-900 shadow-sm hover:shadow-2xl transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <motion.img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Hover Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-purple-400 text-xs font-bold uppercase tracking-widest">{project.category}</span>
                <h3 className="text-white text-xl font-bold mt-1">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- Modal Section --- */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                layoutId={`card-${selectedProject.id}`}
                className="relative w-full max-w-5xl bg-white rounded-[2rem] overflow-hidden shadow-2xl z-[101] flex flex-col lg:flex-row"
              >
                {/* Image Section */}
                <div className="w-full lg:w-3/5 h-[300px] lg:h-auto bg-slate-100">
                  <img
                    src={selectedProject.imageUrl}
                    className="w-full h-full object-cover"
                    alt={selectedProject.title}
                  />
                </div>

                {/* Info Section */}
                <div className="w-full lg:w-2/5 p-10 lg:p-14 flex flex-col justify-center bg-white">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 text-slate-400 hover:text-black transition-colors"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>

                  <span className="text-purple-600 font-bold text-sm uppercase tracking-widest">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-4xl font-black text-slate-900 mt-4 leading-tight">
                    {selectedProject.title}
                  </h2>
                  <p className="text-slate-500 mt-6 text-lg leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="mt-10 flex flex-wrap gap-4">
                    <a
                      href={selectedProject.liveLink}
                      className="px-10 py-4 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-500/30"
                    >
                      View Live Project
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}