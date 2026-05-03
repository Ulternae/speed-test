import { VALUES_METRICS } from "../constants/metrics.constants";

const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max);
};

const bitsPerSecondToMbps = (value?: number | null) => {
  if (!value || !Number.isFinite(value)) {
    return null;
  }

  return value / 1_000_000;
};

const formatMetricValue = (value: number | null, unit: "Mbps" | "ms") => {
  if (value === null || !Number.isFinite(value)) {
    return "═";
  }

  if (unit === "ms") {
    if (value < 10) return value.toFixed(1);
    return value.toFixed(0);
  }

  if (value < 10) return value.toFixed(2);
  if (value < 100) return value.toFixed(1);

  return value.toFixed(0);
};

const getConnectionQualityKey = (downloadMbps: number | null) => {
  if (downloadMbps === null) return "standby" as const;
  if (downloadMbps >= 300) return "excellent" as const;
  if (downloadMbps >= 100) return "good" as const;
  if (downloadMbps >= 35) return "fair" as const;
  return "limited" as const;
};

const getSpeedGaugePercent = (value: number) => {

  const n = VALUES_METRICS.length;

  if (value < VALUES_METRICS[0] || value > VALUES_METRICS[n - 1]) {
    return null;
  }

  for (let i = 0; i < n - 1; i++) {
    const a = VALUES_METRICS[i];
    const b = VALUES_METRICS[i + 1];

    if (value >= a && value <= b) {
      return (100 / (n - 1)) * (i + (value - a) / (b - a));
    }
  }

  return null;

};

export {
  bitsPerSecondToMbps,
  clamp,
  formatMetricValue,
  getConnectionQualityKey,
  getSpeedGaugePercent,
};