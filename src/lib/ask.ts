import { profile, projects, stack, timeline, type Project } from "../data/profile.ts"; // relative, so the tests can run it directly in Node

/**
 * Answers plain-language questions about the site's owner, in the browser.
 * No server and no AI service: it matches the question to a topic and replies
 * only with facts from profile.ts, so it can't invent anything.
 */
export type View =
  | { kind: "projects"; items: Project[] }
  | { kind: "project"; item: Project }
  | { kind: "skills"; groups: { group: string; items: string[] }[] }
  | { kind: "journey" }
  | { kind: "contact" }
  | { kind: "email"; subject: string };

export type Reply = { text: string; view?: View; next?: string[]; goto?: string };

/** the always-visible quick questions */
export const QUICK: { label: string; q: string }[] = [
  { label: "Me", q: "Who are you?" },
  { label: "Projects", q: "What are you working on?" },
  { label: "Skills", q: "What are your skills?" },
  { label: "Journey", q: "How did you start?" },
  { label: "Fun", q: "Show me something fun" },
  { label: "Contact", q: "How can I contact you?" },
];

const SECTIONS: Record<string, string> = {
  top: "top",
  home: "top",
  about: "about",
  work: "work",
  projects: "work",
  stack: "stack",
  skills: "stack",
  log: "log",
  experience: "log",
  journey: "log",
  faq: "faq",
  contact: "contact",
};

// words people type for each skill, beyond its own name
const ALSO: Record<string, string[]> = {
  "JS / TS": ["javascript", "typescript", "js", "ts"],
  "Node.js": ["node", "nodejs"],
  "HTML / CSS": ["html", "css"],
  "Discord.js": ["discordjs"],
  PostgreSQL: ["postgres"],
  "UPI / Stripe": ["upi", "stripe"],
  "Oracle Cloud": ["oracle"],
  GCP: ["google cloud"],
  "VS Code": ["vscode"],
};

const PROJECT_WORDS: Record<string, string[]> = {
  "UPI Payment Bot": ["upi", "payment", "payments"],
};

const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9.+#/ ]+/g, " ")
    .replace(/\.(?=\s|$)/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** edit distance, capped: enough to forgive a typo */
function near(a: string, b: string) {
  if (a === b) return true;
  const max = b.length >= 8 ? 2 : b.length >= 5 ? 1 : 0;
  if (!max || Math.abs(a.length - b.length) > max || a[0] !== b[0]) return false;
  // swapped neighbours ("porjects") count as one slip
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  let before: number[] = [];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row;
    row = next;
  }
  return row[b.length] <= max;
}

// a tool's real name is never a typo: "react" must not count as "reach"
const TOOLS = new Set(stack.flatMap((g) => g.items.flatMap((i) => [clean(i), ...(ALSO[i] ?? [])])));

const has = (q: string, words: string[], list: string[]) =>
  list.some((w) => (w.includes(" ") ? ` ${q} `.includes(` ${w} `) : words.some((x) => x === w || (!TOOLS.has(x) && near(x, w)))));

