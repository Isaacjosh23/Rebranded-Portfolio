import { useCallback, useEffect, useRef, useState } from "react";
import type { Track } from "@/content/playlist";
import { shuffledOrder } from "./shuffle";

const VOLUME = 0.1; // soft background level
const START_EVENTS = ["pointerdown", "keydown", "touchstart"] as const;

// One <audio> element playing a shuffled playlist at a low volume. It tries
// to start as soon as the page loads. Browsers block sound until the visitor
// interacts with the page, so if that first try is refused it starts on the
// visitor's first click, tap or key press instead. Only the current song
// streams; when it ends the next one starts.
function usePlaylist(tracks: readonly Track[]) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [position, setPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Shuffle on the client only, so the server HTML stays the same.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the order is random and browser-only
    setOrder(shuffledOrder(tracks.length));
  }, [tracks.length]);

  const track = order.length ? tracks[order[position]] : undefined;

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "none";
      audio.volume = VOLUME;
      audio.addEventListener("play", () => setIsPlaying(true));
      audio.addEventListener("pause", () => setIsPlaying(false));
      audio.addEventListener("ended", () =>
        setPosition((current) => (current + 1) % tracks.length),
      );
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [tracks.length]);

  // Load the current song; keep playing if we were already playing.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    const wasPlaying = !audio.paused || audio.ended;
    if (audio.src.endsWith(encodeURI(track.src))) return;
    audio.src = track.src;
    if (wasPlaying) void audio.play().catch(() => undefined);
  }, [track]);

  // Autoplay once the shuffled order is ready.
  const firstTrack = track;
  useEffect(() => {
    if (!firstTrack) return;
    const audio = getAudio();
    if (audio.src) return;
    audio.src = firstTrack.src;

    const startOnInteraction = (event: Event) => {
      // Presses on the player itself are handled by its own buttons.
      if ((event.target as Element | null)?.closest("[data-music-player]")) {
        removeListeners();
        return;
      }
      removeListeners();
      if (audio.paused) void audio.play().catch(() => undefined);
    };
    const removeListeners = () =>
      START_EVENTS.forEach((name) =>
        document.removeEventListener(name, startOnInteraction, true),
      );

    audio.play().catch(() => {
      START_EVENTS.forEach((name) =>
        document.addEventListener(name, startOnInteraction, true),
      );
    });
    return removeListeners;
    // Only the very first song autoplays.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(firstTrack), getAudio]);

  // Pause while the tab is hidden and resume from the same spot when the
  // visitor comes back, but only if it was playing when they left. Closing
  // the tab stops the audio with the page.
  useEffect(() => {
    let pausedByTab = false;
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        pausedByTab = true;
        audio.pause();
      } else if (!document.hidden && pausedByTab) {
        pausedByTab = false;
        void audio.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => () => audioRef.current?.pause(), []);

  const togglePlay = useCallback(() => {
    if (!track) return;
    const audio = getAudio();
    if (!audio.src) audio.src = track.src;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  }, [getAudio, track]);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (!order.length) return;
      // The load effect swaps the song and keeps playing if it was playing.
      setPosition(
        (current) => (current + direction + order.length) % order.length,
      );
    },
    [order.length],
  );

  return { track, isPlaying, togglePlay, step };
}

export default usePlaylist;
