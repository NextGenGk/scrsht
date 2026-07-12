"use client";

import { useState } from "react";
import Image from "next/image";

type Screenshot = {
  id: string;
  blobUrl: string;
  fileName: string;
  sizeBytes: number;
  createdAt: string;
};

export default function ScreenshotGrid({
  initialScreenshots,
}: {
  initialScreenshots: Screenshot[];
}) {
  const [screenshots, setScreenshots] = useState(initialScreenshots);
  const [active, setActive] = useState<Screenshot | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    const res = await fetch(`/api/screenshots/${id}`, { method: "DELETE" });
    if (res.ok) {
      setScreenshots((prev) => prev.filter((s) => s.id !== id));
      if (active?.id === id) setActive(null);
    }
    setDeletingId(null);
  }

  if (screenshots.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-800 py-24 text-center text-neutral-500">
        No screenshots yet. Press your hotkey to capture one.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {screenshots.map((s) => (
          <div
            key={s.id}
            className="group relative overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900"
          >
            <button
              onClick={() => setActive(s)}
              className="block w-full"
            >
              <Image
                src={s.blobUrl}
                alt={s.fileName}
                width={400}
                height={250}
                className="h-40 w-full object-cover transition-opacity group-hover:opacity-80"
                unoptimized
              />
            </button>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-neutral-400">
              <span>{new Date(s.createdAt).toLocaleString()}</span>
              <button
                onClick={() => handleDelete(s.id)}
                disabled={deletingId === s.id}
                className="text-neutral-500 hover:text-red-400 disabled:opacity-50"
              >
                {deletingId === s.id ? "..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setActive(null)}
        >
          <img
            src={active.blobUrl}
            alt={active.fileName}
            className="max-h-full max-w-full rounded-lg"
          />
        </div>
      )}
    </>
  );
}
