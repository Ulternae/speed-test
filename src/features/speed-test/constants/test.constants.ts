import type { ConfigOptions } from "@cloudflare/speedtest";

const SPEED_TEST_PROGRESS_STAGES = ["latency", "download", "upload"] as const;

const STAGE_PROGRESS_TARGETS = {
  latency: 12,
  download: 18,
  upload: 12,
} as const;

const CLOUDFLARE_SPEED_TEST_CONFIG = {
  autoStart: false,
  measureDownloadLoadedLatency: false,
  measureUploadLoadedLatency: false,
  bandwidthFinishRequestDuration: 1200,
  bandwidthMinRequestDuration: 50,
  measurements: [
    { type: "latency", numPackets: 1 },
    { type: "download", bytes: 1e5, count: 1, bypassMinDuration: true },
    { type: "latency", numPackets: 12 },
    { type: "download", bytes: 1e5, count: 6 },
    { type: "download", bytes: 1e6, count: 6 },
    { type: "upload", bytes: 1e5, count: 6 },
    { type: "upload", bytes: 1e6, count: 5 },
    { type: "download", bytes: 1e7, count: 4 },
    { type: "upload", bytes: 1e7, count: 3 },
    { type: "download", bytes: 2.5e7, count: 2 },
  ],
} satisfies ConfigOptions;

export {
  CLOUDFLARE_SPEED_TEST_CONFIG,
  SPEED_TEST_PROGRESS_STAGES,
  STAGE_PROGRESS_TARGETS,
};