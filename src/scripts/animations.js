import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let lenis;
let animationContext;
let activeTicker;

function setAmbientTone(tone) {
  document.documentElement.style.setProperty(
    "--ambient-tone",
    tone === "wine" ? "#671329" : "#f5eddf00",
  );
}

export function initInvitationAnimations() {
  if (activeTicker) gsap.ticker.remove(activeTicker);
  if (lenis) lenis.destroy();
  if (animationContext) animationContext.revert();

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  lenis = new Lenis({
    autoRaf: false,
    lerp: prefersReducedMotion ? 1 : 0.085,
    smoothWheel: !prefersReducedMotion,
    anchors: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  activeTicker = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(activeTicker);
  gsap.ticker.lagSmoothing(0);

  animationContext = gsap.context(() => {
    gsap.utils.toArray(".hero__heart").forEach((heart) => {
      gsap.fromTo(
        heart,
        { rotation: -5 },
        {
          rotation: 5,
          duration: 0.5,
          ease: "steps(1)",
          repeat: -1,
          yoyo: true,
        },
      );
    });

    if (!prefersReducedMotion) {
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 38,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray("[data-parallax]").forEach((image) => {
        const frame = image.closest("[data-parallax-frame]") ?? image;
        gsap.fromTo(
          image,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      });

      const dateStage = document.querySelector("[data-date-stage]");
      if (dateStage) {
        const dateMotion = gsap.timeline({
          scrollTrigger: {
            trigger: dateStage,
            start: "top top+=28",
            end: "+=420",
            pin: dateStage,
            pinSpacing: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        dateMotion
          .fromTo(
            ".date-card",
            { y: 34, rotate: -2, scale: 0.94 },
            { y: 0, rotate: 0, scale: 1, duration: 0.65, ease: "power2.out" },
            0,
          )
          .fromTo(
            "[data-date-circle] path",
            { strokeDashoffset: 290 },
            { strokeDashoffset: 0, duration: 0.48, ease: "none" },
            0.3,
          )
          .fromTo(
            ".date-stage__note",
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.4 },
            0.55,
          );
      }

      const locationGallery = document.querySelector("[data-location-gallery]");
      const locationFrames = locationGallery
        ? gsap.utils.toArray("[data-location-frame]", locationGallery)
        : [];
      const locationSteps = locationGallery
        ? gsap.utils.toArray("[data-location-step]", locationGallery)
        : [];
      const locationCounter = locationGallery?.querySelector(
        "[data-location-current]",
      );

      if (locationGallery && locationFrames.length > 1) {
        gsap.set(locationFrames, { autoAlpha: 0, yPercent: 100 });
        gsap.set(locationFrames[0], { autoAlpha: 1, yPercent: 0 });

        let currentLocationStep = 0;
        const locationTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: locationGallery,
            start: "top top",
            end: () => `+=${window.innerHeight * (locationFrames.length - 1)}`,
            pin: locationGallery,
            pinSpacing: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextStep = Math.min(
                locationFrames.length - 1,
                Math.round(self.progress * (locationFrames.length - 1)),
              );
              if (nextStep === currentLocationStep) return;

              currentLocationStep = nextStep;
              locationFrames.forEach((frame, index) => {
                const isCurrent = index === nextStep;
                frame.classList.toggle("is-current", isCurrent);
                frame.setAttribute("aria-hidden", String(!isCurrent));
              });
              locationSteps.forEach((step, index) => {
                const isCurrent = index === nextStep;
                step.classList.toggle("is-current", isCurrent);
                if (isCurrent) step.setAttribute("aria-current", "step");
                else step.removeAttribute("aria-current");
              });
              if (locationCounter) {
                locationCounter.textContent = String(nextStep + 1).padStart(
                  2,
                  "0",
                );
              }
            },
          },
        });

        locationFrames.forEach((frame, index) => {
          if (index === 0) return;
          const previousFrame = locationFrames[index - 1];
          const transitionStart = index - 1;
          locationTimeline
            .to(
              previousFrame,
              { yPercent: -100, autoAlpha: 0, duration: 1, ease: "none" },
              transitionStart,
            )
            .fromTo(
              frame,
              { yPercent: 100, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 1, ease: "none" },
              transitionStart,
            );
        });
      }

      // Build the later section pin after Ubicación so ScrollTrigger measures
      // each pinned section in document order and does not leave a blank gap.
      const puzzleSection = document.querySelector("[data-puzzle-section]");
      const puzzleLeft = puzzleSection?.querySelector(
        '[data-puzzle-piece="left"]',
      );
      const puzzleRight = puzzleSection?.querySelector(
        '[data-puzzle-piece="right"]',
      );
      const puzzleMessage = puzzleSection?.querySelector(
        "[data-puzzle-message]",
      );

      if (puzzleSection && puzzleLeft && puzzleRight && puzzleMessage) {
        gsap.set(puzzleLeft, {
          x: -168,
          rotation: -1.4,
          transformOrigin: "center center",
        });
        gsap.set(puzzleRight, {
          x: 168,
          rotation: 1.4,
          transformOrigin: "center center",
        });
        gsap.set(puzzleMessage, { y: 16, autoAlpha: 0 });
        const puzzleTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: puzzleSection,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.035}`,
            pin: puzzleSection,
            pinSpacing: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        puzzleTimeline
          .to(
            puzzleLeft,
            { x: 0, rotation: 0, duration: 0.8, ease: "power2.inOut" },
            0,
          )
          .to(
            puzzleRight,
            { x: 0, rotation: 0, duration: 0.8, ease: "power2.inOut" },
            0,
          )
          .to(
            puzzleMessage,
            { y: 0, autoAlpha: 1, duration: 0.2, ease: "power1.out" },
            0.8,
          );
      }
    }

    gsap.utils.toArray("[data-tone]").forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => setAmbientTone(section.dataset.tone),
        onEnterBack: () => setAmbientTone(section.dataset.tone),
      });
    });
  }, document.body);

  requestAnimationFrame(() => ScrollTrigger.refresh());
  return lenis;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initInvitationAnimations, {
    once: true,
  });
} else {
  initInvitationAnimations();
}

document.addEventListener("astro:page-load", initInvitationAnimations);
