import { ZIcon } from "@zcorvus/z-icons/react";
import type { MetricCard as MetricCardType } from "../../types/metrics.types";
import CountUp from "react-countup";
import { useTranslations } from "next-intl";

const getDecimalPlaces = (value: string | number) => {
  const stringValue = String(value);

  if (!stringValue.includes(".")) return 0;

  return stringValue.split(".")[1].length;
};

const MetricCard = ({ id, invoke, unit, icon }: MetricCardType) => {
  const t = useTranslations("speed_test.page");
  const endValue = Number(invoke);
  const decimals = getDecimalPlaces(invoke);

  return (
    <article className="flex w-full sm:w-fit min-w-[150px] flex-col gap-2 rounded-sm border border-border bg-card px-4 py-4">
      <div className="flex items-center gap-2">
        <ZIcon name={icon} type="mina" className="size-4" />
        <p className="text-xs uppercase text-muted-foreground">
          {t(`metrics.${id}`)}
        </p>
      </div>

      <div className="flex items-end gap-2 justify-end">
        <span className="font-primary text-3xl leading-none">
          {!!endValue ? (
            <CountUp
              start={0}
              end={endValue}
              duration={1}
              decimals={decimals}
              decimal="."
              preserveValue
            />
          ) : (
            invoke
          )}
        </span>

        <span className="pb-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {unit}
        </span>
      </div>
    </article>
  );
};

export { MetricCard };
