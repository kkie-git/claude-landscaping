import { FaUserClock, FaMoneyBillWave, FaPersonCircleQuestion, FaSunPlantWilt } from "react-icons/fa6";
import type { ProblemItem } from "../types";

export const problems: ProblemItem[] = [
  {
    id: "no-shows",
    title: "Crews that never show up",
    description:
      "Tired of waiting around for a landscaper who cancels last minute or simply doesn't show? We show up when we say we will.",
    icon: FaUserClock,
  },
  {
    id: "unclear-pricing",
    title: "Surprise invoices",
    description:
      "Vague quotes that balloon once the work starts. We provide clear, itemized pricing before a single shovel hits the ground.",
    icon: FaMoneyBillWave,
  },
  {
    id: "inconsistent-quality",
    title: "Inconsistent quality",
    description:
      "A different crew every visit means inconsistent results. Our dedicated teams learn your property and maintain a consistent standard.",
    icon: FaPersonCircleQuestion,
  },
  {
    id: "dying-landscape",
    title: "A landscape that struggles anyway",
    description:
      "Following generic maintenance schedules that ignore your soil, sun exposure, and plant types leads to stressed lawns and gardens.",
    icon: FaSunPlantWilt,
  },
];
