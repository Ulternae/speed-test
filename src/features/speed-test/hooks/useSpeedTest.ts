import type SpeedTestEngine from "@cloudflare/speedtest";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CLOUDFLARE_SPEED_TEST_CONFIG,
  STAGE_PROGRESS_TARGETS,
} from "../constants/test.constants";
import {
  bitsPerSecondToMbps,
} from "../lib/speed-test.utils";
import type {
  SpeedGaugeMetric,
  SpeedTestDisplay,
  SpeedTestMetrics,
  SpeedTestPhase,
  SpeedTestProgress,
  ThroughputSamples,
  UseSpeedTestResult,
} from "../types/test.types";

const initialMetrics: SpeedTestMetrics = {
  ping: null,
  jitter: null,
  download: null,
  upload: null,
};

const initialDisplay: SpeedTestDisplay = {
  download: { value: 0, unit: "Mbps" },
  upload: { value: 0, unit: "Mbps" },
  ping: { value: 0, unit: "ms" },
};

const initialThroughputSamples: ThroughputSamples = {
  download: [],
  upload: [],
  ping: [],
};

const initialStageProgress: SpeedTestProgress = {
  latency: 0,
  download: 0,
  upload: 0,
};

const phaseLabels = ["latency", "download", "upload"] as const;
const TOTAL_PROGRESS_TARGET = Object.values(STAGE_PROGRESS_TARGETS).reduce((acc, value) => acc + value, 0);

const useSpeedTest = () => {

  const [stage, setStage] = useState<UseSpeedTestResult["stage"]>("idle");
  const [stageProgress, setStageProgress] = useState<SpeedTestProgress>(initialStageProgress);
  const [metrics, setMetrics] = useState<SpeedTestMetrics>(initialMetrics);
  const [throughputSamples, setThroughputSamples] = useState<ThroughputSamples>(initialThroughputSamples);
  const [display, setDisplay] = useState<SpeedTestDisplay>(initialDisplay);
  const [currentMetric, setCurrentMetric] = useState<SpeedGaugeMetric>("download");

  const latestStageRef = useRef<SpeedTestPhase>("idle");
  const engineRef = useRef<SpeedTestEngine | null>(null);

  const updateStage = useCallback((nextStage: SpeedTestPhase) => {
    latestStageRef.current = nextStage;
    setStage(nextStage);
  }, []);

  const applyResultsSnapshot = useCallback((engine: SpeedTestEngine) => {

    const latencyPoints = engine.results.getUnloadedLatencyPoints();
    const downloadPoints = engine.results.getDownloadBandwidthPoints();
    const uploadPoints = engine.results.getUploadBandwidthPoints();

    const ping = engine.results.getUnloadedLatency() ?? null;
    const jitter = engine.results.getUnloadedJitter() ?? null;
    const download = bitsPerSecondToMbps(engine.results.getDownloadBandwidth());
    const upload = bitsPerSecondToMbps(engine.results.getUploadBandwidth());

    setMetrics({ ping, jitter, download, upload });

    if (latestStageRef.current === "download") {
      const points = downloadPoints.map((point) => point.bps / 1_000_000);
      const latestValue = points.at(-1) ?? download ?? 0;

      setThroughputSamples((prev) => ({ ...prev, download: points }))
      setStageProgress((prev) => ({ ...prev, download: Math.min(points.length, STAGE_PROGRESS_TARGETS.download) }))
      setDisplay((prev) => ({ ...prev, download: { value: latestValue, unit: "Mbps" } }));
      setCurrentMetric("download");
      return;
    }

    if (latestStageRef.current === "upload") {
      const points = uploadPoints.map((point) => point.bps / 1_000_000);
      const latestValue = points.at(-1) ?? upload ?? 0;

      setThroughputSamples((prev) => ({ ...prev, upload: points }))
      setStageProgress((prev) => ({ ...prev, upload: Math.min(points.length, STAGE_PROGRESS_TARGETS.upload) }))
      setDisplay((prev) => ({ ...prev, upload: { value: latestValue, unit: "Mbps" } }));
      setCurrentMetric("upload");
      return;
    }

    if (latestStageRef.current === "latency") {
      const latestLatency = latencyPoints.at(-1) ?? ping ?? 0;

      setThroughputSamples((prev) => ({ ...prev, ping: latencyPoints }))
      setStageProgress((prev) => ({ ...prev, latency: Math.min(latencyPoints.length, STAGE_PROGRESS_TARGETS.latency) }))
      setDisplay((prev) => ({ ...prev, ping: { value: latestLatency, unit: "ms" } }));
      setCurrentMetric("ping");
      return;
    }

  }, []);

  const runTest = useCallback(async () => {
    engineRef.current?.pause();
    engineRef.current = null;

    setMetrics(initialMetrics);
    setDisplay(initialDisplay);
    setStageProgress(initialStageProgress);
    setThroughputSamples(initialThroughputSamples);
    setStage("idle");
    setCurrentMetric("download");

    try {
      const { default: SpeedTest } = await import("@cloudflare/speedtest");

      const engine = new SpeedTest(CLOUDFLARE_SPEED_TEST_CONFIG);

      engineRef.current = engine;

      engine.onResultsChange = ({ type }) => {

        const normalizedStage = phaseLabels.includes(type as (typeof phaseLabels)[number])
          ? (type as (typeof phaseLabels)[number])
          : latestStageRef.current;


        updateStage(normalizedStage);
        applyResultsSnapshot(engine);

      }

      engine.onFinish = (results) => {
        const { latency, download, upload } = STAGE_PROGRESS_TARGETS;

        applyResultsSnapshot(engine);
        updateStage("complete");
        setStageProgress((prev) => ({ ...prev, latency, download, upload }));

        const finalDownload = bitsPerSecondToMbps(
          results.getDownloadBandwidth(),
        );

        if (finalDownload !== null) {
          setDisplay((prev) => ({ ...prev, download: { value: finalDownload, unit: "Mbps" } }));
        }
      }

      engine.onError = () => {
        applyResultsSnapshot(engine);
        updateStage("error");
        setStageProgress((prev) => ({ ...prev, latency: 1, download: 1, upload: 1 }));
      };

      engine.play();

    } catch {
      updateStage("error");
      setStageProgress((prev) => ({ ...prev, latency: 1, download: 1, upload: 1 }));
    }
  }, [applyResultsSnapshot, updateStage]);

  useEffect(() => {
    return () => {
      engineRef.current?.pause();
    };
  }, []);

  const overallProgress = useMemo(() => {
    const { latency, download, upload } = stageProgress;
    const totalProgress = latency + download + upload;
    return (100 / TOTAL_PROGRESS_TARGET) * totalProgress;
  }, [stageProgress]);

  const hasResults =
    metrics.ping !== null ||
    metrics.download !== null ||
    metrics.upload !== null;

  return {
    stage,
    runTest,
    isRunning:
      stage === "latency" || stage === "download" || stage === "upload",
    overallProgress,
    stageProgress,
    metrics,
    throughputSamples,
    display,
    hasResults,
    currentMetric,
    setCurrentMetric
  };
};

export { useSpeedTest };