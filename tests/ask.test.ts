import assert from "node:assert/strict";
import { test } from "node:test";
import { profile, projects, stack, talk } from "../src/data/profile.ts";
import { ask } from "../src/lib/ask.ts";

// Everything expected here comes from profile.ts, so the tests still hold once you fill in your own details
const ME = `I'm ${talk.name}`;
const NOW = "Right now";
const HIRE = profile.available ? "Yes, I'm open" : "Email me";
// a word that names a project opens the project instead ("UPI"), so skip tools that contain one
const projectWords = Object.values(talk.projectWords).flat();
const tools = stack.flatMap((g) => g.items).filter((t) => !projectWords.some((w) => t.toLowerCase().includes(w)));

// [what someone types, how the answer must start]
const CASES: [string, string][] = [
  ["hi", "Hey!"],
  ["who are you?", ME],
  ["tell me about yourself", ME],
  ["what are your porjects", NOW],
  ["what are you working on right now?", NOW],
  ["what tech stack do you use", talk.skills],
  ["how can i hire you", HIRE],
  ["are you available for freelance?", HIRE],
  ["whats your email", "Email me"],
  ["github", "Email me"],
  ["where is your github", "Email me"],
  ["discord", "Email me"],
  ["where are you from", "I'm based"],
  ["how did you start coding", talk.journey],
  ["how many years of experience do you have", talk.journey],
  ["how much do you charge", "It depends"],
  ["can i see your resume", "I don't have a resume"],
  ["how was this website built?", talk.siteBuilt],
  ["show me something fun", "This site"],
  ["take me to contact", "Taking you"],
  ["go to the stack", "Taking you"],
  ["how old are you", "I don't have an answer"],
  ["what is your favourite food", "I don't have an answer"],
  ["what is the capital of france", "I don't have an answer"],
  ["thanks!", "Glad"],
  ["how are you?", "Doing well"],
  ["can you build me a discord bot?", NOW],
  ["do you make bots", NOW],
  ["asdfgh", "I don't have"],
  ["aap kaun ho", ME],
  ["do you have a girlfriend", "I don't have an answer"],
  ["who won the world cup", "I don't have an answer"],
  ["how to make pasta", "I don't have an answer"],
  ["where is paris", "I don't have an answer"],
  ["do you like football", "I don't have an answer"],
  ["are you single", "I don't have an answer"],
  [`who is ${talk.name}`, ME],
  ["me", ME],
  ["what's your name", ME],
  ["what have you built", NOW],
  ["where do you live", "I'm based"],
  ["work", NOW],
  ["skils", talk.skills],
  ["contct", "Email me"],
  ...projects.map((p): [string, string] => [`tell me about ${p.title}`, `${p.title}:`]),
  ...Object.entries(talk.projectWords).map(([title, [word]]): [string, string] => [`what is ${word}`, `${title}:`]),
  ...tools.map((t): [string, string] => [`do you know ${t}?`, "Yes, "]),
  ["are you open to internships?", HIRE],
  ["do you take commissions", HIRE],
  ...talk.answers.flatMap((a) => a.words.map((w): [string, string] => [`tell me about your ${w}`, a.text])),
  ["do you know cobol?", "I don't list cobol"],
];
// "react" is one letter away from "reach", which asks for contact details
if (tools.includes("React")) CASES.push(["do you know react?", "Yes, React"]);
if (talk.pronounce) CASES.push(["how do you say your name", talk.pronounce]);

for (const [q, start] of CASES)
  test(`"${q}"`, () => {
    const { text } = ask(q);
    assert.ok(text.startsWith(start), `got: ${text.slice(0, 80)}`);
  });
