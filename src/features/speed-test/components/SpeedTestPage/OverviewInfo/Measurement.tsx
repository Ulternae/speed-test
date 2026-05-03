import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/cn";
import { useTranslations } from "next-intl";

interface MeasurementProps {
  isRunning: boolean;
  hasResults: boolean;
}

const Measurement = ({ isRunning, hasResults }: MeasurementProps) => {
  const t = useTranslations("speed_test.page");
  const statusKey = isRunning
    ? "running"
    : hasResults
      ? "ready_new"
      : "ready_start";

  return (
    <Card className="px-4 w-full">
      <div className="flex justify-between items-center">
        <h1 className="text-foreground uppercase text-sm">
          {t("measurement.title")}
        </h1>
      </div>

      <h1 className="text-foreground text-sm">{t("measurement.node_title")}</h1>
      <p className="text-sm text-muted-foreground leading-tight">
        {t("measurement.node_description")}
      </p>
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "w-2 h-2 rounded-full",
            isRunning ? "bg-warning animate-pulse" : "bg-green-500",
          )}
        />
        <h1
          className={cn(
            "text-sm",
            isRunning ? "text-warning" : "text-foreground",
          )}
        >
          {t(`measurement.status.${statusKey}`)}
        </h1>
      </div>
      <Separator />
      <h1 className="text-foreground uppercase text-sm">
        {t("measurement.methodology_title")}
      </h1>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <div className="size-2 min-w-2 mt-1.5 min-h-2 rounded-full bg-primary" />
          <h1 className="text-muted-foreground text-sm leading-tight">
            {t("measurement.methodology.latency")}
          </h1>
        </div>
        <div className="flex gap-2">
          <div className="size-2 min-w-2 mt-1.5 min-h-2 rounded-full bg-primary" />
          <h1 className="text-muted-foreground text-sm leading-tight">
            {t("measurement.methodology.download")}
          </h1>
        </div>
        <div className="flex gap-2">
          <div className="size-2 min-w-2 mt-1.5 min-h-2 rounded-full bg-primary" />
          <h1 className="text-muted-foreground text-sm leading-tight">
            {t("measurement.methodology.upload")}
          </h1>
        </div>
      </div>
    </Card>
  );
};

export { Measurement };
