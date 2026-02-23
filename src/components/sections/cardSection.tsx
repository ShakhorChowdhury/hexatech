"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function CardSection() {
  useEffect(() => {
    const tickers = document.querySelectorAll<HTMLElement>(".ticker");

    tickers.forEach((ticker) => {
      const inner = ticker.querySelector<HTMLElement>(".ticker-wrap");
      const content = inner?.querySelector<HTMLElement>(".ticker-text");
      const durationAttr = ticker.getAttribute("data-duration");

      if (!inner || !content || !durationAttr) return;

      const duration = Number(durationAttr);

      // duplicate text for seamless loop
      inner.append(content.cloneNode(true));

      const animations: gsap.core.Tween[] = [];

      inner.querySelectorAll<HTMLElement>(".ticker-text").forEach((element) => {
        const animation = gsap.to(element, {
          x: "-100%",
          repeat: -1,
          duration,
          ease: "linear",
        });
        animations.push(animation);
      });

      const handleMouseEnter = () => animations.forEach((a) => a.pause());
      const handleMouseLeave = () => animations.forEach((a) => a.play());

      ticker.addEventListener("mouseenter", handleMouseEnter);
      ticker.addEventListener("mouseleave", handleMouseLeave);

      // cleanup
      return () => {
        ticker.removeEventListener("mouseenter", handleMouseEnter);
        ticker.removeEventListener("mouseleave", handleMouseLeave);
        animations.forEach((a) => a.kill());
      };
    });
  }, []);

  return (
    <section className="flex flex-col justify-center gap-6 h-60 lg:h-150 overflow-hidden">
      {/* First ticker */}
      <div
        className="ticker whitespace-nowrap p-[1vw] bg-[#00ff88] -rotate-2 scale-110"
        data-duration="20"
      >
        <div className="ticker-wrap flex gap-5">
          <div className="ticker-text text-black font-semibold tracking-[-0.02em] text-[clamp(40px,4.375vw,50px)]">
            Let&apos;s collaborate • Drop me a line at{" "}
            <span className="accent text-black/60 font-medium text-[1.1em] font-['Caveat',cursive]">
              hello@studio.com
            </span>{" "}
            • Available for{" "}
            <span className="accent text-black/60 font-medium text-[1.1em] font-['Caveat',cursive]">
              freelance projects
            </span>{" "}
            • Ready to create something amazing •
          </div>
        </div>
      </div>

      {/* Second ticker */}
      <div
        className="ticker whitespace-nowrap p-[1vw] bg-[#1f1f1f] dark:bg-[#18181B] rotate-2 scale-110"
        data-duration="20"
      >
        <div className="ticker-wrap flex gap-5">
          <div className="ticker-text text-white font-semibold tracking-[-0.02em] text-[clamp(40px,4.375vw,50px)]">
            Connect with me{" "}
            <span className="accent text-[#00ff88] font-medium text-[1.1em] font-['Caveat',cursive]">
              @yourhandle
            </span>{" "}
            • Open to new{" "}
            <span className="accent text-[#00ff88] font-medium text-[1.1em] font-['Caveat',cursive]">
              opportunities
            </span>{" "}
            • Let&apos;s build something{" "}
            <span className="accent text-[#00ff88] font-medium text-[1.1em] font-['Caveat',cursive]">
              incredible
            </span>{" "}
            together •
          </div>
        </div>
      </div>
    </section>
  );
}
