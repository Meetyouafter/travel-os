export const localStorageHelper = {
  getValue: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setValue: (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage may be disabled or full; callers can keep using in-memory state.
    }
  },
};
