import type { CmsState } from "@/lib/types";
import { getVisibleCategories as getCategories, getVisibleProducts as getProducts } from "@/lib/cms-adapter.mjs";

export function visibleProducts(state: CmsState): CmsState["products"] {
  return getProducts(state);
}

export function visibleCategories(state: CmsState): CmsState["categories"] {
  return getCategories(state);
}
