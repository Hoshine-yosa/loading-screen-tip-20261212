import { mkdirSync, writeFileSync } from "node:fs";

// Fake-helpful advice for the long adult-life loading screen.
const tip =
  "Tip: Folding laundry straight from the chair is advanced play; most adults just unlock a second chair and call it storage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
