import nunjucks from "nunjucks";

const env = nunjucks.configure("src/views", {
  noCache: true,
  autoescape: true,
});

export default env;
