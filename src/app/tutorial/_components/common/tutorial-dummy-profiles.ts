import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import type { CosmeticProps } from "@/features/cosmetics/types/cosmetic-props";
import { CosmeticTiers } from "@/features/cosmetics/types/cosmetic-tiers";
import { CosmeticTypes } from "@/features/cosmetics/types/cosmetic-types";

const gigaChad: CosmeticProps = {
  image: "manface.png",
  item_name: "Giga Chad",
  tier: CosmeticTiers.LEGENDARY,
  type: CosmeticTypes.FACE,
  top_position: -15,
  left_position: 0,
  scale: 0.5,
};

interface TutorialDummyProfile {
  username: string;
  cosmetics: UserIconCosmetics;
}

// The developers, shown as opponents on every round's results screen; each round adds its own
// guesses. Cosmetics are a snapshot of prod (2026-12-08) used as fallbacks; useDummyCosmetics
// swaps in live ones when it can.
const tutorialDummyProfiles: TutorialDummyProfile[] = [
  {
    username: "JapanVibes",
    cosmetics: {
      hue: 331,
      saturation: 255,
      brightness: 150,
      face: gigaChad,
      body: null,
      hat: {
        image: "sprout-one-leaf.png",
        item_name: "Sprout 4",
        tier: CosmeticTiers.COMMON,
        type: CosmeticTypes.HAT,
        top_position: -60,
        left_position: 5,
        scale: 0.2,
      },
    },
  },
  {
    username: "bartavius",
    cosmetics: {
      hue: 325,
      saturation: 159,
      brightness: 200,
      face: {
        image: "angry.png",
        item_name: "Angry",
        tier: CosmeticTiers.RARE,
        type: CosmeticTypes.FACE,
        top_position: -20,
        left_position: 2,
        scale: 0.5,
      },
      body: {
        image: "angel.png",
        item_name: "Wings",
        tier: CosmeticTiers.LEGENDARY,
        type: CosmeticTypes.BODY,
        top_position: 17.75,
        left_position: 0.5,
        scale: 0.643,
      },
      hat: {
        image: "rice-hat.png",
        item_name: "RICE HAT",
        tier: CosmeticTiers.LEGENDARY,
        type: CosmeticTypes.HAT,
        top_position: -46,
        left_position: 0,
        scale: 0.9,
      },
    },
  },
  {
    username: "1111111111",
    cosmetics: {
      hue: 3,
      saturation: 141,
      brightness: 92,
      face: gigaChad,
      body: {
        image: "tuxedo.png",
        item_name: "Tuxedo",
        tier: CosmeticTiers.EPIC,
        type: CosmeticTypes.BODY,
        top_position: 30,
        left_position: 0,
        scale: 0.44,
      },
      hat: {
        image: "aquarium.png",
        item_name: "Underwater",
        tier: CosmeticTiers.EPIC,
        type: CosmeticTypes.HAT,
        top_position: -20,
        left_position: 0,
        scale: 0.7,
      },
    },
  },
];

export { tutorialDummyProfiles };
export type { TutorialDummyProfile };
