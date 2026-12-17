// Cold Email Formula Any Sales Team Can Send — entry program.
// Writes the reusable cold email formula to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `SUBJECT (pick one): "[Name], quick idea for [Company]" / "Saw [trigger] — worth 12 minutes?" / "[Mutual pain], fixed in [timeframe]"

Hi [Name] — noticed [specific trigger: new hire, launch, review, job post] at [Company]. Teams like yours usually tell us [pain] costs them [measurable loss] every [week/month].

[Product] fixes that by [one concrete mechanism], without [the thing they fear: ripping out tools / long onboarding]. [Similar company] saw [result] in [timeframe].

Worth a 12-minute look Thursday or Friday? If it's not relevant, reply "no" and I'll close the loop — no sequence, no guilt trip.

— [Your name], [Title]

FOLLOW-UP (day 4): [Name], floating this up once. If [pain] isn't a priority this quarter, reply "later" and I'll check back then. If it is, here's a 90-second demo: [link].`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
