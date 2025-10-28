module.exports = {
  apps: [
    {
      name: "meta-image-rotator-main",
      script: "updateMetaImage.js",
      args: "main",
      cron_restart: "*/5 * * * *", // Every 5 minutes
      autorestart: false,
      watch: false,
    },
    {
      name: "meta-image-rotator-signup",
      script: "updateMetaImage.js",
      args: "signup",
      cron_restart: "*/5 * * * *", // Every 5 minutes
      autorestart: false,
      watch: false,
    },
  ],
};

