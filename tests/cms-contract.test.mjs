import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");

test("seed content defines reusable Bunbun CMS state", () => {
  const seedPath = path.join(root, "src", "data", "seed-content.json");
  assert.equal(existsSync(seedPath), true);

  const state = JSON.parse(readFileSync(seedPath, "utf8"));
  assert.equal(state.brand.name, "Bunbun");
  assert.ok(state.products.length >= 6);
  assert.ok(state.categories.length >= 4);
  assert.ok(state.banners.length >= 2);
  assert.ok(state.reviews.length >= 3);
});

test("cms adapter exposes storage-ready state helpers", async () => {
  const adapterPath = path.join(root, "src", "lib", "cms-adapter.mjs");
  assert.equal(existsSync(adapterPath), true);

  const adapter = await import(pathToFileURL(adapterPath).href);
  assert.equal(typeof adapter.createMemoryCmsAdapter, "function");
  assert.equal(typeof adapter.getVisibleProducts, "function");

  const seed = JSON.parse(
    readFileSync(path.join(root, "src", "data", "seed-content.json"), "utf8")
  );
  const cms = adapter.createMemoryCmsAdapter(seed);
  const initial = cms.getState();
  const hiddenId = initial.products[0].id;

  cms.saveState({
    ...initial,
    products: initial.products.map((product) =>
      product.id === hiddenId ? { ...product, hidden: true } : product
    )
  });

  assert.equal(
    adapter.getVisibleProducts(cms.getState()).some((product) => product.id === hiddenId),
    false
  );
  cms.resetState();
  assert.equal(cms.getState().products[0].hidden, false);
});
