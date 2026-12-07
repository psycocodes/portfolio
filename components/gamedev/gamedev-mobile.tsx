"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { loadGameDevContent, GameDevData, SOCIAL_LINKS } from "@/utils/gamedevData";

// Touch / small-screen version of the gamedev level: same data, plain scrolling list.
export default function GameDevMobile() {
  const [content, setContent] = useState<{
    data: GameDevData[];
    imageSources: Map<string, string>;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadGameDevContent()
      .then((c) => !cancelled && setContent(c))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-dvh bg-black text-white px-4 pt-6 pb-16">
      <Link
        href="/"
        className="inline-block text-sm text-neutral-400 border border-neutral-800 rounded-full px-4 py-2"
      >
        ← Back to Home
      </Link>

      <header className="mt-10 mb-12 text-center">
        <p className="font-retro text-lg text-neutral-300">This is you,</p>
        <h1 className="font-retro text-3xl mt-1">an Average CS Major</h1>
        <p className="mt-4 text-xs text-neutral-500">
          Open on a desktop to play through this as a game.
        </p>
      </header>

      {error && (
        <p className="text-center text-red-400">Couldn&apos;t load projects. Try again later.</p>
      )}
      {!content && !error && (
        <p className="text-center font-retro animate-pulse">Loading...</p>
      )}

      {content && (
        <ol className="flex flex-col gap-10 border-l border-neutral-800 pl-5">
          {content.data.map((item, i) => {
            if (item.type === "storytext") {
              return (
                <li key={i} className="font-byte text-2xl leading-snug text-neutral-200">
                  {item.text}
                </li>
              );
            }
            if (item.type !== "project") return null;
            const img =
              (item.title && content.imageSources.get(item.title)) ||
              (item.data?.imageData && `/${item.data.imageData.fallbackPath}`);
            return (
              <li key={i} className="rounded-md border border-neutral-800 bg-neutral-950 overflow-hidden">
                {img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt={item.title ?? ""} className="w-full aspect-[3/2] object-cover" loading="lazy" />
                )}
                <div className="p-4">
                  <h2 className="font-retro text-xl">{item.title}</h2>
                  {item.text && <p className="mt-1 text-sm text-neutral-400">{item.text}</p>}
                  {item.data?.links && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {Object.entries(item.data.links).map(([type, url]) => (
                        <a
                          key={type}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-retro text-sm uppercase text-cyan-300 border border-cyan-900 rounded px-3 py-2 active:bg-cyan-950"
                        >
                          {type}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <section className="mt-16 text-center">
        <h2 className="font-byte text-4xl text-sky-300">Connect with me,</h2>
        <p className="font-byte text-2xl text-sky-300">Open to Feedback :D</p>
        <div className="mt-6 grid grid-cols-4 gap-3">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-xs"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/game/sprites/sociallinks/${s.icon.replace("_icon", "")}.png`}
                alt=""
                className="w-12 h-12 [image-rendering:pixelated]"
              />
              {s.name}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
