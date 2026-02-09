import fs from "fs";

export function readFileSafe(path) {
  return fs.readFileSync(path, "utf-8");
}
