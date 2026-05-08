"use client";
import { useEffect } from "react";

export default function useGSAPAnimations() {
  useEffect(() => {
    let ctx: any;

    const init = () => {
      const gsap = (window as any).gsap;
      const ScrollTrigger = (window as any).ScrollTrigger;
      const ScrollSmoother = (window as any).ScrollSmoother;
      const SplitText = (window as any).SplitText;

      if (!gsap || !ScrollTrigger || !ScrollSmoother || !SplitText) return;

      gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

      ctx = gsap.context(() => {
        // Smooth scroll
        if (document.getElementById("smooth-wrapper")) {
          ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.5,
            effects: true,
          });
        }

        // Title split animations
        document.querySelectorAll(".orvio_title_anim").forEach((el) => {
          const split = new SplitText(el, { type: "chars,words" });
          gsap.from(split.chars, {
            scrollTrigger: { trigger: el, start: "top 85%" },
            opacity: 0,
            y: 40,
            stagger: 0.03,
            duration: 0.6,
            ease: "power3.out",
          });
        });

        // Fade animations
        document.querySelectorAll(".fade-anim").forEach((el) => {
          const dir = (el as HTMLElement).dataset.direction || "bottom";
          const fromY = dir === "bottom" ? 40 : dir === "top" ? -40 : 0;
          const fromX = dir === "left" ? -40 : dir === "right" ? 40 : 0;
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 88%" },
            opacity: 0,
            y: fromY,
            x: fromX,
            duration: 0.8,
            ease: "power3.out",
          });
        });

        // Fade right section items
        document.querySelectorAll(".fade-right-section").forEach((section) => {
          const items = section.querySelectorAll(".fade-right-item");
          gsap.from(items, {
            scrollTrigger: { trigger: section, start: "top 80%" },
            opacity: 0,
            x: 80,
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out",
          });
        });

        // Parallax images with data-speed
        document.querySelectorAll("[data-speed]").forEach((el) => {
          const speed = parseFloat((el as HTMLElement).dataset.speed || "1");
          gsap.to(el, {
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
            y: () => (1 - speed) * ScrollTrigger.maxScroll(window) * 0.1,
            ease: "none",
          });
        });

        // Mouse move parallax for team section
        const moveWrap = document.querySelector(".move-box-wrap");
        if (moveWrap) {
          const items = moveWrap.querySelectorAll(".move-item");
          moveWrap.addEventListener("mousemove", (e: any) => {
            const rect = (moveWrap as HTMLElement).getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            items.forEach((item, i) => {
              const factor = (i + 1) * 20;
              gsap.to(item, { x: x * factor, y: y * factor, duration: 0.5, ease: "power2.out" });
            });
          });
        }

        // Newsletter split text
        document.querySelectorAll(".split-text.effect-blur-fade").forEach((el) => {
          const split = new SplitText(el, { type: "lines" });
          gsap.from(split.lines, {
            scrollTrigger: { trigger: el, start: "top 85%" },
            opacity: 0,
            filter: "blur(10px)",
            y: 30,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
          });
        });

        // Vertical grid lines
        document.querySelectorAll(".lines-group").forEach((el) => {
          const gap = parseInt((el as HTMLElement).dataset.gap || "20");
          const width = (el as HTMLElement).offsetWidth;
          const count = Math.floor(width / gap);
          for (let i = 0; i <= count; i++) {
            const line = document.createElement("span");
            line.style.cssText = `position:absolute;top:0;bottom:0;left:${(i / count) * 100}%;width:1px;background:rgba(0,0,0,0.06);pointer-events:none;`;
            (el as HTMLElement).style.position = "relative";
            el.appendChild(line);
          }
        });
      });
    };

    // Wait for vendor scripts to be available
    const waitForGSAP = () => {
      if ((window as any).gsap && (window as any).ScrollSmoother && (window as any).SplitText) {
        init();
      } else {
        setTimeout(waitForGSAP, 50);
      }
    };

    waitForGSAP();
    return () => ctx?.revert();
  }, []);
}
