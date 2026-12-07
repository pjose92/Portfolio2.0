
const throttle = <Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay: number = 100
) => {
  let last: number | null = null;
  let time: ReturnType<typeof setTimeout> | null = null;

  return (...args: Args): void => {
    const now = Date.now();

    // Delay execution when called within the throttle interval.
    if (last !== null && now < last + delay) {
      if (time !== null) {
        clearTimeout(time);
      }

      time = setTimeout(() => {
        last = now;
        callback(...args);
      }, delay);
    } else {
      // Execute immediately when outside the throttle interval.
      last = now;
      callback(...args);
    }
  };
};

export default throttle;
