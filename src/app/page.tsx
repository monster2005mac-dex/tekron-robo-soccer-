import { getSession } from "@/lib/tekron/auth";
import { GamePortalClient } from "@/components/GamePortalClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getSession("robo-soccer");
  return <GamePortalClient initialAuthenticated={Boolean(session)} />;
}
