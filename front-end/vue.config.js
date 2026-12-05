// webpack 4 hashes with MD4, which OpenSSL 3 (Node 17+) no longer provides; use SHA-256 instead so it runs on any Node version.
const crypto = require("crypto");
const createHash = crypto.createHash;
crypto.createHash = algorithm => createHash(algorithm === "md4" ? "sha256" : algorithm);

module.exports = {
  devServer: { port: 8081 }
};
