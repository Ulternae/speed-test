import { MinaIconName } from "@zcorvus/z-icons/react";
import { MetricCard } from "../types/metrics.types";
import { SpeedGaugeMetric, SpeedTestPhase } from "../types/test.types";

const metricCards: MetricCard[] = [
  {
    id: "download",
    invoke: "═",
    unit: "Mbps",
    icon: "chevron-down",
  },
  {
    id: "upload",
    invoke: "═",
    unit: "Mbps",
    icon: "chevron-up",
  },
  {
    id: "ping",
    invoke: "═",
    unit: "ms",
    icon: "wifi",
  },
  {
    id: "jitter",
    invoke: "═",
    unit: "ms",
    icon: "move-horizontal",
  },
] as const;

const metricsCardsColor: Record<SpeedTestPhase, string> = {
  latency: "bg-chart-1",
  download: "bg-chart-2",
  upload: "bg-chart-3",
  idle: "bg-chart-4",
  complete: "bg-chart-5",
  error: "bg-destructive",
};

const gaugeMetricsColor: Record<SpeedGaugeMetric, string> = {
  download: "stroke-chart-2 border-b-chart-2 text-chart-2",
  upload: "stroke-chart-3 border-b-chart-3 text-chart-3",
  ping: "stroke-chart-1 border-b-chart-1 text-chart-1",
};

const metricLabels = [
  { value: 0, style: { bottom: 48, left: 62 } },
  { value: 5, style: { bottom: 98, left: 28 } },
  { value: 10, style: { top: 104, left: 28 } },
  { value: 50, style: { top: 50, left: 64 } },
  {
    value: 100,
    style: { top: 24, left: "50%", transform: "translateX(-50%)" },
  },
  { value: 250, style: { top: 50, right: 64 } },
  { value: 500, style: { top: 104, right: 28 } },
  { value: 750, style: { bottom: 98, right: 28 } },
  { value: 1000, style: { bottom: 48, right: 62 } },
] as const;

const gaugeTabs: { value: SpeedGaugeMetric; icon: MinaIconName }[] = [
  { value: "download", icon: "download" },
  { value: "upload", icon: "upload" },
  { value: "ping", icon: "wifi" },
] as const;

const VALUES_METRICS = [0, 5, 10, 50, 100, 250, 500, 750, 1000] as const;

export {
  metricCards,
  metricsCardsColor,
  VALUES_METRICS,
  gaugeMetricsColor,
  metricLabels,
  gaugeTabs,
};
