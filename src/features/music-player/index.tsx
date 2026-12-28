"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { playlist } from "@/content/playlist";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import ControlButton from "./components/ControlButton";
import SpinningDisc from "./components/SpinningDisc";
import useAutoClose from "./useAutoClose";
import useDraggable from "./useDraggable";
import usePlaylist from "./usePlaylist";

const ICON = "size-4.5";

// A small floating player: a spinning disc that opens into previous, play/
// pause and next, and closes itself after a few idle seconds. It can be
// dragged anywhere, and plays softly from page load on a random song.
// Hidden while the playlist is empty.
function MusicPlayer() {
  const { music } = site;
  const [isOpen, setIsOpen] = useState(false);
  const { track, isPlaying, togglePlay, step } = usePlaylist(playlist);
  const { ref, style, handlers, wasDragged } = useDraggable();
  const close = useCallback(() => setIsOpen(false), []);
  useAutoClose(ref, isOpen, close);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  if (!playlist.length) return null;

  const nowPlaying = track ? music.nowPlaying(track.title, track.artist) : "";

  return (
    <div
      ref={ref}
      role="region"
      data-music-player
      aria-label={music.regionLabel}
      style={style}
      {...handlers}
      className="border-line bg-surface fixed right-4 bottom-4 z-40 flex touch-none items-center rounded-full border p-0.5 shadow-[0_8px_24px_-12px] shadow-black/60 select-none lg:right-6 lg:bottom-6"
    >
      <button
        type="button"
        aria-label={isOpen ? music.closeLabel : music.openLabel}
        aria-expanded={isOpen}
        title={nowPlaying}
        onClick={() => {
          if (!wasDragged()) setIsOpen((open) => !open);
        }}
        className="text-accent inline-flex size-11 shrink-0 items-center justify-center rounded-full"
      >
        <SpinningDisc isSpinning={isPlaying} />
      </button>
      <div
        className={cn(
          "ease-out-soft flex items-center overflow-hidden transition-[max-width,opacity] duration-300 motion-reduce:transition-none",
          isOpen
            ? "max-w-36 opacity-100"
            : "pointer-events-none max-w-0 opacity-0",
        )}
        inert={!isOpen}
      >
        <ControlButton label={music.previousLabel} onClick={() => step(-1)}>
          <SkipBack className={ICON} strokeWidth={1.75} />
        </ControlButton>
        <ControlButton
          label={isPlaying ? music.pauseLabel : music.playLabel}
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Pause className={ICON} strokeWidth={1.75} />
          ) : (
            <Play className={ICON} strokeWidth={1.75} />
          )}
        </ControlButton>
        <ControlButton label={music.nextLabel} onClick={() => step(1)}>
          <SkipForward className={ICON} strokeWidth={1.75} />
        </ControlButton>
      </div>
      <p aria-live="polite" className="sr-only">
        {isPlaying ? nowPlaying : ""}
      </p>
    </div>
  );
}

export default MusicPlayer;
