import express from "express";
import compression from "compression";
import https from "https";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 443;
const app = express();

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const domain = "playmafia.io";

// Paths to files
const buildPath = path.join(__dirname, "dist", "index.html");
const updatingPath = path.join(__dirname, "dist", "updating.html");

// Routes that have their own HTML files
const routePaths = [
  { path: '/', file: 'index.html' },
  { path: '/get-started', file: 'get-started/index.html' },
  { path: '/terms-of-service', file: 'terms-of-service/index.html' },
  { path: '/game-support', file: 'game-support/index.html' },
  { path: '/updates', file: 'updates/index.html' },
  { path: '/roadmap', file: 'roadmap/index.html' },
  { path: '/press-kit', file: 'press-kit/index.html' }
];

app.use(compression());

app.use((req, res, next) => {
  // Redirect http to https
  if (req.protocol === "http") {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }

  next();
});

// Serve static files from the build folder (disable directory index so HTML routes fall through)
app.use(express.static(path.join(__dirname, "dist"), { index: false }));

// Check if a route has its own HTML file
function getRouteHtml(req) {
  const route = routePaths.find(r => req.path === r.path || req.path.startsWith(r.path + '/'));
  if (route) {
    const filePath = path.join(__dirname, "dist", route.file);
    if (fs.existsSync(filePath)) {
      return filePath;
    }
  }
  return null;
}

// Handle all routes
app.get("*", function (req, res) {
  res.set("Cache-Control", "no-cache");

  // Check if the build/index.html file exists
  if (!fs.existsSync(buildPath)) {
    return res.sendFile(updatingPath);
  }

  // Check if this route has its own HTML file
  const routeHtml = getRouteHtml(req);
  if (routeHtml) {
    return res.sendFile(routeHtml);
  }

  // Otherwise, serve the default index.html
  res.sendFile(buildPath);
});

https
  .createServer(
    {
      key: fs.readFileSync(`/etc/letsencrypt/live/${domain}/privkey.pem`),
      cert: fs.readFileSync(`/etc/letsencrypt/live/${domain}/fullchain.pem`),
      ca: fs.readFileSync(`/etc/letsencrypt/live/${domain}/chain.pem`),
    },
    app
  )
  .listen(PORT, function () {
    console.log(`Server listening on ${PORT}`);
  });

http.createServer(app).listen(80, function () {
 console.log("Server is listening on 80 port");
});
