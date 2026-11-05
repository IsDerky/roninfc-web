// Chrome de puppeteer dentro del proyecto (.cache/puppeteer) en vez de en la
// HOME de quien instala: en el servidor compila un usuario y ejecuta otro.
const { join } = require("path");

/** @type {import("puppeteer").Configuration} */
module.exports = {
  cacheDirectory: join(__dirname, ".cache", "puppeteer"),
};
