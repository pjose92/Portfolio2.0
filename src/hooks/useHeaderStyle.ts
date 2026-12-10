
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
  sizeThreshold = 801,
}: HeaderStyleOptions = {}) => {
  const [isTop, setIsTop] = useState(top);
  const [showSide, setShowSide] = useState(sideMenu);

  // Synchronize the header with the current scroll position.
  useEffect(() => {
    const handleWindowScroll = throttle(() => {
      setIsTop(window.scrollY < 16);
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

  // Handle keyboard and outside-click dismissal.
  useEffect(() => {
    if (!showSide) return;

    const menu = document.getElementById("mobile-navigation");
    const toggle = document.getElementById(
      "mobile-navigation-toggle"
    );

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setShowSide(false);
        toggle?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (
        !menu?.contains(target) &&
        !toggle?.contains(target)
      ) {
        setShowSide(false);
      }
    };

    const handleFocusIn = (event: FocusEvent): void => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (
        !menu?.contains(target) &&
        !toggle?.contains(target)
      ) {
        setShowSide(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [showSide]);

  return {
    isTop,
    showSide,
    setShowSide,
  };
};

export default useHeaderStyle;
