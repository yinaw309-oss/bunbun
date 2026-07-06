import type { CmsAdapter, CmsState } from "./types";

export const CMS_STORAGE_KEY: string;
export function cloneState(state: CmsState): CmsState;
export function createMemoryCmsAdapter(seedState: CmsState): CmsAdapter;
export function createLocalStorageCmsAdapter(seedState: CmsState, storage?: Storage): CmsAdapter;
export function getVisibleProducts(state: CmsState): CmsState["products"];
export function getVisibleCategories(state: CmsState): CmsState["categories"];
