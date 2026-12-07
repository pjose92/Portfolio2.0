import Layout from "../Layout/Layout";

import {
  Header,
  CustomRight,
  SocialMedia,
  Landing,
  About,
  Contact,
  Experience,
  Project,
  SEO,
} from "@/components";

import {
  useRef,
  useEffect,
  useCallback,
  useState,
} from "react";

import type { SectionId } from "@/types";

import scrollConfig from "@/config/scrollConfig";
import { throttle } from "@/utils";

export default function Home() {
  const [activeLink, setActiveLink] =
    useState<SectionId>("home");

  // References to each portfolio section.
  const refLandingContainer = useRef<HTMLElement>(null);
  const revealAboutContainer = useRef<HTMLElement>(null);
  const revealExperienceContainer = useRef<HTMLElement>(null);
  const revealProjectContainer = useRef<HTMLElement>(null);
  const revealContactContainer = useRef<HTMLElement>(null);

  // Update the active navigation link based on scroll position.
  const handleActiveLink = useCallback(() => {
    const scrollY = window.scrollY;

    const sections: {
      id: SectionId;
      element: HTMLElement | null;
    }[] = [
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
        id: "projects",
        element: revealProjectContainer.current,
      },
    ];

    for (const { id, element } of sections) {
      // Skip sections that have not mounted.
      if (!element) continue;

      const sectionTop = element.offsetTop;
      const sectionBottom =
        sectionTop + element.clientHeight;

      if (
        scrollY >= sectionTop &&
        scrollY <= sectionBottom
      ) {
        setActiveLink(id);
      }
    }

    // Highlight Contact when reaching the bottom.
    if (
      Math.ceil(window.innerHeight + scrollY) >=
      document.documentElement.scrollHeight
    ) {
      setActiveLink("contact");
    }
  }, []);

  useEffect(() => {
    const throttledHandleActiveLink =
      throttle(handleActiveLink);

    window.addEventListener(
      "scroll",
      throttledHandleActiveLink
    );

    return () => {
      window.removeEventListener(
        "scroll",
        throttledHandleActiveLink
      );
    };
  }, [handleActiveLink]);

  useEffect(() => {
    let cancelled = false;

    async function animate() {
      // Load ScrollReveal only in the browser.
      const ScrollReveal = (
        await import("scrollreveal")
      ).default;

      if (cancelled) return;

      const sr = ScrollReveal();

      const sections = [
        revealAboutContainer.current,
        revealExperienceContainer.current,
        revealProjectContainer.current,
        revealContactContainer.current,
      ];

      for (const section of sections) {
        if (section) {
          sr.reveal(section, scrollConfig());
        }
      }
    }

    void animate();

    return () => {
      cancelled = true;
    };
  }, []);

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

        <Project
          id="projects"
          ref={revealProjectContainer}
        />

        <Contact
          id="contact"
          ref={revealContactContainer}
        />
      </Layout>

      <SocialMedia />
      <CustomRight />
    </>
  );
}