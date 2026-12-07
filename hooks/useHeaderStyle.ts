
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
  const [isTop, setIsTop] = useState<boolean>(top);
  const [showSide, setShowSide] = useState<boolean>(sideMenu);

  // Update the header based on the scroll position.
  useEffect(() => {
    const handleWindowScroll = throttle(() => {
      setIsTop(window.scrollY < 100);
    });

    window.addEventListener("scroll", handleWindowScroll);

    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
    };
  }, []);

  // Close the mobile menu when the viewport becomes wider.
  useEffect(() => {
    const handleWindowResize = throttle(() => {
      if (window.innerWidth > sizeThreshold) {
        setShowSide(false);
      }
    });

    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, [sizeThreshold]);

  // Apply the blur effect while the mobile menu is open.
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
