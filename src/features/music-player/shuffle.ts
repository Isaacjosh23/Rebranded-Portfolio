const LAST_FIRST_KEY = "music-last-first";

// One order per page load, so effects that run twice (React dev mode) don't
// reshuffle and overwrite the saved first song.
let pageOrder: number[] | null = null;

// A random order of track indexes (Fisher–Yates). The first track is never
// the one that came first on the previous visit, so a reload always starts
// on a different song.
export function shuffledOrder(count: number): number[] {
  if (pageOrder?.length === count) return pageOrder;
  const order = Array.from({ length: count }, (_, index) => index);
  for (let index = count - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }

  const lastFirst = Number(window.localStorage.getItem(LAST_FIRST_KEY));
  if (count > 1 && order[0] === lastFirst) {
    const swap = 1 + Math.floor(Math.random() * (count - 1));
    [order[0], order[swap]] = [order[swap], order[0]];
  }
  window.localStorage.setItem(LAST_FIRST_KEY, String(order[0]));
  pageOrder = order;
  return order;
}