const listed = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`);

const findSkill = (q: string) => {
  const words = q.split(" ");
  for (const g of stack)
    for (const item of g.items) {
      const names = [clean(item), ...(ALSO[item] ?? [])];
      if (names.some((n) => (n.includes(" ") ? ` ${q} `.includes(` ${n} `) : words.includes(n)))) return { item, group: g };
    }
  return null;
};

const findProject = (words: string[]) =>
  projects.find((p) => {
    const name = clean(p.title).replace(/ /g, "");
    // "null byte" and "dyno xium" count too
    return words.some((w, i) => near(w, name) || near(w + (words[i + 1] ?? ""), name)) || (PROJECT_WORDS[p.title] ?? []).some((w) => words.includes(w));
  });

const statusLine = (p: Project) =>
  ({ Active: "It's live and running.", Building: "I'm still building it.", Resigned: "I've since moved on from this one." })[p.year] ?? "";

export function ask(raw: string): Reply {
  const q = clean(raw);
  const words = q.split(" ");
  const is = (...list: string[]) => has(q, words, list);
  // broad words ("make", "where") only count when the question is about Arjan, or is just that word
  const mine = words.length <= 2 || is("you", "your", "u", "ur", "arjan", "krarjan", "aap", "tum");

  // "take me to the contact section", "go to work"
  const nav = q.match(/^(?:please )?(?:goto|go to|take me to|jump to|open|scroll to|navigate to)(?: the| your| my)? ([a-z]+)/);
  if (nav && SECTIONS[nav[1]]) return { text: `Taking you to ${nav[1]}…`, goto: SECTIONS[nav[1]] };

  // a named project beats every general topic
  const project = findProject(words);
  if (project)
    return {
      text: `${project.title}: ${project.blurb} My role: ${project.kind.toLowerCase()}. ${statusLine(project)}`.trim(),
      view: { kind: "project", item: project },
      next: ["What else are you working on?", "What are your skills?"],
    };

  if (is("pronounce", "pronunciation", "how do you say", "how to say"))
    return { text: "Just say Ar-jan. KrArjan is my handle online; the Kr isn't spoken.", next: ["Who are you?", "What are you working on?"] };

  if (is("resume", "cv"))
    return {
      text: "I don't have a resume file on here yet. LinkedIn is the closest thing, or email me and I'll tell you what you need to know.",
      view: { kind: "contact" },
      next: ["How did you start?", "What are your skills?"],
    };

  if (is("price", "pricing", "cost", "costs", "charge", "rate", "rates", "budget", "how much"))
    return {
      text: "It depends on what you need built. Tell me about the project by email or Discord and we'll work it out from there.",
      view: { kind: "contact" },
      next: ["What are you working on?"],
    };

  // "where's your github" is about the link; "do you know github" is about the skill
  const wantsLink = is("link", "links", "profile", "account", "where", "social", "socials", "handle", "username", "id") || (words.length <= 2 && is("github", "discord", "linkedin", "twitter", "reddit", "spotify", "steam"));
  if (
    is("contact", "email", "mail", "reach", "message", "dm", "talk", "hire", "hiring", "available", "availability", "freelance", "collab", "collaborate", "collaboration", "socials", "linkedin", "twitter", "reddit", "spotify", "steam", "work with you", "work together", "get in touch") ||
    (wantsLink && is("github", "discord"))
  ) {
    const hire = is("hire", "hiring", "available", "availability", "freelance", "collab", "collaborate", "collaboration", "work with you", "work together");
    return {
      text: `${hire && profile.available ? "Yes, I'm open to work: coding projects, technical builds and creative ideas. " : ""}Email me at ${profile.email} (I reply in about 24 hours) or DM me on Discord, which is faster at 1 to 2 hours.`,
      view: { kind: "contact" },
      next: ["What are you working on?", "What are your skills?"],
    };
  }

  // one particular tool: "do you know docker?"
  const skill = findSkill(q);
  if (skill) {
    const mates = skill.group.items.filter((i) => i !== skill.item);
    const used = projects.filter((p) => p.stack.some((s) => clean(s) === clean(skill.item)));
    return {
      text: `Yes, ${skill.item} is part of my stack.${used.length ? ` I use it on ${listed(used.map((p) => p.title))}.` : ""} Alongside it: ${listed(mates)}.`,
      view: { kind: "skills", groups: [skill.group] },
      next: ["Show me your whole stack", "What are you working on?"],
    };
  }
  const known = q.match(/\b(?:do|can|did|have) you (?:ever )?(?:know|use|used|work with|worked with|code in|write)\b(?: any)? ([a-z0-9.+#]+)/);
  if (known && !["code", "it", "that", "this", "to", "for", "in"].includes(known[1]))
    return {
      text: `I don't list ${known[1]} in my stack, so I won't claim it. Here's what I do work with.`,
      view: { kind: "skills", groups: stack },
      next: ["What are you working on?"],
    };

  if (is("fun", "secret", "secrets", "easter egg", "easter eggs", "joke", "bored", "surprise"))
    return {
      text: "This site has a few toys in it. Drag my ID card and throw it, then double-click it to see the back. Click the dots on the first screen to make ripples. And the Stack section is a playable pad machine: every tool has its own note.",
      next: ["Take me to stack", "How was this site built?"],
    };

  if (is("this site", "this website", "website built", "site built", "this portfolio", "built this", "made this", "source code"))
    return {
      text: "I built it with Next.js, React, GSAP and Lenis. Every sound is generated live in your browser, so there isn't a single audio file. The code is public on my GitHub, in the Portfolio-V2 repo.",
      next: ["Show me something fun", "What are your skills?"],
    };

  if (is("start", "started", "begin", "began", "journey", "experience", "background", "history", "story", "career", "timeline", "years", "since", "how long"))
    return {
      text: `I started in 2021 with Minecraft servers and Discord communities, and that's what got me interested in how systems work. From there I moved into bots, automation and backend work. Right now I'm on ${timeline[0].title.toLowerCase().replace("ai", "AI")}.`,
      view: { kind: "journey" },
      next: ["What are you working on?", "What are your skills?"],
    };

  if (is("skill", "skills", "stack", "tech", "technology", "technologies", "tools", "language", "languages", "framework", "frameworks", "programming", "good at", "what do you use"))
    return {
      text: "I mostly write JavaScript, TypeScript and Python, and I'm at home on Linux servers: bots, backends and the infrastructure under them.",
      view: { kind: "skills", groups: stack },
      next: ["Do you know Docker?", "What are you working on?"],
    };

  if (is("project", "projects", "portfolio", "bot", "bots", "kaam") || (mine && is("work", "working", "build", "building", "built", "made", "make", "what do you do")))
    return {
      text: `Right now I'm building ${listed(projects.filter((p) => p.year === "Building").map((p) => p.title))}, and ${listed(projects.filter((p) => p.year === "Active").map((p) => p.title))} are live. Pick one to hear more.`,
      view: { kind: "projects", items: projects },
      next: ["What are your skills?", "How can I contact you?"],
    };

  if (mine && is("where", "location", "live", "based", "country", "from", "timezone", "time", "kahan")) {
    const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone }).format(new Date());
    return { text: `I'm based in ${profile.location}. It's ${time} for me right now.`, next: ["Who are you?", "How can I contact you?"] };
  }

  if (is("who are you", "who r u", "who is this", "who is he", "who is arjan", "who is krarjan", "about you", "about yourself", "about arjan", "yourself", "your name", "you called", "your bio", "introduce", "kaun", "naam") || (words.length <= 2 && is("who", "me", "about", "arjan", "krarjan", "bio", "name")))
    return {
      text: `I'm Arjan, a ${profile.role.toLowerCase()} from ${profile.location}. ${profile.about}`,
      next: ["What are you working on?", "What are your skills?", "How did you start?"],
    };

  if (is("hi", "hii", "hello", "hey", "yo", "sup", "namaste", "good morning", "good evening") || q === "")
    return { text: "Hey! I'm Arjan. Ask me about my projects, my skills or how to work together.", next: ["Who are you?", "What are you working on?"] };
  if (is("thanks", "thank", "thx", "nice", "great", "awesome", "bye", "ok", "okay"))
    return { text: "Glad you stopped by. If you want to build something, my inbox is open.", next: ["How can I contact you?"] };
  if (/^(how are you|how r u|how is it going|what s up|whats up)/.test(q))
    return { text: "Doing well, and probably fixing a server somewhere. What would you like to know?", next: ["What are you working on?", "Show me something fun"] };

  return {
    text: "I don't have an answer for that one here, and I'd rather not guess. Send it to me directly, or try one of these.",
    view: { kind: "email", subject: raw.trim().slice(0, 120) },
    next: ["Who are you?", "What are you working on?", "What are your skills?"],
  };
}
