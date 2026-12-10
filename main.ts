import { mkdirSync, writeFileSync } from "node:fs";

const letter = `Hey,

I know that sick feeling at 2:17 a.m., refreshing a red chart and doing the maths again as if it might change. I did that after my first bad buy, and I was sure it proved I wasn't cut out for this. It didn't. It proved I had bought without deciding what I'd do if I was wrong.

So here's the one rule I keep now: before I buy, I write down why, how much I can afford to lose, and when I'll walk away. If I can't write it plainly, I don't buy.

You don't have to fix tonight. Eat, sleep, and let tomorrow be smaller and calmer. You're still my friend either way, and this mistake gets to be a lesson, not your name.

— me`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
