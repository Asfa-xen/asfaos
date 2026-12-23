#!/usr/bin/env node
"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const installer = path.resolve(__dirname, "..", "asfaos.sh");
const args = process.argv.slice(2);

const result = spawnSync("bash", [installer, ...args], {
  stdio: "inherit",
  env: process.env
});

if (result.error) {
  console.error(`[asfaos] Gagal menjalankan Bash: ${result.error.message}`);
  process.exitCode = 1;
} else if (result.signal) {
  console.error(`[asfaos] Proses dihentikan oleh signal ${result.signal}.`);
  process.exitCode = 1;
} else {
  process.exitCode = typeof result.status === "number" ? result.status : 1;
}
