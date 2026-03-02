"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { DotPattern } from "../ui/dot-pattern";

const Hero = () => {
  return (
    <section className="relative mb-12 ">


     

      {/* Hero Content
       <div className="hidden lg:block absolute h-120 w-120 bg-purple-300/20 rounded-full blur-3xl -z-10 top-5 left-5 animate-float" />
      <div className="hidden lg:block absolute h-120 w-120 bg-purple-300/20 rounded-full blur-3xl -z-10 bottom-10 right-5 animate-float" />
      
      <div className="absolute  mt-4 left-1/2 top-0 -translate-x-1/2 w-[80%] h-full pointer-events-none -z-10">
        <DotPattern
          glow={true}
          className={cn(
            "text-[#2563EB] opacity-50 mask-[radial-gradient(300px_circle_at_center,transparent,white)]",
          )}
        />
      </div> */}

      <div className="container mx-auto flex flex-col lg:flex-row justify-between lg:px-4 xl:px-0 pt-14 md:pt-18 lg:pt-28 xl:pt-32 pb-16 lg:pb-24 xl:pb-32 2xl:pb-36">
        {/* Left Side */}
        <div className="w-full flex flex-col items-center mb-16 lg:mb-0 lg:items-start ">
          <div className="bg-[#7C3AED] px-8 py-2 rounded-full mb-5">
            <p className="font-inter font-medium text-[12px] lg:text-[14px] text-white">
              Fast · Reliable · Scalable
            </p>
          </div>
          <h1 className="font-sans font-semibold text-center lg:text-start text-4xl md:text-5xl xl:text-[56px] lg:max-w-[90%]  text-foreground mb-6 md:leading-[1.2] ">
            Web Development & Graphic Design for Modern Brands
          </h1>
          <p className=" text-[14px] md:text-[17px] leading-6 lg:leading-8 text-center lg:text-start xl:text-[19px] max-w-[90%] font-inter font-normal mb-8 text-foreground">
            We help startups and small businesses build fast, modern websites
            and visuals that convert visitors into customers.
          </p>
          <div className="flex flex-row gap-4 lg:gap-6 mb-8">
            <Link href="/start-project">
              <button className="font-inter  font-semibold text-[16px] bg-primary hover:bg-primary-hover shadow-sm shadow-black/40 text-white px-10 lg:px-16 py-3 rounded-md transition-colors duration-100">
                Start Project
              </button>
            </Link>
            <Link href="/view-works">
              <button className="font-inter font-semibold text-[16px] border border-[#A78BFA] hover:text-hoverText px-6 lg:px-8 py-3 rounded-md  transition-colors duration-100">
                View Works
              </button>
            </Link>
          </div>
          <p className="text-xs w-[80%] italic text-foreground/60 mb-12 text-center lg:text-start">
            * Get a free project estimate in under 24 hours.
             No commitment required.
             </p>                     
            <div className="flex flex-row xl:w-2xl items-center justify-center text-center lg:text-start mx-2 lg:mx-0 py-4 md:border-t border-black/10 gap-2 xl:gap-6 font-sans bg-gray-300/5 md:shadow-md  lg:p-4 rounded-lg">
               <div className="flex flex-col lg:flex-row items-center gap-2 px-4 lg:px-0">
                    <Image src="/icons/project-launch.png" alt="Client 1" width={100} height={50} 
                    className="h-8 w-8" />
                     <p className="text-xs lg:text-sm font-semibold text-foreground/60">Rapid Deployment</p>
                  </div>

                    <div className="w-0.5 h-12 lg:h-6 bg-heroDivider/10"></div>

                    <div className="flex flex-col lg:flex-row items-center gap-2">
                    <Image src="/icons/graphic-designer.png" alt="Client 1" width={100} height={50} 
                    className="h-8 w-8" />
                     <p className="text-xs lg:text-sm font-semibold text-foreground/60">Pixel-Perfect UI/UX</p>
                  </div>

                  <div className="w-0.5 h-12 lg:h-6 bg-heroDivider/10"></div>

                    <div className="flex flex-col lg:flex-row items-center gap-2">
                    <Image src="/icons/speedometer.png" alt="Client 1" width={100} height={50} 
                    className="h-8 w-8" />
                     <p className="text-xs lg:text-sm font-semibold text-foreground/60">90+ PageSpeed Score</p>
                  </div>
              <div>
                
               </div>
                <div>
                
               </div>
            </div>

        </div>
        {/* Right Side */}
<div className=" w-full flex items-center md:justify-center">
             <Image src="/hero-image.svg" alt="Hero Image" width={600} height={400} className="w-full md:w-[500px] lg:w-[full] max-w-[600px] h-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
