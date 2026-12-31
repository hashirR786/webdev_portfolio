import { useEffect, useRef, useState } from 'react';

const DESKTOP = '(min-width: 768px) and (hover: hover) and (pointer: fine)';
const MOTION_ALLOWED = '(prefers-reduced-motion: no-preference)';
const FRAME_DURATION = 1 / 24;
const VIDEO_CLASS = 'absolute inset-0 size-full object-cover opacity-0 data-frame-ready:opacity-100';

function VideoLoop() {
  const first = useRef(null);
  const second = useRef(null);

  useEffect(() => {
    const videos = [first.current, second.current];
    const listeners = new AbortController();
    let active = null;
    let switching = false;
    let frameRequest = null;

    function cancelFrame() {
      if (frameRequest === null) return;
      active.cancelVideoFrameCallback(frameRequest);
      frameRequest = null;
    }

    function watchLastFrame(video) {
      if (!video.requestVideoFrameCallback) return;
      frameRequest = video.requestVideoFrameCallback((_, { mediaTime }) => {
        frameRequest = null;
        // The other player is already buffered at its first frame.
        if (mediaTime >= video.duration - FRAME_DURATION * 1.1) {
          advance(video);
        } else {
          watchLastFrame(video);
        }
      });
    }

    async function show(video) {
      if (switching) return;
      switching = true;
      try {
        await video.play();
        if (listeners.signal.aborted) return;

        cancelFrame();
        const previous = active;
        active = video;
        // Keep the outgoing frame visible until the incoming player can play.
        video.setAttribute('data-frame-ready', '');
        if (previous) {
          previous.removeAttribute('data-frame-ready');
          previous.pause();
          previous.currentTime = 0;
        }
        watchLastFrame(video);
      } catch {
        // The visible frame (or the poster on initial load) covers a failed handoff.
      } finally {
        switching = false;
      }
    }

    function advance(video) {
      if (video === active) show(video === videos[0] ? videos[1] : videos[0]);
    }

    for (const video of videos) {
      video.addEventListener('ended', () => advance(video), { signal: listeners.signal });
      video.addEventListener('error', () => video.removeAttribute('data-frame-ready'), {
        signal: listeners.signal,
      });
    }
    show(videos[0]);

    return () => {
      listeners.abort();
      cancelFrame();
      for (const video of videos) {
        video.pause();
        video.removeAttribute('data-frame-ready');
      }
    };
  }, []);

  return [first, second].map((ref, index) => (
    <video
      key={index}
      ref={ref}
      muted
      playsInline
      preload="auto"
      src={`${import.meta.env.BASE_URL}bg.mp4`}
      className={VIDEO_CLASS}
    />
  ));
}

function MobileVideoLoop() {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      src={`${import.meta.env.BASE_URL}bg-mobile.mp4`}
      onPlaying={(event) => event.currentTarget.setAttribute('data-frame-ready', '')}
      onError={(event) => event.currentTarget.removeAttribute('data-frame-ready')}
      className={VIDEO_CLASS}
    />
  );
}

export default function VideoBackground() {
  const [mode, setMode] = useState(null);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    const motion = window.matchMedia(MOTION_ALLOWED);
    const sync = () => setMode(motion.matches ? (desktop.matches ? 'desktop' : 'mobile') : null);

    desktop.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    sync();

    return () => {
      desktop.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div aria-hidden="true" className="video-background pointer-events-none fixed inset-0 -z-10">
      {mode === 'desktop' && <VideoLoop />}
      {mode === 'mobile' && <MobileVideoLoop />}
    </div>
  );
}
