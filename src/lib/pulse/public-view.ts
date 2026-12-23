import type { LeaderNotice, PulsePerson, Signature } from "./types";

/**
 * What /api/state may hand to a browser. Anyone can call it, so a signature keeps only what the
 * pages count (petition, importance, verification level). Name, email, place, note and account id
 * go back only to the signed-in person who gave them.
 */
export function publicSignatures(
  signatures: Signature[],
  person: Pick<PulsePerson, "id" | "email"> | null,
): Signature[] {
  return signatures.map((s) => {
    const mine =
      person !== null &&
      (s.personId === person.id || s.email.toLowerCase() === person.email.toLowerCase());
    if (mine) return s;
    return {
      id: s.id,
      petitionId: s.petitionId,
      name: "",
      email: "",
      city: "",
      state: "",
      intensity: s.intensity,
      signedAt: s.signedAt,
      verificationLevel: s.verificationLevel,
      addressStatus: s.addressStatus,
    };
  });
}

/** The leader page lists a notice's subject and sender name. The sender's email and the text stay on the server. */
export function publicNotices(notices: LeaderNotice[]): LeaderNotice[] {
  return notices.map((n) => ({ ...n, sentByEmail: "", body: "" }));
}
