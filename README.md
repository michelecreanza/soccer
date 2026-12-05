# soccer
# soccer
# soccer

npm install
npm start

## Deploying to Netlify

The Express server in `server.js` runs locally. On Netlify, `netlify/functions/api.js` runs the same Express app as a serverless function, and `netlify.toml` rewrites `/api/*` requests to it.

In the Netlify site settings, add an environment variable named `API_KEY` with your football-data.org token, then redeploy. The app's API routes use this environment variable on Netlify and the local `.env` file during development.
