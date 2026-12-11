const cheerio = require("cheerio");

const htmlParser = (html) => {
  const $ = cheerio.load(html);
  let description = "";

  $("body *").each(function () {
    const tagName = this.name;
    const text = $(this).text().trim();

    if (text) {
      description += text + "\n";
    }
  });

  description = description
    .replace(/&nbsp;/g, " ")
    .replace(/[\r\n]+/g, "\n")
    .trim();

  return description;
};

module.exports = htmlParser;
