"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CloserJourneySplit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 1. Tighter Horizontal Split
  // Changed from 102% to 45% so they stay very close/overlap slightly
  const xLeft = useTransform(scrollYProgress, [0.2, 0.5], ["0%", "-45%"]); 
  const xRight = useTransform(scrollYProgress, [0.2, 0.5], ["0%", "45%"]);

  // 2. The Flip
  const rotateY = useTransform(scrollYProgress, [0.5, 0.9], [0, 180]);
  
  // 3. Optional: Scale the whole group down slightly during the flip 
  // to make sure the edges don't hit the screen sides
  const scale = useTransform(scrollYProgress, [0.4, 0.7], [1, 0.85]);

  return (
    <section ref={containerRef} className="relative h-[400vh] ">

        <div>How We Work</div>
      
      <div className="sticky top-0 h-screen flex justify-center overflow-hidden">
       
        
        <motion.div 
          style={{ scale, gap: 0 }} 
          className="relative flex items-center justify-center"
        >
          {[1, 2, 3].map((stepId, i) => {
            const x = i === 0 ? xLeft : i === 2 ? xRight : 0;

            return (
              <motion.div
                key={stepId}
                style={{ 
                  x, 
                  rotateY, 
                  transformStyle: "preserve-3d",
                  perspective: "1200px",
                  // Add a slight Z-index tweak so the center card stays on top
                  zIndex: i === 1 ? 20 : 10 
                }}
                className="relative w-[300px] h-[450px]"
              >
                {/* --- FRONT: Mountain Image --- */}
                <div 
                  className="absolute inset-0 w-full h-full overflow-hidden rounded-l-none rounded-r-none border-r border-white/5"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src="/Image.jpg"
                    alt="Seamless Landscape"
                    className="w-[900px] h-full max-w-none object-cover"
                    style={{ marginLeft: `-${i * 300}px` }}
                  />
                </div>

                {/* --- BACK: Info Card --- */}
                <div
                  className={`absolute inset-0 w-full h-full rounded-2xl p-8 flex flex-col justify-end bg-zinc-900 text-white shadow-2xl`}
                  style={{ 
                    backfaceVisibility: "hidden", 
                    transform: "rotateY(180deg)" 
                  }}
                >
                  <h3 className="text-xl font-bold">Phase 0{stepId}</h3>
                  <p className="text-sm opacity-60 mt-2">Description for your service goes here.</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}