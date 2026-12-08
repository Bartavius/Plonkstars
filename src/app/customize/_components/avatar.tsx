import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import "@/app/customize/page.css";
import { isDemo } from "@/features/auth/services/session";
import type { CosmeticProps } from "@/features/cosmetics/types/cosmetic-props";
import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import { UserIcon } from "@/features/user/components/user-icon";
import { useCurrentUser } from "@/features/user/lib/use-current-user";
import { api } from "@/services/api";
import type { AppDispatch } from "@/store/store";
import { setCosmetics, setDemoColor } from "@/store/user-slice";
import { useAppSelector } from "@/store/use-app-selector";
import { getErrorResponse } from "@/services/api-error";

import { BodySelection } from "./selection/body";
import { ColorSelection } from "./selection/color";
import { FaceSelection } from "./selection/face";
import { HatSelection } from "./selection/hat";

enum Tabs {
  COLORS = "colors",
  HATS = "hats",
  BODY = "body",
  FACES = "faces",
}

const tabNames = [Tabs.COLORS, Tabs.HATS, Tabs.BODY, Tabs.FACES];
interface AvatarCustomProps {
  setMessage: (message: React.ReactNode) => void;
  setType: (type: string) => void;
}

function AvatarCustom({ setMessage, setType }: AvatarCustomProps) {
  const userDemoAvatar = {
    ...useAppSelector((state) => state.user.demoColor),
    face: null,
    body: null,
    hat: null,
  };
  const [userIconDefault, setUserIconDefault] = useState<UserIconCosmetics>({
    ...userDemoAvatar,
  });

  const [userIcon, setUserIcon] = useState<UserIconCosmetics>({
    ...userIconDefault,
  });
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<Tabs>(Tabs.COLORS);

  const demo = isDemo();
  const { cosmetics: equipped, loaded: userLoaded } = useCurrentUser();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const saveAvatarChanges = async () => {
    if (demo) {
      if (userIcon.face == null && userIcon.body === null && userIcon.hat === null) {
        dispatch(setDemoColor(userIcon));
        setType("success");
        setMessage("Avatar changes saved");
      } else {
        setType("error");
        setMessage("Cannot use cosmetics in demo mode.");
      }
    } else {
      try {
        const response = await api.put("/cosmetics/customize", userIcon);
        dispatch(setCosmetics(userIcon));
        setType("success");
        setMessage(response.data.message);
      } catch (error) {
        setType("error");
        const body = getErrorResponse(error)?.data;
        if (body && body.error) {
          setMessage(`${body.error}`);
        } else {
          setMessage("Failed to save avatar changes. Please try again.");
        }
      }
    }
  };

  const [facesOwned, setFacesOwned] = useState<CosmeticProps[]>([]);
  const [faces, setFaces] = useState<CosmeticProps[]>([]);

  const [bodiesOwned, setBodiesOwned] = useState<CosmeticProps[]>([]);
  const [bodies, setBodies] = useState<CosmeticProps[]>([]);

  const [hatsOwned, setHatsOwned] = useState<CosmeticProps[]>([]);
  const [hats, setHats] = useState<CosmeticProps[]>([]);

  const renderTabContent = (tab: Tabs) => {
    switch (tab) {
      case Tabs.COLORS:
        return <ColorSelection userIcon={userIcon} setUserIcon={setUserIcon} />;
      case Tabs.HATS:
        return (
          <HatSelection
            userIcon={userIcon}
            setUserIcon={setUserIcon}
            hatsUnowned={hats}
            hatsOwned={hatsOwned}
          />
        );
      case Tabs.BODY:
        return (
          <BodySelection
            userIcon={userIcon}
            setUserIcon={setUserIcon}
            bodiesUnowned={bodies}
            bodiesOwned={bodiesOwned}
          />
        );
      case Tabs.FACES:
        return (
          <FaceSelection
            userIcon={userIcon}
            setUserIcon={setUserIcon}
            facesUnowned={faces}
            facesOwned={facesOwned}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    const fetchCosmetics = async () => {
      // might eventually have to limit amounts queried once cosmetics scale
      const { data } = await api.get("/cosmetics/all");
      setFaces(data.unowned_faces);
      setFacesOwned(data.owned_faces);
      setBodies(data.unowned_bodies);
      setBodiesOwned(data.owned_bodies);
      setHats(data.unowned_hats);
      setHatsOwned(data.owned_hats);
    };

    fetchCosmetics();
  }, []);

  useEffect(() => {
    // initialise the editor once the current user's equipped cosmetics are available
    if (!loading || !userLoaded || !equipped) {
      return;
    }
    const initial = {
      hue: equipped.hue,
      saturation: equipped.saturation,
      brightness: equipped.brightness,
      face: equipped.face,
      body: equipped.body,
      hat: equipped.hat,
    };
    setUserIconDefault(initial);
    setUserIcon(initial);
    setLoading(false);
  }, [loading, userLoaded, equipped]);

  // TODO: user face/body/hat is not being queried properly here

  if (loading) {
    return <div className="loading">Loading Avatar Customization...</div>;
  }

  return (
    <div className="settings-box">
      <div className="settings-label">Avatar Customization</div>
      {!demo && (
        <div className="mb-4 text-center text-sm font-semibold text-gray-600">
          To buy cosmetics, go to the{" "}
          <a className="link" onClick={() => router.push("/shop")}>
            Shop
          </a>{" "}
          page.
        </div>
      )}
      <div className="avatar-customizer-container">
        <div className="avatar-preview">
          <UserIcon data={userIcon} className="avatar-icon" />
        </div>
        <div className="avatar-customizer p-2 rounded-lg">
          <div className="flex justify-center">
            {tabNames.map((tab) => {
              const locked = demo && tab !== Tabs.COLORS;
              return (
                <button
                  key={tab}
                  aria-disabled={locked}
                  title={locked ? "Log in to use other cosmetics" : undefined}
                  className={`sm:mx-0 sm:px-2 sm:py-1 sm:text-sm md:px-4 md:py-2 mx-1 bg-red md:text-md md:bold transition-all duration-200 rounded-t-lg outline outline-2 ${
                    locked
                      ? "outline-red text-red font-extrabold !bg-red-200 opacity-50 grayscale cursor-not-allowed hover:blur-[1px]"
                      : selectedTab === tab
                        ? "outline-red-200 border-transparent text-red-200 hover:text-red-100 hover:outline-red-100"
                        : "outline-red text-red font-extrabold !bg-red-200"
                  }`}
                  onClick={() => {
                    if (!locked) {
                      setSelectedTab(tab);
                    }
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              );
            })}
          </div>

          <div
            className={`flex w-full bg-red rounded-lg p-3 ${selectedTab === Tabs.COLORS ? "" : "max-h-[70vh] overflow-y-auto"}`}
          >
            {renderTabContent(selectedTab)}
          </div>

          <div className="mt-5 flex justify-center">
            <button
              className="form-button-general mr-3"
              onClick={() =>
                setUserIcon({
                  hue: userIconDefault.hue,
                  saturation: userIconDefault.saturation,
                  brightness: userIconDefault.brightness,
                  face: userIconDefault.face,
                  body: userIconDefault.body,
                  hat: userIconDefault.hat,
                })
              }
            >
              Reset
            </button>
            <button className="form-button-selected" onClick={() => saveAvatarChanges()}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AvatarCustom };
