
import { useEffect } from "react";

import type { RefObject } from "react";
import type ScrollReveal from "scrollreveal";

import scrollConfig from "@/config/scrollConfig";

type SectionRef = RefObject<HTMLElement | null>;

export default function useScrollReveal(
  sections: readonly SectionRef[],
): void {
  useEffect(() => {
    let disposed = false;
    let requestId = 0;

    let instance:
      | ReturnType<typeof ScrollReveal>
      | null = null;

    // Capture the actual DOM nodes so cleanup does
    // not depend on refs remaining populated.
    const elements = sections
      .map((ref) => ref.current)
      .filter(
        (element): element is HTMLElement =>
          element !== null,
      );

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function cleanUp(): void {
      if (!instance) return;

      for (const element of elements) {
        instance.clean(element);
      }

      instance = null;
    }

    async function animate(): Promise<void> {
      if (disposed || mediaQuery.matches) return;

      const currentRequest = ++requestId;

      try {
        const { default: createScrollReveal } =
          await import("scrollreveal");

        // Ignore outdated initialization requests.
        if (
          disposed ||
          mediaQuery.matches ||
          currentRequest !== requestId
        ) {
          return;
        }

        cleanUp();

        instance = createScrollReveal();

        for (const element of elements) {
          instance.reveal(
            element,
            scrollConfig(),
          );
        }
      } catch (error) {
        cleanUp();

        console.error(
          "Unable to initialize ScrollReveal:",
          error,
        );
      }
    }

    function handleMotionChange(): void {
      // Invalidate any pending initialization.
      requestId++;

      if (mediaQuery.matches) {
        cleanUp();
      } else {
        void animate();
      }
    }

    void animate();

    mediaQuery.addEventListener(
      "change",
      handleMotionChange,
    );

    return () => {
      disposed = true;
      requestId++;

      mediaQuery.removeEventListener(
        "change",
        handleMotionChange,
      );

      cleanUp();
    };
  }, [sections]);
}
