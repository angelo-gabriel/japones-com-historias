module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
  const pathPrefix =
    process.env.ELEVENTY_PATH_PREFIX ||
    (process.env.GITHUB_ACTIONS === "true" && repositoryName ? `/${repositoryName}/` : "/");

  eleventyConfig.addCollection("stories", (collectionApi) => {
    return collectionApi
      .getFilteredByGlob("src/stories/*.md")
      .sort((a, b) => a.data.title.localeCompare(b.data.title, "ja"));
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    pathPrefix,
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
