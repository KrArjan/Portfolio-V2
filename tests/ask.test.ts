import assert from "node:assert/strict";
import { test } from "node:test";
import { ask } from "../src/lib/ask.ts";

// [what someone types, how the answer must start]
const CASES: [string, string][] = [
  ["hi", "Hey!"],
  ["who are you?", "I'm Arjan"],
  ["tell me about yourself", "I'm Arjan"],
  ["what are your porjects", "Right now"],
  ["what are you working on right now?", "Right now"],
  ["tell me about dynoxium", "DynoXium:"],
  ["whats null byte", "NullByte:"],
  ["upi bot?", "UPI Payment"],
  ["do you know docker", "Yes, Docker"],
  ["can you use typescript?", "Yes, JS"],
  ["do you know rust?", "I don't list rust"],
  ["what tech stack do you use", "I mostly"],
  ["how can i hire you", "Yes, I'm open"],
  ["are you available for freelance?", "Yes, I'm open"],
  ["whats your email", "Email me"],
  ["github", "Email me"],
  ["where is your github", "Email me"],
  ["discord", "Email me"],
  ["where are you from", "I'm based"],
  ["how did you start coding", "I started"],
  ["how many years of experience do you have", "I started"],
  ["how much do you charge", "It depends"],
  ["can i see your resume", "I don't have a resume"],
  ["how was this website built?", "I built it"],
  ["show me something fun", "This site"],
  ["take me to contact", "Taking you"],
  ["go to the stack", "Taking you"],
  ["how old are you", "I don't have an answer"],
  ["what is your favourite food", "I don't have an answer"],
  ["what is the capital of france", "I don't have an answer"],
  ["thanks!", "Glad"],
  ["how are you?", "Doing well"],
  ["can you build me a discord bot?", "Right now"],
  ["do you make bots", "Right now"],
  ["asdfgh", "I don't have"],
  ["aap kaun ho", "I'm Arjan"],
  ["do you have a girlfriend", "I don't have an answer"],
  ["who won the world cup", "I don't have an answer"],
  ["how to make pasta", "I don't have an answer"],
  ["where is paris", "I don't have an answer"],
  ["do you like football", "I don't have an answer"],
  ["are you single", "I don't have an answer"],
  ["who is arjan kumar", "I'm Arjan"],
  ["me", "I'm Arjan"],
  ["what's your name", "I'm Arjan"],
  ["what have you built", "Right now"],
  ["where do you live", "I'm based"],
  ["work", "Right now"],
  ["skils", "I mostly"],
  ["contct", "Email me"],
  ["what is skycastle", "SkyCastle:"],
  ["how do you say krarjan", "Just say Ar-jan"],
  ["do you know react?", "Yes, React"],
];

for (const [q, start] of CASES)
  test(`"${q}"`, () => {
    const { text } = ask(q);
    assert.ok(text.startsWith(start), `got: ${text.slice(0, 80)}`);
  });
