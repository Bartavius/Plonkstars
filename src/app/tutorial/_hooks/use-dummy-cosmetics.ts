import { useEffect, useState } from "react";

import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import type { UserProfile } from "@/features/user/types/user-profile";

// Swaps in the dummy users' real cosmetics from the backend. This is the tutorial's only backend
// call and it is optional: on any failure the fallback cosmetics stay. The avatar lookup is
// public, so no auth is sent; plain fetch keeps the shared api client's auth interceptors
// (logout + redirect to login) out of the tutorial.
function useDummyCosmetics(dummies: TutorialDummyUser[]): TutorialDummyUser[] {
  const [resolved, setResolved] = useState(dummies);

  useEffect(() => {
    const controller = new AbortController();
    const query = dummies.map((d) => `username=${encodeURIComponent(d.username)}`).join("&");

    fetch(`${process.env.NEXT_PUBLIC_BACKEND}/api/account/avatar?${query}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? (res.json() as Promise<UserProfile[]>) : []))
      .then((profiles) => {
        const byName = new Map(profiles.map((p) => [p.username, p.user_cosmetics]));
        setResolved(
          dummies.map((d) => ({ ...d, cosmetics: byName.get(d.username) ?? d.cosmetics })),
        );
      })
      .catch(() => {});

    return () => controller.abort();
  }, [dummies]);

  return resolved;
}

export { useDummyCosmetics };
