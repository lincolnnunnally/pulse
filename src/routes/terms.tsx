import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      path: "/terms",
      title: "Terms of Use | Pulse",
      description:
        "The terms for using Pulse: starting and signing petitions, leader seats, honest signatures, and hosting without endorsement.",
    }),
  component: TermsPage,
});

const INTRO = [
  "Pulse is operated by United Under God, Inc., a Georgia nonprofit corporation.",
  "By using Pulse, you agree to these terms.",
];

const SECTIONS: LegalSection[] = [
  {
    heading: "What this is",
    paragraphs: [
      "Pulse carries a clear ask from people to the leader who can decide, and gives that leader a place to answer. Hosting a petition does not mean we agree with it.",
      "A signature here shows support. It is not a vote, and it is not a legal petition filing unless the law where you live says so.",
    ],
  },
  {
    heading: "Honest signatures",
    items: [
      "Sign as yourself, once per petition, with true details.",
      "Do not sign for someone else or create accounts to raise a count.",
      "Say only what you believe is true about people and organizations.",
      "No threats, harassment, or posting of anyone's private details.",
    ],
  },
  {
    heading: "Leader seats",
    paragraphs: [
      "Claiming a seat is your own statement that you hold it. We do not independently check it today, and the site says so. Do not claim a seat that is not yours.",
    ],
  },
  {
    heading: "What we may do",
    paragraphs: [
      "We may remove petitions, signatures, claims or accounts that break these terms. We cannot promise that any leader will read, answer or act on a petition.",
    ],
  },
  {
    heading: "No guarantees",
    paragraphs: [
      "Pulse is provided \"as is\". We work to keep it running and correct, but we cannot promise it will always be available or free of mistakes.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "If these terms change, we will post the new version here with a new date.",
    ],
  },
];

function TermsPage() {
  return <LegalPage title="Terms of Use" intro={INTRO} sections={SECTIONS} other="privacy" />;
}
