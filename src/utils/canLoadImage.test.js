import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { canLoadImage } from "./canLoadImage.js";

let images;

beforeEach(() => {
  // Drive image events by hand and advance time without waiting for real images.
  vi.useFakeTimers();
  images = [];
  vi.stubGlobal("Image", class {
    constructor() {
      images.push(this);
    }
    removeAttribute() {}
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("keeps loadable images and rejects broken images independently", async () => {
  const { signal } = new AbortController();
  const results = Promise.all([
    canLoadImage("working.jpg", signal),
    canLoadImage("broken.jpg", signal),
  ]);
  images[1].onerror();
  images[0].onload();
  expect(await results).toEqual([true, false]);
  expect(vi.getTimerCount()).toBe(0);
});

it("excludes an image that does not respond within five seconds", async () => {
  const result = canLoadImage("stalled.jpg", new AbortController().signal);
  await vi.advanceTimersByTimeAsync(5000);
  expect(await result).toBe(false);
  expect(images[0].onload).toBeNull();
});

it("settles pending checks and clears timers when the effect is aborted", async () => {
  const controller = new AbortController();
  const result = canLoadImage("pending.jpg", controller.signal);
  controller.abort();
  expect(await result).toBe(false);
  expect(vi.getTimerCount()).toBe(0);
  expect(images[0].onerror).toBeNull();
});

it("skips missing URLs and checks started after cancellation", async () => {
  const controller = new AbortController();
  expect(await canLoadImage(undefined, controller.signal)).toBe(false);
  controller.abort();
  expect(await canLoadImage("unused.jpg", controller.signal)).toBe(false);
  expect(images).toHaveLength(0);
});
