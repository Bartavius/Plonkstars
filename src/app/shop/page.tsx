"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaQuestionCircle } from "react-icons/fa";
import { useDispatch } from "react-redux";

import { Loading } from "@/components/primitives/loading";
import { Popup } from "@/components/primitives/popup";
import { ProtectedRoutes } from "@/features/auth/components/protected-routes";
import type { CosmeticProps } from "@/features/cosmetics/types/cosmetic-props";
import type { CosmeticTiers } from "@/features/cosmetics/types/cosmetic-tiers";
import { useCurrentUser } from "@/features/user/lib/use-current-user";
import { api } from "@/services/api";
import { getErrorResponse } from "@/services/api-error";
import { setCoins } from "@/store/user-slice";

export default function Page() {
  const [message, _setMessage] = useState<React.ReactNode>();
  const [update, setUpdate] = useState<number>(0);
  const [type, setType] = useState("");
  const [response, setResponse] = useState<Response | null>(null);
  const [crates, setCrates] = useState<Crate[]>();
  const router = useRouter();

  const setMessage = (message: React.ReactNode) => {
    _setMessage(message);
    setUpdate((prev) => prev + 1);
  };

  const dispatch = useDispatch();
  const { coins: userCoins } = useCurrentUser();
  const coins = userCoins ?? 0;

  const buyCrate = async (name: string) => {
    try {
      const response = await api.post("/cosmetics/crates/buy", { crate: name });
      dispatch(setCoins(response.data.coins));
      setResponse(response.data);
      setType("success");
      setUpdate((prev) => prev + 1);
    } catch (err) {
      const errorMsg =
        getErrorResponse(err)?.data?.message || "Failed to purchase crate. Please try again.";
      setMessage(errorMsg);
      setType("error");
    }
  };

  useEffect(() => {
    async function fetchCrates() {
      const response = await api.get("/cosmetics/crates/shop");
      setCrates(response.data);
    }
    fetchCrates();
  }, []);

  if (!crates) {
    return (
      <ProtectedRoutes>
        <Loading />
      </ProtectedRoutes>
    );
  }

  return (
    <ProtectedRoutes>
      <div className="navbar-buffer" />
      <Popup update={update} type={type === "success" ? null : type}>
        {message}
        {response && type == "success" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div
              className={`w-[50%] h-[60%] p-6 ${
                rarityColors[response.cosmetic?.tier ?? response.tier ?? "COMMON"]
              } rounded-xl shadow-2xl text-center animate-reward-pop relative`}
            >
              <h2 className="text-2xl font-bold mb-4">
                {response.refund === undefined &&
                  response.cosmetic === undefined &&
                  "You got nothing! womp womp"}
                {response.refund !== undefined
                  ? `You've unlocked a duplicate ${response.cosmetic ? response.cosmetic.item_name : `${response.tier} cosmetic`}`
                  : response.cosmetic && `${response.cosmetic.tier} Cosmetic Unlocked!`}
                {response.tier === "COINS" && `You've won...`}
              </h2>
              <div className="w-full h-64 flex justify-center items-center">
                {response.cosmetic && response.refund != undefined ? (
                  <img
                    src={`/cosmetics/${response.cosmetic.type}/${response.cosmetic.image}`}
                    alt={response.cosmetic.image.toString()}
                    className="h-full w-full object-contain pixelated"
                  />
                ) : (
                  response.refund && (
                    <img
                      src="/cosmetics/coin.png"
                      alt="coin"
                      className="h-full w-full object-contain pixelated"
                    />
                  )
                )}
              </div>
              <p className="text-4xl font-bold text-black mt-5">
                {response.refund
                  ? `${response.refund} coins`
                  : response.cosmetic && response.cosmetic.item_name}
              </p>
            </div>
          </div>
        )}
      </Popup>

      <div className="max-w-xl mx-auto mt-8 font-sans text-gray-900">
        <div className="mb-6 text-center text-3xl font-bold">Shop</div>

        <div className="mb-4 text-center text-lg font-semibold text-gray-700">
          Coins: {coins}{" "}
          <FaQuestionCircle
            className="inline"
            title="Get coins from playing the daily, both placement and score award points!"
          />
        </div>

        <div className="mb-4 text-center text-sm font-semibold text-gray-600">
          To see your cosmetics, go to the{" "}
          <a className="link" onClick={() => router.push("/customize")}>
            Customization
          </a>{" "}
          page.
        </div>

        <div className="flex flex-col gap-4">
          {crates.map((crate: Crate) => (
            <div
              key={crate.name}
              className={`flex justify-between items-center px-6 py-4 rounded-lg shadow cursor-pointer transform transition duration-150 hover:scale-105 hover:shadow-lg`}
              onClick={() => buyCrate(crate.name)}
            >
              <div className="text-lg font-semibold">{crate.name}</div>
              <div className="text-lg font-semibold">{crate.price} coins</div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedRoutes>
  );
}

interface Response {
  cosmetic: CosmeticProps | undefined;
  refund: number | undefined;
  tier: CosmeticTiers | "COINS" | undefined;
  message: string | undefined;
}

interface Crate {
  name: string; // will need image name later
  price: number;
  items: CrateItems[];
}

interface CrateItems {
  tier: CosmeticTiers;
  weight: number;
}

const rarityColors: Record<CosmeticTiers | "COINS", string> = {
  COINS: "bg-orange-300 text-orange-900",
  COMMON: "bg-gray-300 text-gray-800",
  UNCOMMON: "bg-green-300 text-green-900",
  RARE: "bg-blue-400 text-blue-900",
  EPIC: "bg-purple-400 text-purple-900",
  LEGENDARY: "bg-yellow-400 text-yellow-900 font-bold",
};

const darkerRarityColors: Record<CosmeticTiers, string> = {
  COMMON: "bg-gray-500 text-gray-800",
  UNCOMMON: "bg-green-600 text-green-900",
  RARE: "bg-blue-600 text-blue-900",
  EPIC: "bg-purple-600 text-purple-900",
  LEGENDARY: "bg-yellow-600 text-yellow-900 font-bold",
};
