import { prisma } from "@/lib/prisma";
import ScreenshotGrid from "./ScreenshotGrid";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const screenshots = await prisma.screenshot.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-10 text-neutral-100">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-baseline justify-between">
          <h1 className="text-xl font-medium">Screenshot Vault</h1>
          <span className="text-sm text-neutral-500">
            {screenshots.length} screenshot{screenshots.length === 1 ? "" : "s"}
          </span>
        </div>

        <ScreenshotGrid
          initialScreenshots={screenshots.map((s) => ({
            ...s,
            createdAt: s.createdAt.toISOString(),
          }))}
        />
      </div>
    </main>
  );
}
