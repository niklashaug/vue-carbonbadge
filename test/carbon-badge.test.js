import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import CarbonBadge from "vue-carbonbadge";

const require = createRequire(import.meta.url);

function renderBadge(context, loadComponent, props) {
  globalThis.window = {
    location: { href: "https://example.test/" },
    matchMedia: (query) => ({
      matches: query === "(prefers-color-scheme: dark)",
      addEventListener() {},
    }),
  };
  globalThis.document = { getElementById: () => null };
  context.after(() => {
    delete globalThis.window;
    delete globalThis.document;
  });

  return renderToString(createSSRApp(loadComponent(), props));
}

test("the ESM badge honors an explicit light mode", async (context) => {
  const html = await renderBadge(context, () => CarbonBadge, { dark: false });

  assert.match(html, /id="wcb"/);
  assert.match(html, /class="carbonbadge"/);
});

test("the CommonJS badge defaults to the system preference", async (context) => {
  const html = await renderBadge(context, () => require("vue-carbonbadge"));

  assert.match(html, /id="wcb"/);
  assert.match(html, /class="wcb-d carbonbadge"/);
});
