import { useEffect } from "react";
import type { RefObject } from "react";

type SectionRef = RefObject<HTMLElement | null>;

const animationOptions: KeyframeAnimationOptions = {
  duration: 500,
  delay: 200,
  easing: "cubic-bezier(0.645, 0.045, 0.355, 1)",
};

export default function useSectionReveal(
  sections: readonly SectionRef[],
): void {
  useEffect(() => {
    // Preserve content visibility in unsupported browsers.
    if (
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const elements = sections
      .map((ref) => ref.current)
      .filter(
        (element): element is HTMLElement =>
          element !== null,
      );

    const animations = new Map<HTMLElement, Animation>();

    const revealed = new Set<HTMLElement>();

    let observer: IntersectionObserver | null = null;

    function cleanUp(): void {
      observer?.disconnect();
      observer = null;

      for (const animation of animations.values()) {
        animation.cancel();
      }

      animations.clear();
    }

    function initialize(): void {
      cleanUp();

      // Respect the user's motion preferences.
      if (mediaQuery.matches) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target as HTMLElement;

            observer?.unobserve(element);

            if (
              revealed.has(element) ||
              mediaQuery.matches
            ) {
              continue;
            }

            revealed.add(element);

            // Avoid animating content containing keyboard focus.
            if (element.contains(document.activeElement)) {
              continue;
            }

            const animation = element.animate(
              [
                {
                  opacity: 0,
                  transform: "translateY(20px)",
                },
                {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              ],
              {
                ...animationOptions,
                fill: "backwards",
              },
            );

            animations.set(element, animation);

            animation.onfinish = () => {
              animations.delete(element);
            };
          }
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -40px 0px",
        },
      );

      for (const element of elements) {
        if (!revealed.has(element)) {
          observer.observe(element);
        }
      }
    }

    function handleFocus(event: FocusEvent): void {
      for (const [element, animation] of animations) {
        if (
          event.target instanceof Node &&
          element.contains(event.target)
        ) {
          animation.cancel();
          animations.delete(element);
        }
      }
    }

    initialize();

    mediaQuery.addEventListener("change", initialize);
    document.addEventListener("focusin", handleFocus);

    return () => {
      cleanUp();

      mediaQuery.removeEventListener(
        "change",
        initialize,
      );

      document.removeEventListener(
        "focusin",
        handleFocus,
      );
    };
  }, [sections]);
}