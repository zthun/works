import { cache } from "@emotion/css";
import { ZFashionThemeContext } from "@zthun/fashion-boutique";
import theme from "@zthun/fashion-theme-dark";
import { extensionDevServer, projectReact } from "@zthun/janitor-vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, type Plugin } from "vite";

import { ZAboutMePage } from "./src/about/about-me-page.js";
import { UrlGithub, UrlLinkedIn } from "./src/app/site-map.js";

/**
 * Renders the profile without the browser-only router and application shell.
 *
 * @returns
 *        A build plugin that inserts the profile and its styles into index.html.
 */
function prerenderHomePage(): Plugin {
  return {
    name: "prerender-home-page",
    apply: "build",
    transformIndexHtml(html) {
      const marker = "<!--home-page-->";
      if (!html.includes(marker)) {
        throw new Error(`Missing ${marker} in index.html`);
      }

      const profile = renderToStaticMarkup(
        createElement(
          ZFashionThemeContext,
          { value: theme },
          createElement(ZAboutMePage),
        ),
      );
      const { background, contrast } = theme.body.idle;
      const home = `<main style="padding: 1rem">${profile}</main>`;

      return {
        html: html.replace(marker, () => home),
        tags: [
          {
            tag: "style",
            injectTo: "head",
            // Let Emotion reuse the static CSS when the app mounts.
            attrs: {
              "data-emotion": [cache.key, ...Object.keys(cache.inserted)].join(
                " ",
              ),
            },
            children: [
              `body:has(#zthunworks > main) { margin: 0; background: ${background}; color: ${contrast}; }`,
              ...Object.values(cache.inserted),
            ].join("\n"),
          },
          {
            tag: "script",
            injectTo: "head",
            attrs: { type: "application/ld+json" },
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Anthony Bonta",
              jobTitle: "Principal Software Engineer",
              url: "https://zthunworks.com/",
              sameAs: [UrlGithub, UrlLinkedIn],
            }),
          },
        ],
      };
    },
  };
}

export default defineConfig({
  plugins: [projectReact(), extensionDevServer(), prerenderHomePage()],
});
