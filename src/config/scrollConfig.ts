
import type ScrollReveal from "scrollreveal";

// Derive the options type directly from ScrollReveal.
type ScrollOptions = NonNullable<
  Parameters<ReturnType<typeof ScrollReveal>["reveal"]>[1]
>;

const scrollConfig = (
  delay: number = 200,
  viewFactor: number = 0.25
): ScrollOptions => ({
  origin: "bottom",
  distance: "20px",
  duration: 500,
  delay,
  rotate: { x: 0, y: 0, z: 0 },
  opacity: 0,
  scale: 1,
  easing: "cubic-bezier(0.645, 0.045, 0.355, 1)",
  mobile: true,
  reset: false,
  useDelay: "always",
  viewFactor,
  viewOffset: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});

export default scrollConfig;
