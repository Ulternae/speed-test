import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { UseSpeedTestResult } from "../../../types/test.types";
import { getConnectionQualityKey } from "../../../lib/speed-test.utils";
import { useTranslations } from "next-intl";

interface SpeedTestStateProps {
  stage: UseSpeedTestResult["stage"];
  downloadMbps: number | null;
}

const SpeedTestState = ({ stage, downloadMbps }: SpeedTestStateProps) => {
  const t = useTranslations("speed_test.page");

  const isCompleted = stage === "complete";
  const quality = getConnectionQualityKey(downloadMbps);

  return (
    <Card className="px-4 w-full">
      <div className="flex justify-between items-center">
        <h1 className="text-foreground uppercase text-sm">
          {t("panels.quality")}
        </h1>
        {isCompleted && (
          <Badge
            variant={"outline"}
            className="capitalize border-success text-success"
          >
            {t(`quality.${quality}`)}
          </Badge>
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-tight">
        {t("panels.quality_description")}
      </p>
    </Card>
  );
};

export { SpeedTestState };
