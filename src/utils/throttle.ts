export type ThrottledFunction<Args extends unknown[]> = {
  (...args: Args): void;
  cancel: () => void;
};

const throttle = <Args extends unknown[]>(
  callback: (...args: Args) => void,
  delay: number = 100
): ThrottledFunction<Args> => {
  let lastExecution: number | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pendingArgs: Args | null = null;

  const interval = Math.max(0, delay);

  const execute = (args: Args): void => {
    lastExecution = Date.now();
    pendingArgs = null;
    callback(...args);
  };

  const throttled = (...args: Args): void => {
    const now = Date.now();

    const remaining =
      lastExecution === null
        ? 0
        : interval - (now - lastExecution);

    pendingArgs = args;

    if (remaining <= 0) {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }

      execute(args);
      return;
    }

    if (timer === null) {
      timer = setTimeout(() => {
        timer = null;

        if (pendingArgs !== null) {
          execute(pendingArgs);
        }
      }, remaining);
    }
  };

  throttled.cancel = (): void => {
    if (timer !== null) {
      clearTimeout(timer);
    }

    timer = null;
    pendingArgs = null;
    lastExecution = null;
  };

  return throttled;
};

export default throttle;
