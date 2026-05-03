import { cn } from "@/lib/utils/cn";
import { useId, useState } from "react";
import { getSpeedGaugePercent } from "../../lib/speed-test.utils";
import { SpeedGaugeMetric, SpeedTestDisplay } from "../../types/test.types";
import {
  gaugeMetricsColor,
  metricLabels,
} from "../../constants/metrics.constants";
import { Selector } from "./Icon/Selector";
import CountUp from "react-countup";
import { ZIcon } from "@zcorvus/z-icons/react";
import { useTranslations } from "next-intl";

const size = 280;
const strokeWidthFinal = 20;
const strokeWidthReduced = 4;
const overlayStrokeWidth = 50;

const FULL_PERCENT = 100;
const REDUCED_PERCENT = 80;

const metricStrokeColors: Record<SpeedGaugeMetric, string> = {
  download: "var(--chart-2)",
  upload: "var(--chart-3)",
  ping: "var(--chart-1)",
};

interface SpeedGaugeProps {
  display: SpeedTestDisplay;
  currentMetric: SpeedGaugeMetric;
  onStart: () => void;
}

const SpeedGauge = ({ display, currentMetric, onStart }: SpeedGaugeProps) => {
  const t = useTranslations("speed_test.page");
  const gradientId = useId().replace(/:/g, "");
  const [startTest, setStartTest] = useState(false);
  const { value, unit } = display[currentMetric];

  const currentValue = display[currentMetric].value;
  const strokeWidth = startTest ? strokeWidthFinal : strokeWidthReduced;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const fullPercent = FULL_PERCENT;
  const reducedPercent = REDUCED_PERCENT;

  const fullDash = (fullPercent / 100) * circumference;
  const currentDash =
    ((startTest ? reducedPercent : fullPercent) / 100) * circumference;

  const removed = fullDash - currentDash;
  const offset = -removed / 2;

  const currentValuePercent =
    getSpeedGaugePercent(display[currentMetric].value) ?? 0;
  const overlayPercent = currentValuePercent * 0.8;

  const selectorAngle = -140 + (overlayPercent * 280) / 80;

  const overlayRadius = radius - (overlayStrokeWidth - strokeWidth) / 2;
  const overlayCircumference = 2 * Math.PI * overlayRadius;
  const overlayCurrentDash = (reducedPercent / 100) * overlayCircumference;
  const overlayBaseOffset = -(overlayCircumference - overlayCurrentDash) / 2;
  const overlayDash = (overlayPercent / 100) * overlayCircumference;
  const overlayStartOffset = overlayBaseOffset;
  const overlayOuterEdge = overlayRadius + overlayStrokeWidth / 2;
  const overlayInnerEdge = overlayRadius - overlayStrokeWidth / 2;
  const overlayColor = metricStrokeColors[currentMetric];

  return (
    <div
      onClick={() => setStartTest((prev) => !prev)}
      className={cn(
        "cursor-pointer relative group hover:shadow-[0_0_20px_0px_rgba(var(--primary))] hover:shadow-primary transition-all duration-300 rounded-full ",
        startTest && "pointer-events-none shadow-none hover:shadow-none",
      )}
    >
      <svg width={size} height={size}>
        <defs>
          <radialGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            cx={center}
            cy={center}
            r={overlayOuterEdge}
          >
            <stop
              offset={`${(overlayInnerEdge / overlayOuterEdge) * 90}%`}
              stopColor="transparent"
              stopOpacity="0"
            />
            <stop offset="80%" stopColor={overlayColor} stopOpacity="0.3" />
            <stop offset="95%" stopColor={overlayColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={overlayColor} stopOpacity="1" />
          </radialGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
          className={cn(
            "stroke-border",
            startTest ? "stroke-border" : "stroke-primary",
          )}
          strokeDasharray={`${currentDash} ${circumference}`}
          strokeDashoffset={offset}
          transform={`rotate(90 ${size / 2} ${size / 2})`}
          style={{
            transition:
              "stroke-dasharray 700ms ease, stroke-dashoffset 700ms ease",
          }}
        />

        {startTest && (
          <circle
            key={currentMetric}
            cx={center}
            cy={center}
            r={overlayRadius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={overlayStrokeWidth}
            strokeLinecap="butt"
            strokeDasharray={`${overlayDash} ${overlayCircumference}`}
            strokeDashoffset={overlayStartOffset}
            transform={`rotate(90 ${center} ${center})`}
            style={{
              transition: "stroke-dasharray 700ms ease",
            }}
          />
        )}
      </svg>

      {startTest &&
        metricLabels.map(({ value, style }) => (
          <p
            key={value}
            className={cn(
              "text-sm px-1 font-secondary leading-tight absolute",
              currentValue >= value
                ? "text-foreground/90"
                : "text-muted-foreground",
            )}
            style={style}
          >
            {value}
          </p>
        ))}

      {!startTest && (
        <button
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full cursor-pointer"
          disabled={startTest}
          onClick={onStart}
        >
          <h1 className="text-4xl uppercase font-secondary text-primary/70 group-hover:text-primary transition-all duration-300">
            {t("actions.start")}
          </h1>
        </button>
      )}

      {startTest && (
        <div className="absolute -bottom-[24px] left-1/2 -translate-x-1/2 rounded-full cursor-pointer flex flex-col gap-2">
          <h1
            className={cn(
              "text-4xl font-light uppercase border-b-2   ",
              gaugeMetricsColor[currentMetric],
              "text-foreground",
            )}
          >
            <CountUp
              start={0}
              end={value}
              decimals={2}
              duration={1}
              preserveValue={true}
            />
          </h1>
          <div className="flex items-end justify-center gap-1">
            <p
              className={cn(
                "text-center uppercase text-xs",
                gaugeMetricsColor[currentMetric],
              )}
            >
              {t(`metrics.${currentMetric}`)}
            </p>
            <ZIcon
              type="mina"
              name={"chevron-right"}
              className="size-3 self-center text-xs text-muted-foreground"
            />
            <p className="text-xs text-muted-foreground">{unit}</p>
          </div>
        </div>
      )}

      {startTest && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <Selector
            className={cn(
              "transition-transform duration-300 ease-out stroke-0",
              gaugeMetricsColor[currentMetric],
            )}
            style={{ transform: `rotate(${selectorAngle}deg)` }}
          />
        </div>
      )}
    </div>
  );
};

export { SpeedGauge };
