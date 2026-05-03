import type { SpeedTestMetricId } from "./test.types";
import type { MinaIconName } from "@zcorvus/z-icons/react";

interface MetricCard {
  id: SpeedTestMetricId;
  invoke: string;
  unit: "Mbps" | "ms";
  icon: MinaIconName;
}

export type { MetricCard };
