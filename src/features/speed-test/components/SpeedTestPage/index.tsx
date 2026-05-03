"use client";

import { Progress } from "@/components/ui/progress";
import { gaugeTabs, metricCards } from "../../constants/metrics.constants";
import { MetricCard } from "./MetricCard";
import { SpeedGauge } from "./SpeedGauge";
import { LiveTelemetry } from "./OverviewInfo/LiveTelemetry";
import { SpeedTestState } from "./OverviewInfo/SpeedTestState";
import { Measurement } from "./OverviewInfo/Measurement";
import { useSpeedTest } from "../../hooks/useSpeedTest";
import { formatMetricValue } from "../../lib/speed-test.utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { ZIcon } from "@zcorvus/z-icons/react";
import { useTranslations } from "next-intl";

const SpeedTestPage = () => {
  const t = useTranslations("speed_test.page");

  const {
    stage,
    metrics,
    currentMetric,
    setCurrentMetric,
    display,
    overallProgress,
    throughputSamples,
    isRunning,
    hasResults,
    runTest,
  } = useSpeedTest();

  return (
    <main className="mx-auto flex flex-wrap justify-center w-full h-full max-w-[1300px] gap-x-8 gap-y-16 overflow-y-auto overflow-x-hidden">
      <section className="flex flex-col flex-1 gap-8 lg:gap-10">
        <header className="flex flex-wrap gap-y-4 gap-x-4 justify-between  max-w-[500px] md:max-w-[630px] mx-auto w-full">
          <div className="flex flex-col gap-2 w-fit">
            <h1 className="text-4xl uppercase font-secondary border-b border-primary pb-1">
              {t("title")}
            </h1>
            <h1 className="text-primary uppercase text-sm">{t("subtitle")}</h1>
          </div>
          <div className="ml-auto">
            {hasResults && (
              <div className="flex gap-2 b rounded-lg h-auto bg-input-30 px-0.5 py-0.5 w-[220px]">
                {gaugeTabs.map((tab) => {
                  const isActive = currentMetric === tab.value;
                  return (
                    <button
                      key={tab.value}
                      onClick={() => setCurrentMetric(tab.value)}
                      className={cn(
                        "cursor-pointer flex items-center justify-center gap-1 px-2 py-1 h-auto group overflow-hidden",
                        "transition-[flex-basis] duration-300 ease-in-out",
                        isActive
                          ? "basis-32 border border-border rounded-lg bg-muted"
                          : "basis-10",
                      )}
                    >
                      <ZIcon
                        type="mina"
                        name={tab.icon}
                        className={cn(
                          "size-4 text-muted-foreground group-hover:text-foreground",
                          isActive && "text-foreground",
                        )}
                      />

                      <h1
                        className={cn(
                          "text-sm text-foreground font-medium",
                          !isActive && "hidden",
                        )}
                      >
                        {t(`metrics.${tab.value}`)}
                      </h1>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </header>

        <section className="relative flex flex-wrap flex-col justify-center h-full items-center">
          <div className="grid place-content-center pb-6">
            <SpeedGauge
              display={display}
              currentMetric={currentMetric}
              onStart={runTest}
            />
          </div>
        </section>

        <section className=" max-w-[500px] md:max-w-[630px] mx-auto w-full">
          <div className="flex justify-end w-full">
            {!isRunning && hasResults && (
              <Button className="w-fit" variant={"secondary"} onClick={runTest}>
                {t("actions.restart")}
              </Button>
            )}
          </div>
        </section>
        <footer className="flex flex-col gap-8  max-w-[500px] md:max-w-[630px] mx-auto">
          <div
            className={cn(
              "flex justify-between items-center gap-1 opacity-0",
              (isRunning || hasResults) && "opacity-100",
            )}
          >
            <ZIcon type="mina" name="cast-screen" />
            <Progress
              className="transition-all duration-300 rounded-lg h-1 flex-1"
              value={overallProgress}
            />
            <h3 className="text-primary uppercase text-sm transition-all duration-300">
              {Math.round(overallProgress)}%
            </h3>
          </div>
          <div className="flex max-lg:max-w-[500px] justify-center gap-2 flex-wrap">
            {metricCards.map((metric) => {
              const value = metrics[metric.id];
              return (
                <MetricCard
                  key={metric.id}
                  id={metric.id}
                  invoke={formatMetricValue(value, metric.unit)}
                  unit={metric.unit}
                  icon={metric.icon}
                />
              );
            })}
          </div>
        </footer>
      </section>
      <aside className="flex flex-col h-full gap-8 w-fit max-w-sm xl:max-w-[500px]">
        <SpeedTestState stage={stage} downloadMbps={metrics["download"]} />
        <LiveTelemetry
          throughputSamples={throughputSamples}
          currentMetric={currentMetric}
        />
        <Measurement isRunning={isRunning} hasResults={hasResults} />
      </aside>
    </main>
  );
};

export { SpeedTestPage };
