#!/home/jeremy/.nvm/versions/node/v24.1.0/bin/node
import c from "crypto";

function genSecret() {
  return c.randomBytes(16).toString("hex");
}

console.log(genSecret());
