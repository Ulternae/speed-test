"use client";

import { SpeedGaugeMetric } from "@/features/speed-test/types/test.types";
import { Area, AreaChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTranslations } from "next-intl";

const metricChartColors: Record<SpeedGaugeMetric, string> = {
  download: "var(--chart-2)",
  upload: "var(--chart-3)",
  ping: "var(--chart-1)",
};

interface LiveTelemetryChartProps {
  data: number[];
  currentMetric: SpeedGaugeMetric;
}

const LiveTelemetryChart = ({
  data,
  currentMetric,
}: LiveTelemetryChartProps) => {
  const t = useTranslations("speed_test.page");
  const chartConfig = {
    value: {
      label: t("telemetry.value"),
      color: "var(--chart-2)",
    },
  };

  const chartData = data.map((value, index) => ({ sample: index + 1, value }));
  const chartColor = metricChartColors[currentMetric];

  return (
    <ChartContainer config={chartConfig} className="h-full w-full">
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="fillTelemetry" x1="0" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor={chartColor} stopOpacity={0.45} />
            <stop offset="100%" stopColor={chartColor} stopOpacity={0.04} />
          </linearGradient>
        </defs>

        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              hideLabel
              formatter={(value) => (
                <div className="flex items-center gap-1">
                  <span className="text-primary capitalize">
                    {t(`metrics.${currentMetric}`)}
                  </span>
                  <span className="text-foreground">
                    {Number(value).toFixed(2)}
                  </span>
                </div>
              )}
            />
          }
        />

        <Area
          type="monotone"
          dataKey="value"
          stroke={chartColor}
          strokeWidth={2.5}
          fill="url(#fillTelemetry)"
          dot={false}
          activeDot={false}
        />
      </AreaChart>
    </ChartContainer>
  );
};

export { LiveTelemetryChart };
