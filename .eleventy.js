const markdownIt = require("markdown-it")({ html: false, breaks: false, linkify: true });

module.exports = function (eleventyConfig) {
  // Render a markdown string (used for CMS rich-text fields stored in front matter)
  eleventyConfig.addFilter("markdownify", (str) => markdownIt.render(str || ""));

  // Copy static assets straight to the output folder
  eleventyConfig.addPassthroughCopy("src/assets");
  // Put the contents of /public at the root of the output (robots.txt, _headers, …)
  eleventyConfig.addPassthroughCopy({ "public": "." });

  // Current year (used in the footer)
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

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
