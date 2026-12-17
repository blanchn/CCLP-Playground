const path = require("path");
const { exec } = require("child_process");

const viewParam = process.argv[2] || ""; // ex. "?view=scan1" ou ""

const folderName = path.basename(process.cwd());
const repoName = (folderName.toLowerCase() === "playground3" || folderName.toLowerCase() === "cclp-playground")
  ? "CCLP-Playground"
  : folderName.toLowerCase().startsWith("cclp-")
    ? folderName
    : `CCLP-${folderName}-App`;

const baseUrl = "https://blanchn.github.io/" + repoName + "/";

// Si la vue demandée est scan1..scan5, ouvrir scan.html au lieu de index.html
const isScan = viewParam.startsWith("?view=scan");
const targetPage = isScan ? "scan.html" : "";
const cleanQuery = viewParam ? "?" + viewParam.replace(/^\?/, "") : "";

const fullUrl = baseUrl + targetPage + cleanQuery;

console.log(`🌐 Ouverture : ${fullUrl}`);

const openCmd = process.platform === "darwin"
  ? `open "${fullUrl}"`
  : process.platform === "win32"
    ? `start "" "${fullUrl}"`
    : `xdg-open "${fullUrl}"`;

exec(openCmd);
