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

app.use(compression());

app.use((req, res, next) => {
  // Redirect http to https
  if (req.protocol === "http") {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }

  next();
});

// Serve static files from the build folder
app.use(express.static(__dirname + "/dist"));

// Serve default "updating" page if build/index.html doesn't exist
app.get("*", function (req, res) {
  res.set("Cache-Control", "no-cache");

  // Check if the build/index.html file exists
  if (!fs.existsSync(buildPath)) {
    return res.sendFile(updatingPath);
  }

  // Otherwise, serve the build/index.html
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

//http.createServer(app).listen(80, function () {
//  console.log("Server is listening on 80 port");
//});
