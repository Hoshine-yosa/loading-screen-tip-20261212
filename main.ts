import { mkdirSync, writeFileSync } from "node:fs";

// Fake-helpful advice: make bedtime, not willpower, force the fold.
const tip =
  "Tip: Dump clean laundry on your bed, not the chair—you can ignore furniture, but bedtime starts a folding boss fight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip, "utf8");
