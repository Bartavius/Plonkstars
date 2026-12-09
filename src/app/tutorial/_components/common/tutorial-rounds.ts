import { roundFiveDummyUsers } from "@/app/tutorial/_components/round-five/round-five-dummy-users";
import { roundFive } from "@/app/tutorial/_components/round-five/round-five-config";
import { roundFourDummyUsers } from "@/app/tutorial/_components/round-four/round-four-dummy-users";
import { roundFour } from "@/app/tutorial/_components/round-four/round-four-config";
import { roundOneDummyUsers } from "@/app/tutorial/_components/round-one/round-one-dummy-users";
import { roundOne } from "@/app/tutorial/_components/round-one/round-one-config";
import { roundThreeDummyUsers } from "@/app/tutorial/_components/round-three/round-three-dummy-users";
import { roundThree } from "@/app/tutorial/_components/round-three/round-three-config";
import { roundTwoDummyUsers } from "@/app/tutorial/_components/round-two/round-two-dummy-users";
import { roundTwo } from "@/app/tutorial/_components/round-two/round-two-config";
import type { TutorialDummyUser } from "@/app/tutorial/_components/common/tutorial-results";
import type { TutorialRound } from "@/features/tutorial/types/tutorial-round";

interface TutorialRoundEntry {
  round: TutorialRound;
  dummies: TutorialDummyUser[];
}

// In play order.
const tutorialRounds: TutorialRoundEntry[] = [
  { round: roundOne, dummies: roundOneDummyUsers },
  { round: roundTwo, dummies: roundTwoDummyUsers },
  { round: roundThree, dummies: roundThreeDummyUsers },
  { round: roundFour, dummies: roundFourDummyUsers },
  { round: roundFive, dummies: roundFiveDummyUsers },
];

export { tutorialRounds };
