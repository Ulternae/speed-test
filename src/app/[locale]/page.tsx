import { SpeedTestPage } from "@/features/speed-test/components/SpeedTestPage";
import { createPageMetadata } from "@/lib/metadata";

interface SpeedTestRouteProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: SpeedTestRouteProps) {
  const { locale } = await params;

  return createPageMetadata({
    locale,
    page: "speed_test",
  });
}

const SpeedTestRoute = async () => {
  return (
    <SpeedTestPage />
  );
};

export default SpeedTestRoute;
