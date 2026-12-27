import fs from "fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "latin1");
const result = text.replace(/[A-Za-z]/g, (letter) =>
  String.fromCharCode(letter.charCodeAt(0) ^ 32)
);
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), result, "latin1");
