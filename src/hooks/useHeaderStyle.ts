import { useState, useEffect } from "react";
import { throttle } from "@/utils";

interface HeaderStyleOptions {
  sideMenu?: boolean;
  top?: boolean;
  sizeThreshold?: number;
}

const useHeaderStyle = ({
  sideMenu = false,
  top = true,
  sizeThreshold = 768,
}: HeaderStyleOptions = {}) => {
  const [isTop, setIsTop] = useState(top);
  const [showSide, setShowSide] = useState(sideMenu);

  // Synchronize the header with the current scroll position.
  useEffect(() => {
    const handleWindowScroll = throttle(() => {
      setIsTop(window.scrollY < 100);
    });

    handleWindowScroll();

    window.addEventListener("scroll", handleWindowScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
      handleWindowScroll.cancel();
    };
  }, []);

  // Close mobile navigation at the desktop breakpoint.
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(min-width: ${sizeThreshold}px)`
    );

    const handleViewportChange = (): void => {
      if (mediaQuery.matches) {
        setShowSide(false);
      }
    };

    handleViewportChange();

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleViewportChange
      );
    };
  }, [sizeThreshold]);

  // Allow keyboard users to dismiss mobile navigation.
  useEffect(() => {
    if (!showSide) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setShowSide(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showSide]);

  // Apply the blur effect while mobile navigation is open.
  useEffect(() => {
    const root = document.querySelector("#__next");

    if (!root) return;

    root.classList.toggle("blur", showSide);

    return () => {
      root.classList.remove("blur");
    };
  }, [showSide]);

  return {
    isTop,
    showSide,
    setShowSide,
  };
};

export default useHeaderStyle;
