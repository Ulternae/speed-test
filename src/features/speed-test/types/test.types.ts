type SpeedTestProgressStage = "latency" | "download" | "upload";

type SpeedTestPhase = "idle" | SpeedTestProgressStage | "complete" | "error";

type SpeedGaugeMetric = "download" | "upload" | "ping";

interface SpeedTestMetrics {
  ping: number | null;
  jitter: number | null;
  download: number | null;
  upload: number | null;
}

type SpeedTestMetricId = keyof SpeedTestMetrics;

interface ThroughputSamples {
  download: number[];
  upload: number[];
  ping: number[];
}

interface SpeedTestProgress {
  latency: number;
  download: number;
  upload: number;
}

type SpeedTestDisplay = Record<SpeedGaugeMetric, {
  value: number;
  unit: "Mbps" | "ms";
}>

interface TransferProgressSnapshot {
  currentMbps: number;
  bytesTransferred: number;
  progress: number;
}

interface TransferResult {
  mbps: number;
  bytesTransferred: number;
  elapsedSeconds: number;
}

interface LatencyResult {
  average: number;
  jitter: number;
  samples: number[];
}

interface SpeedTestCopy {
  header: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  actions: {
    start: string;
    restart: string;
    running: string;
  };
  stages: Record<SpeedTestPhase, string>;
  descriptions: Record<SpeedTestPhase, string>;
  metrics: {
    download: string;
    upload: string;
    ping: string;
    jitter: string;
  };
  panels: {
    progress: string;
    quality: string;
    telemetry: string;
    telemetryDescription: string;
    node: string;
    methodology: string;
  };
  quality: {
    standby: string;
    limited: string;
    fair: string;
    good: string;
    excellent: string;
    description: string;
  };
  node: {
    title: string;
    description: string;
    ready: string;
    active: string;
  };
  badges: {
    noHistory: string;
    browserBased: string;
  };
  methodology: string[];
  error: {
    title: string;
    description: string;
  };
  units: {
    speed: string;
    latency: string;
  };
}

interface UseSpeedTestResult {
  stage: SpeedTestPhase;
  metrics: SpeedTestMetrics;
  currentMetric: SpeedGaugeMetric;
  display: SpeedTestDisplay;
  overallProgress: number;
  stageProgress: number;
  throughputSamples: number[];
  hasResults: boolean;
  isRunning: boolean;
  errorMessage: string | null;
  runTest: () => Promise<void>;
}

export type {
  SpeedTestProgress,
  ThroughputSamples,
  LatencyResult,
  SpeedGaugeMetric,
  SpeedTestCopy,
  SpeedTestDisplay,
  SpeedTestMetrics,
  SpeedTestPhase,
  SpeedTestProgressStage,
  TransferProgressSnapshot,
  TransferResult,
  UseSpeedTestResult,
  SpeedTestMetricId
};