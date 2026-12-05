# soccer
# soccer
# soccer

npm install
npm start

## Deploying to Netlify

The Express server in `server.js` runs locally, but Netlify does not run it as a long-lived server. The Serie A standings request uses a Netlify Function at `netlify/functions/sa-standings.js`.

In the Netlify site settings, add an environment variable named `API_KEY` with your football-data.org token, then redeploy. `netlify.toml` configures the site root and function directory. This only enables Serie A standings; other `/api/...` requests still need their own Netlify Functions or a separately hosted Express backend.
