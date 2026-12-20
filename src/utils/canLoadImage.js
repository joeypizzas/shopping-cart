// Resolve false for missing, broken, stalled, or canceled images so the catalog can continue loading.
export function canLoadImage(src, signal, timeoutMs = 5000) {
  if (!src || signal.aborted) return Promise.resolve(false);

  return new Promise((resolve) => {
    const image = new Image();
    // Every outcome releases the timer and listeners before settling the check.
    const finish = (loaded) => {
      clearTimeout(timeout);
      image.onload = null;
      image.onerror = null;
      signal.removeEventListener("abort", abort);
      if (!loaded) image.removeAttribute("src");
      resolve(loaded);
    };
    const abort = () => finish(false);
    const timeout = setTimeout(() => finish(false), timeoutMs);

    image.onload = () => finish(true);
    image.onerror = () => finish(false);
    signal.addEventListener("abort", abort, { once: true });
    // Assigning src starts the load, so register the handlers first.
    image.src = src;
  });
}
