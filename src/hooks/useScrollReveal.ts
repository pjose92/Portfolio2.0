import { useEffect } from "react";
import type { RefObject } from "react";
import type ScrollReveal from "scrollreveal";

import scrollConfig from "@/config/scrollConfig";

type SectionRef = RefObject<HTMLElement | null>;

export default function useScrollReveal(
  sections: readonly SectionRef[]
): void {
  useEffect(() => {
    let cancelled = false;
    let instance: ReturnType<typeof ScrollReveal> | null = null;

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const cleanUp = (): void => {
      if (!instance) return;

      for (const ref of sections) {
        if (ref.current) {
          instance.clean(ref.current);
        }
      }

      instance = null;
    };

    async function animate(): Promise<void> {
      if (mediaQuery.matches) return;

      try {
        const { default: createScrollReveal } =
          await import("scrollreveal");

        if (cancelled || mediaQuery.matches) return;

        instance = createScrollReveal();

        for (const ref of sections) {
          if (ref.current) {
            instance.reveal(ref.current, scrollConfig());
          }
        }
      } catch (error) {
        console.error("Unable to initialize ScrollReveal:", error);
      }
    }

    const handleMotionChange = (): void => {
      if (mediaQuery.matches) {
        cleanUp();
      } else {
        void animate();
      }
    };

    void animate();

    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;

      mediaQuery.removeEventListener(
        "change",
        handleMotionChange
      );

      cleanUp();
    };
  }, [sections]);
}
