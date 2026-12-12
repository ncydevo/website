export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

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
