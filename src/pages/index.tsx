
import {
  Layout,
  Header,
  Landing,
  About,
  Contact,
  Experience,
  Finance,
  Project,
  SEO,
} from "@/components";

import {
  useRef,
  useEffect,
  useCallback,
  useState,
  useMemo,
} from "react";

import type { SectionId } from "@/types";
import { useSectionReveal } from "@/hooks";
import { throttle } from "@/utils";

export default function Home() {
  const [activeLink, setActiveLink] =
    useState<SectionId>("home");

  const refLandingContainer = useRef<HTMLElement>(null);
  const revealAboutContainer = useRef<HTMLElement>(null);
  const revealExperienceContainer = useRef<HTMLElement>(null);
  const revealFinanceContainer = useRef<HTMLElement>(null);
  const revealProjectContainer = useRef<HTMLElement>(null);
  const revealContactContainer = useRef<HTMLElement>(null);

  // Keep the animation targets stable across renders.
  const revealSections = useMemo(
    () => [
      revealAboutContainer,
      revealExperienceContainer,
      revealFinanceContainer,
      revealProjectContainer,
      revealContactContainer,
    ],
    [],
  );

useSectionReveal(revealSections);

  // Update navigation according to the current scroll position.
  const handleActiveLink = useCallback(() => {
    const scrollY = window.scrollY;

    const headerHeight =
      document
        .querySelector("header")
        ?.getBoundingClientRect().height ?? 0;

    const activationPoint = scrollY + headerHeight + 24;

    const sections = [
      {
        id: "home",
        element: refLandingContainer.current,
      },
      {
        id: "about",
        element: revealAboutContainer.current,
      },
      {
        id: "experience",
        element: revealExperienceContainer.current,
      },
      {
        id: "finance",
        element: revealFinanceContainer.current,
      },
      {
        id: "projects",
        element: revealProjectContainer.current,
      },
      {
        id: "contact",
        element: revealContactContainer.current,
      },
    ] as const;

    const documentHeight =
      document.documentElement.scrollHeight;

    // Ensure Contact becomes active at the bottom of the page.
    if (
      documentHeight > window.innerHeight &&
      Math.ceil(window.innerHeight + scrollY) >= documentHeight
    ) {
      setActiveLink("contact");
      return;
    }

    let currentSection: SectionId = "home";

    for (const { id, element } of sections) {
      if (!element) continue;

      const sectionTop =
        element.getBoundingClientRect().top + scrollY;

      if (activationPoint >= sectionTop) {
        currentSection = id;
      }
    }

    setActiveLink(currentSection);
  }, []);

  useEffect(() => {
    const handleScroll = throttle(handleActiveLink);

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      handleScroll.cancel();
    };
  }, [handleActiveLink]);

  return (
    <>
      <Header activeLink={activeLink} />

      <Layout>
        <SEO />

        <Landing
          id="home"
          ref={refLandingContainer}
        />

        <About
          id="about"
          ref={revealAboutContainer}
        />

        <Experience
          id="experience"
          ref={revealExperienceContainer}
        />

        <Finance
          id="finance"
          ref={revealFinanceContainer}
        />

        <Project
          id="projects"
          ref={revealProjectContainer}
        />

        <Contact
          id="contact"
          ref={revealContactContainer}
        />
      </Layout>
    </>
  );
}
