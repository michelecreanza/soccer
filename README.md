# MCCALCIO

MCCALCIO is a responsive football dashboard for browsing fixtures, standings,
top scorers, teams, player profiles, and player goal history. It is available
as a web app and an iOS app built with Capacitor.

## Features

- Live, upcoming, and completed match views
- Domestic and international competition standings
- Top scorer lists
- Team profiles and squads
- Player profile and goal-match search by first or last name
- Search across supported leagues without selecting a competition
- Additional tools for jokes, QR codes, API discovery, writing checks,
  currency conversion, trivia, and gene lookup

## Live sites

- [MCCALCIO](https://mccalcio.netlify.app/)
- [Legacy MCCALCIO site](https://mccalcio-app.netlify.app/)

## Tech stack

- HTML, CSS, and jQuery
- Node.js and Express
- football-data.org API
- Netlify Functions
- Capacitor for iOS

## Requirements

- Node.js 24 or newer
- npm
- A football-data.org API token
- Xcode and an Apple developer account for iOS builds

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

3. Add your football-data.org token to `.env`:

   ```env
   API_KEY=your-football-data-api-key
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open <http://localhost:3000>.

The `.env` file is ignored by Git and must not be committed.

## Netlify deployment

The project publishes the `www` directory and runs the Express app as a
serverless function from `netlify/functions/api.js`.

Configure the following environment variable in the Netlify project:

```text
API_KEY=your-football-data-api-key
```

The `/api/*` routes are rewritten to the Netlify function by `netlify.toml`.

Deploy the current project:

```bash
netlify deploy --prod
```

## iOS app

The Capacitor project uses `www` as its web directory and is configured with:

- App name: `MCCALCIO`
- Bundle ID: `com.mccalcio.app`

After changing the web files, sync them into the iOS project:

```bash
nvm use 24
npx cap sync ios
```

Open the project in Xcode:

```bash
npx cap open ios
```

To build and run on a connected iPhone:

```bash
npx cap run ios --target <device-id>
```

List available devices with:

```bash
npx cap run ios --list
```

## Project structure

```text
.
├── index.html                 # Local development page
├── app.js                     # Browser application logic
├── server.js                  # Local Express server
├── www/                       # Netlify publish directory and Capacitor web assets
├── netlify/functions/api.js   # Netlify serverless entry point
├── ios/App/                   # Capacitor iOS project
└── capacitor.config.json      # Capacitor configuration
```

## Troubleshooting

- **API requests return 401 or 403:** confirm that `API_KEY` is valid and that
  your football-data.org plan includes the requested endpoints.
- **A local API request fails:** confirm that `.env` exists and restart
  `npm start` after changing it.
- **The iOS app shows stale content:** run `npx cap sync ios`, then rebuild the
  app in Xcode.
- **The Netlify site shows stale content:** confirm that the latest changes
  were pushed or that the intended Netlify project was deployed.
