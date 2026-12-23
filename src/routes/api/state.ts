import { createFileRoute } from "@tanstack/react-router";
import { publicNotices, publicSignatures } from "@/lib/pulse/public-view";
import {
  getPersonBySession,
  hasSupabaseConfig,
  loadSharedPulse,
  readSessionToken,
} from "@/lib/pulse/server";

export const Route = createFileRoute("/api/state")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const [snap, person] = await Promise.all([
          loadSharedPulse(),
          getPersonBySession(readSessionToken(request)),
        ]);
        return Response.json(
          {
            ok: snap.persistence === "lpl",
            ...snap,
            signatures: publicSignatures(snap.signatures, person),
            notices: publicNotices(snap.notices),
            configured: hasSupabaseConfig(),
          },
          { headers: { "Cache-Control": "private, no-store" } },
        );
      },
    },
  },
});
