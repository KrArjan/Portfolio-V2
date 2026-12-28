import assert from "node:assert/strict";
import { test } from "node:test";
import { validate } from "../src/lib/contact.ts";
import { hitMemory } from "../src/lib/ratelimit.ts";

const good = { name: "Ada Lovelace", email: "ada@engine.dev", message: "Can you build me a bot?" };

test("accepts a normal message", () => assert.equal(validate(good).errors, null));
test("rejects missing and non-text fields", () => {
  assert.deepEqual(Object.keys(validate({}).errors!), ["name", "email", "message"]);
  assert.ok(validate({ name: {}, email: ["a@b.co"], message: 12 }).errors);
});
test("rejects bad email addresses", () => {
  for (const email of ["x", "a@b", "a b@c.de", "a@b.co,c@d.ef", "<a@b.co>", "a@-b.co", `${"a".repeat(260)}@b.co`]) assert.ok(validate({ ...good, email }).errors?.email, email);
});
test("header injection becomes harmless text", () => {
  const { data } = validate({ ...good, name: "Eve\r\nBcc: x@evil.com", email: "eve@x.co" });
  assert.ok(!/[\r\n]/.test(data.name));
});
test("keeps line breaks in the message only", () => assert.equal(validate({ ...good, message: "line one\r\nline two" }).data.message, "line one\nline two"));
test("long hostile input is handled quickly", () => {
  const t = performance.now();
  validate({ name: "a".repeat(1e5), email: "a@" + "a-".repeat(5e4), message: "\n".repeat(1e5) });
  assert.ok(performance.now() - t < 200);
});
test("rate limit blocks after the maximum and resets later", () => {
  const rule = { key: "t", max: 2, seconds: 10 };
  assert.deepEqual([1, 2, 3].map(() => hitMemory(rule, 0).ok), [true, true, false]);
  assert.equal(hitMemory(rule, 11_000).ok, true);
});
