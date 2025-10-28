module.exports = {
  apps: [
    {
      name: "meta-image-rotator",
      script: "updateMetaImage.js",
      args: "main",
      cron_restart: "*/5 * * * *", // Every 5 minutes
      autorestart: false,
      watch: false,
    },
  ],
};

