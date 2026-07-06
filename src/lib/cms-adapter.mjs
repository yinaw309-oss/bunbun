export const CMS_STORAGE_KEY = "bunbun-cms-state-v1";

export function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

export function createMemoryCmsAdapter(seedState) {
  let state = cloneState(seedState);

  return {
    getState() {
      return cloneState(state);
    },
    saveState(nextState) {
      state = cloneState(nextState);
      return cloneState(state);
    },
    resetState() {
      state = cloneState(seedState);
      return cloneState(state);
    }
  };
}

export function createLocalStorageCmsAdapter(seedState, storage = globalThis.localStorage) {
  return {
    getState() {
      try {
        const saved = storage.getItem(CMS_STORAGE_KEY);
        return saved ? JSON.parse(saved) : cloneState(seedState);
      } catch {
        return cloneState(seedState);
      }
    },
    saveState(nextState) {
      const clean = cloneState(nextState);
      storage.setItem(CMS_STORAGE_KEY, JSON.stringify(clean));
      globalThis.dispatchEvent?.(new CustomEvent("bunbun-cms-updated", { detail: clean }));
      return clean;
    },
    resetState() {
      storage.removeItem(CMS_STORAGE_KEY);
      const clean = cloneState(seedState);
      globalThis.dispatchEvent?.(new CustomEvent("bunbun-cms-updated", { detail: clean }));
      return clean;
    }
  };
}

export function getVisibleProducts(state) {
  return state.products.filter((product) => !product.hidden);
}

export function getVisibleCategories(state) {
  return state.categories.filter((category) => !category.hidden);
}
