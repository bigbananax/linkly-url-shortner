# Linkly URL Shortener

Linkly is a small URL shortener built with Node.js, TypeScript, Express, and React. Its JavaScript React frontend creates links, while the server redirects short codes to their original URLs and counts visits while it is running.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The development command starts the Vite frontend and Express API together. To create a production build, run `npm run build` followed by `npm start`, then open [http://localhost:3000](http://localhost:3000). Set the `PORT` environment variable to use a different server port.

## API

### Create a short link

`POST /api/links`

```json
{ "url": "https://example.com/a-long-page" }
```

Returns the generated code, original URL, click count, creation time, and short URL. Only `http` and `https` addresses are accepted.

### Get link details

`GET /api/links/:code`

Returns link details including its click count. Each visit to `/:code` redirects to the original URL and increments that count.

### Health check

`GET /api/health`

Returns `{ "status": "ok" }` while the server is running.

## How it works

The React app is written in JavaScript and styled with CSS. Vite serves it during development and builds it into the folder served by Express in production. The server generates a random short code and stores the URL and click count in a JavaScript `Map`. This keeps the project easy to understand for a student project. The data is held in memory, so links are cleared when the server restarts; persistent storage can be added later as a learning extension.

## Project structure

```text
public/index.html       HTML entry point for React
public/src/App.jsx      React interface
public/src/styles.css   Frontend styles
src/server.ts           Express API and redirect handler
vite.config.mjs         Vite development and build settings
```
