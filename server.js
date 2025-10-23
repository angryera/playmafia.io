const express = require("express");
const compression = require("compression");
const PORT = process.env.PORT || 443;
const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");
const app = express();
require("dotenv").config();

const domain =
  process.env.REACT_APP_CHAIN === "PLS" ? "pls.playmafia.io" : "bnb.playmafia.io";

// Paths to files
const buildPath = path.join(__dirname, "build", "index.html");
const updatingPath = path.join(__dirname, "build", "updating.html");

app.use(compression());

app.use((req, res, next) => {
  // Redirect http to https
  if (req.protocol === "http") {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }

  next();
});

// Serve static files from the build folder
app.use(express.static(__dirname + "/build"));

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
