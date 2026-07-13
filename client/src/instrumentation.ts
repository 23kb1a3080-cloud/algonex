export async function register() {
  // Node 25 ships --localstorage-file which creates a broken localStorage
  // stub when called without a file path. Nullify it so SSR code can
  // safely check `typeof localStorage === 'undefined'`.
  if (typeof globalThis.localStorage !== "undefined") {
    try {
      globalThis.localStorage.getItem("__probe__");
    } catch {
      // Broken stub — remove it so libraries fall back to their SSR paths
      Object.defineProperty(globalThis, "localStorage", {
        value: undefined,
        writable: true,
        configurable: true,
      });
    }
  }
}
