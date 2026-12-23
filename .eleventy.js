const markdownIt = require("markdown-it")({ html: false, breaks: false, linkify: true });

module.exports = function (eleventyConfig) {
  // Render a markdown string (used for CMS rich-text fields stored in front matter)
  eleventyConfig.addFilter("markdownify", (str) => markdownIt.render(str || ""));

  // Plain text: drop HTML tags and undo HTML entities (used to put FAQ
  // answers into JSON-LD, where "&amp;" has to be a plain "&")
  eleventyConfig.addFilter("striptags", (str) =>
    String(str || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, " ")
      .trim()
  );

  // Copy static assets straight to the output folder
  eleventyConfig.addPassthroughCopy("src/assets");
  // Put the contents of /public at the root of the output (robots.txt, _headers, …)
  eleventyConfig.addPassthroughCopy({ "public": "." });

  // Current year (used in the footer)
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // Build-time version stamp. It is added to every asset URL (CSS, images) so
  // that after each deploy browsers fetch the new file instead of quietly
  // reusing an old cached copy. (Assets are cached "immutable" for speed, so
  // the URL itself has to change to force a refresh.)
  eleventyConfig.addGlobalData("assetVersion", new Date().getTime());

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
      layouts: "_includes/layouts",
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: "/",
  };
};
