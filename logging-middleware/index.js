const axios = require("axios");

/**
 * Send a log entry to the remote log API.
 * @param {string} stack - "backend" or "frontend"
 * @param {string} level - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg - Allowed package name for the stack
 * @param {string} message - Description of the log
 */


async function log(stack, level, pkg, message) {
  const allowedStacks = ["backend", "frontend"];
  const allowedLevels = ["debug", "info", "warn", "error", "fatal"];
  const allowedPackages = {
    backend: [
      "cache",
      "controller",
      "cron_job",
      "db",
      "domain",
      "handler",
      "repository",
      "route",
      "service",
    ],
    frontend: [
      "api",
      "auth",
      "cache",
      "component",
      "controller",
      "service",
      "state",
      "util",
    ],
  };


  stack = (stack || "").toLowerCase();
  level = (level || "").toLowerCase();
  pkg = (pkg || "").toLowerCase();


  if (!allowedStacks.includes(stack)) return;
  if (!allowedLevels.includes(level)) return;
  if (!allowedPackages[stack].includes(pkg)) return;


  try {
    await axios.post("http://20.244.56.144/evaluation-service/logs", {
      stack,
      level,
      package: pkg,
      message
    });
    console.log(`[${level.toUpperCase()}][${pkg}] ${message}`);
  } catch (err) {

    console.error("Failed to send log:", err.message);
  }
}


function simpleLogger(req, res, next) {
  log("backend", "info", "handler", `Request: ${req.method} ${req.url}`);
  next();
}

module.exports = { log, simpleLogger };
