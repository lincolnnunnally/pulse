import assert from "node:assert/strict";
import { test } from "node:test";
import { publicNotices, publicSignatures } from "./public-view.ts";
import type { LeaderNotice, Signature } from "./types.ts";

const sig = (over: Partial<Signature>): Signature => ({
  id: "s1",
  petitionId: "p1",
  name: "Ada Neighbor",
  email: "ada@example.com",
  city: "Conyers",
  state: "GA",
  zip: "30012",
  intensity: 5,
  why: "My kids",
  signedAt: "2026-12-01T00:00:00Z",
  verificationLevel: 2,
  personId: "person-ada",
  ...over,
});

test("a visitor gets counts and ratings, never who signed", () => {
  const out = publicSignatures([sig({})], null);
  const text = JSON.stringify(out);
  for (const secret of ["Ada", "ada@example.com", "Conyers", "30012", "My kids", "person-ada"]) {
    assert.ok(!text.includes(secret), `${secret} must not be public`);
  }
  assert.equal(out[0].intensity, 5);
  assert.equal(out[0].verificationLevel, 2);
  assert.equal(out[0].petitionId, "p1");
});

test("a signed-in person gets their own signature back whole, and nobody else's", () => {
  const other = sig({ id: "s2", name: "Bo", email: "bo@example.com", personId: "person-bo" });
  const out = publicSignatures([sig({}), other], {
    id: "person-ada",
    email: "ada@example.com",
    emailVerified: false,
  });
  assert.equal(out[0].email, "ada@example.com");
  assert.equal(out[1].email, "");
  assert.equal(out[1].name, "");
});

test("registering someone else's email does not reveal their signature", () => {
  const stranger = { id: "person-x", email: "ada@example.com", emailVerified: false };
  assert.equal(publicSignatures([sig({})], stranger)[0].name, "");
  assert.equal(publicSignatures([sig({})], { ...stranger, emailVerified: true })[0].name, "");
  const old = sig({ personId: undefined });
  assert.equal(publicSignatures([old], stranger)[0].name, "");
  assert.equal(publicSignatures([old], { ...stranger, emailVerified: true })[0].name, "Ada Neighbor");
});

test("a notice keeps the sender's name but not their email or the text", () => {
  const notice: LeaderNotice = {
    id: "n1",
    petitionId: "p1",
    leaderId: "l1",
    channel: "in_app",
    status: "recorded",
    subject: "Please act",
    body: "Private text",
    sentByName: "Ada",
    sentByEmail: "ada@example.com",
    createdAt: "2026-12-01T00:00:00Z",
  };
  const text = JSON.stringify(publicNotices([notice]));
  assert.ok(!text.includes("ada@example.com"));
  assert.ok(!text.includes("Private text"));
  assert.ok(text.includes("Please act"));
});
