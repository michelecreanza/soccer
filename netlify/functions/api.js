const serverless = require("serverless-http");
const app = require("../../server");
const expressHandler = serverless(app);

exports.handler = async (event, context) => {
  // Netlify internally rewrites /api/* to this function. Use the original URL
  // so Express receives the same /api/... path it receives during local work.
  if (event.rawUrl) {
    const originalUrl = new URL(event.rawUrl);
    event = {
      ...event,
      path: originalUrl.pathname,
      rawPath: originalUrl.pathname,
      rawQuery: originalUrl.search.slice(1)
    };
  }
  return expressHandler(event, context);
};
