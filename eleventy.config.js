// Eleventy config. Pages live in src/ at the same path as their live URL;
// each builds to <path>/index.html, which gives trailing-slash URLs.
export default function (eleventyConfig) {
  // CSS, JS, images and fonts are copied as-is.
  eleventyConfig.addPassthroughCopy("src/assets");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
