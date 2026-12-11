import { useEffect, useRef } from "react";

import {
  FiFileText,
  FiChevronDown,
  FiArrowUpRight,
} from "react-icons/fi";

import resumeData from "@/config/resumeData";

import {
  ResumeContainer,
  ResumeToggle,
  ResumeMenu,
  ResumeItem,
  ResumeLink,
  ResumeIcon,
  ResumeContent,
  ResumeTitle,
  ResumeDescription,
} from "./ResumeSelector.styles";

interface ResumeSelectorProps {
  label?: string;
}

function ResumeSelector({
  label = "Résumés",
}: ResumeSelectorProps) {
  const containerRef =
    useRef<HTMLDetailsElement>(null);

  const toggleRef =
    useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    // Close the selector when clicking outside.
    const handlePointerDown = (
      event: PointerEvent
    ) => {
      if (
        container.open &&
        event.target instanceof Node &&
        !container.contains(event.target)
      ) {
        container.open = false;
      }
    };

    // Close the selector when keyboard focus leaves it.
    const handleFocusIn = (
      event: FocusEvent
    ) => {
      if (
        container.open &&
        event.target instanceof Node &&
        !container.contains(event.target)
      ) {
        container.open = false;
      }
    };

    // Close with Escape and restore keyboard focus.
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (
        event.key === "Escape" &&
        container.open &&
        container.contains(document.activeElement)
      ) {
        container.open = false;

        toggleRef.current?.focus();
      }
    };

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "focusin",
      handleFocusIn
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "focusin",
        handleFocusIn
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  const closeSelector = () => {
    if (containerRef.current) {
      containerRef.current.open = false;

      toggleRef.current?.focus();
    }
  };

  if (resumeData.length === 0) return null;

  return (
    <ResumeContainer ref={containerRef}>
      <ResumeToggle ref={toggleRef}>
        <FiFileText aria-hidden="true" />

        {label}

        <FiChevronDown aria-hidden="true" />
      </ResumeToggle>

      <ResumeMenu>
        {resumeData.map((resume) => (
          <ResumeItem key={resume.id}>
            <ResumeLink
              href={resume.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeSelector}
              aria-label={`View ${resume.title} résumé (PDF, opens in a new tab)`}
            >
              <ResumeIcon>
                <FiFileText aria-hidden="true" />
              </ResumeIcon>

              <ResumeContent>
                <ResumeTitle>
                  {resume.title}
                </ResumeTitle>

                <ResumeDescription>
                  {resume.description}
                </ResumeDescription>

                <ResumeDescription>
                  PDF résumé
                </ResumeDescription>
              </ResumeContent>

              <FiArrowUpRight aria-hidden="true" />
            </ResumeLink>
          </ResumeItem>
        ))}
      </ResumeMenu>
    </ResumeContainer>
  );
}

export default ResumeSelector;
