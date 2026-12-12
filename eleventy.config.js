import { RenderPlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import { readFileSync } from "node:fs";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  // Images: write a plain <img src="/images/..." alt="..."> and the build
  // turns it into small WebP + JPEG versions at several widths, served
  // from /img/. Originals live in src/images/ and are never published as-is.
  // Add eleventy:ignore to an <img> to skip this (used for the logos).
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 800, 1200, 1600, "auto"], // "auto" = the original size, so smaller originals still get their sharpest version
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async" },
    },
  });

  // Lets section templates render Markdown text from front matter:
  // {{ section.body | renderContent("md") }}
  eleventyConfig.addPlugin(RenderPlugin);

  // Redirect pages for old addresses (src/_data/redirects.json). A static
  // host already fixes a missing trailing slash or a doubled slash, so an
  // old address only needs its own page if, once tidied that way, it's
  // still different from where it should go.
  eleventyConfig.addGlobalData("redirectStubs", () => {
    const redirects = JSON.parse(readFileSync("src/_data/redirects.json", "utf8"));
    return redirects
      .map((r) => ({ ...r, path: (r.from.replace(/\/{2,}/g, "/") + "/").replace(/\/{2,}$/, "/") }))
      .filter((r) => r.path !== r.to);
  });

  // Current year, for the footer's © line.
  eleventyConfig.addGlobalData("year", new Date().getFullYear());

  // Which top-level menu items should look "current" on a page.
  // A menu item is current if the page is that item or anything under it in
  // the menu. Pages not in the menu (e.g. Adult Programs) fall back to URL
  // prefix, so /our-programs/adult-programs/ highlights "Our Programs".
  eleventyConfig.addFilter("activeTrail", (nav, pageUrl) => {
    const has = (item) =>
      item.url === pageUrl || (item.children || []).some(has);
    const exact = nav.filter(has).map((item) => item.url);
    if (exact.length) return exact;
    return nav
      .filter((item) => item.url !== "/" && !item.external && pageUrl.startsWith(item.url))
      .map((item) => item.url);
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
