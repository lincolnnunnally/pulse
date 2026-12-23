import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy Policy | Pulse",
      description:
        "What Pulse collects when you sign or start a petition, what is shown in public and what is not, and your choices.",
    }),
  component: PrivacyPage,
});

const INTRO = [
  "Pulse is operated by United Under God, Inc., a Georgia nonprofit corporation.",
  "This page says what we collect, what the public can see and what it cannot.",
];

const SECTIONS: LegalSection[] = [
  {
    heading: "What we collect",
    items: [
      "Your account: name, email, password (stored scrambled, so we cannot read it), city, state, ZIP and, if you add it, street address.",
      "Each signature: name, email, city, state, ZIP, how much it matters to you from 1 to 5, and any note you write.",
      "Petitions you start, notices you record to a leader, and any leader seat you claim.",
      "A sign-in cookie, and a copy of your basic details kept in your own browser so forms fill in.",
    ],
  },
  {
    heading: "What the public can see",
    items: [
      "The number of signatures, how the 1 to 5 ratings spread, and how many signers are at each verification level.",
      "Petitions, with the name you put on them as the starter.",
      "Public replies from leaders.",
      "Notices to a leader's seat, with the subject and the sender's name.",
    ],
  },
  {
    heading: "What the public cannot see",
    paragraphs: [
      "We do not publish your email, city, ZIP, street address or note with your signature, and we do not list signers by name. The notice Pulse builds for a leader carries counts, not a list of people.",
      "If you send a notice from your own email, the leader will see your address as they would with any email.",
    ],
  },
  {
    heading: "Sharing",
    paragraphs: [
      "We do not sell your personal information. We use outside companies to host the site and store the data. We may share information if the law requires it.",
      "Our hosting company keeps ordinary server logs, which can include your IP address, to run the site and keep it secure.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can ask what we hold about you, ask us to correct it, or ask us to delete it. Write to the address below.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Pulse is not meant for children under 13, and we do not knowingly collect information from them. If you think a child has given us information, tell us and we will remove it.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "If this policy changes, we will post the new version here with a new date.",
    ],
  },
];

function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro={INTRO} sections={SECTIONS} other="terms" />;
}
