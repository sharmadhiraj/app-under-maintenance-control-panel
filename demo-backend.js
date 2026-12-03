const STORAGE_KEY = "app-under-maintenance-demo";
const DEFAULT_STATE = {
  isUnderMaintenance: false,
  message: "We are upgrading our servers. We will be back at 5 PM.",
};

export function createDemoBackend() {
  let state = { ...DEFAULT_STATE, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  const listeners = new Set();

  const save = (changes) => {
    state = { ...state, ...changes };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    listeners.forEach((listener) => listener(state));
    return Promise.resolve();
  };

  return {
    mode: "demo",
    onUser: (callback) => queueMicrotask(() => callback("demo@example.com")),
    signIn: () => Promise.resolve(),
    signOut: () => Promise.resolve(),
    onState: (callback) => {
      listeners.add(callback);
      callback(state);
      return () => listeners.delete(callback);
    },
    setStatus: (isUnderMaintenance) => save({ isUnderMaintenance }),
    setMessage: (message) => save({ message }),
  };
}
