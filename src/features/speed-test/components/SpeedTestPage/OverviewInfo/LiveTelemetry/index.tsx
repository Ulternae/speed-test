import { Card } from "@/components/ui/card";
import {
  SpeedGaugeMetric,
  ThroughputSamples,
} from "@/features/speed-test/types/test.types";
import { useTranslations } from "next-intl";
import { LiveTelemetryChart } from "./Chart";

interface LiveTelemetryProps {
  throughputSamples: ThroughputSamples;
  currentMetric: SpeedGaugeMetric;
}

const LiveTelemetry = ({
  throughputSamples,
  currentMetric,
}: LiveTelemetryProps) => {
  const t = useTranslations("speed_test.page");
  const data = throughputSamples[currentMetric];

  return (
    <Card className="px-4 w-full">
      <div className="flex justify-between items-center">
        <h1 className="text-foreground uppercase text-sm">
          {t("panels.telemetry")}
        </h1>
      </div>
      <p className="text-sm text-muted-foreground leading-tight">
        {t("panels.telemetry_description")}
      </p>
      <div className="max-h-[100px] bg-muted rounded-sm">
        <LiveTelemetryChart currentMetric={currentMetric} data={data} />
      </div>
    </Card>
  );
};

export { LiveTelemetry };
