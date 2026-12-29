import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// False on the server and during hydration, true once in the browser.
// Use it for anything that depends on the theme, which the server can't know.
export const useMounted = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
