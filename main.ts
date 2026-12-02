// A flat self-report from the appliance: the heater has retired, so the
// turntable keeps going purely to look busy while the light stays on.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ERROR F2: my heating element retired on Monday, so I keep spinning because the light is still on and somebody has to look busy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
