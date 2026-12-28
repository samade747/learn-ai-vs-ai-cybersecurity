import { readFileSync } from "node:fs";
const text = readFileSync("logins.json", "utf8");
const logs = JSON.parse(text);
console.log(logs[0]);
