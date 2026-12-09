import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import { useCurrentUser } from "@/features/user/lib/use-current-user";
import { useAppSelector } from "@/store/use-app-selector";

function useTutorialPlayer(): { name: string; cosmetics: UserIconCosmetics } {
  const { username, cosmetics } = useCurrentUser();
  const demoColor = useAppSelector((state) => state.user.demoColor);

  return { name: username ?? "demo", cosmetics: cosmetics ?? { ...demoColor } };
}

export { useTutorialPlayer };
