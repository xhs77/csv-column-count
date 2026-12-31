// Count CSV fields per line, honoring quoted commas and doubled quotes.
const fs = require("fs");

function countFields(line) {
  let fields = 1;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (c === "," && !quoted) {
      fields++;
    }
  }
  return fields;
}

const names = fs.readdirSync("/input").filter((n) => n.endsWith(".in"));
fs.mkdirSync("/output", { recursive: true });
for (const name of names) {
  const text = fs.readFileSync("/input/" + name, "utf8");
  const lines = text.split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  const counts = lines.map((l) => countFields(l.replace(/\r$/, "")));
  const out = counts.length ? counts.join("\n") + "\n" : "";
  fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);
}
