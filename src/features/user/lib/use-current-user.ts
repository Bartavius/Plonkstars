import { isAuthenticated, isDemo } from "@/features/auth/services/session";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import { useAppSelector } from "@/store/use-app-selector";

interface CurrentUser {
  username: string | null;
  cosmetics: UserIconCosmetics | null;
  coins: number | null;
  loaded: boolean;
}

function useCurrentUser(): CurrentUser {
  const user = useAppSelector((state) => state.user);

  if (isDemo()) {
    return {
      username: null,
      cosmetics: { ...user.demoColor, face: null, body: null, hat: null },
      coins: null,
      loaded: true,
    };
  }

  if (!isAuthenticated()) {
    return { username: null, cosmetics: null, coins: null, loaded: false };
  }

  return {
    username: user.username,
    cosmetics: user.cosmetics,
    coins: user.coins,
    // Persisted data counts as loaded (it is revalidated on app load), and so does an error,
    // so pages fall back to no cosmetics instead of hanging on their loading screen.
    loaded: user.status === "loaded" || user.status === "error" || user.username !== null,
  };
}

export { useCurrentUser };
