import { useSelector } from 'react-redux';
import { isAuthenticated, isDemo } from '@/utils/auth';
import { UserIconCosmetics } from '@/types/userIconCosmetics';
import { UserState } from '@/redux/userSlice';

export function useCurrentUser() {
  const user = useSelector((state: any) => state.user) as UserState;
  const demoAvatar = useSelector((state: any) => state.user.demoColor);
  const isGuest = isDemo();
  const authed = isAuthenticated();

  if (isGuest) {
    return {
      username: null as string | null,
      cosmetics: { ...demoAvatar, face: null, body: null, hat: null } as UserIconCosmetics,
      coins: null as number | null,
      isNew: null as boolean | null,
      loaded: true,
      isGuest: true,
    };
  }

  return {
    username: authed ? user.username : null,
    cosmetics: authed ? user.cosmetics : null,
    coins: authed ? user.coins : null,
    isNew: authed ? user.isNew : null,
    // cached (persisted) data counts as loaded; it is revalidated on app load.
    // 'error' also counts as loaded so pages don't hang on their loading screen;
    // they fall back to null cosmetics (same as a user with none equipped).
    loaded: authed && (user.status === 'loaded' || user.status === 'error' || user.username !== null),
    isGuest: false,
  };
}
