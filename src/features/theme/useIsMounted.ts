import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false during prerender and hydration, true once running in the browser.
function useIsMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export default useIsMounted;
