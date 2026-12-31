import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const PIXEL_COLUMNS = [18, 28, 42, 64, 96, 144];
const STEP_DURATION = 85;

export default function WalrusScreenshot({ image, animate = false }) {
  const frameRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const visible = useInView(frameRef, { once: true });
  const reduce = useReducedMotion();
  const cropTop = image.cropTop ?? 0;
  const visibleWidth = image.width - (image.cropRight ?? 0);
  const visibleHeight = image.height - cropTop;

  useEffect(() => {
    if (!animate || !visible || reduce) return;

    const screenshot = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame;
    let started;
    let previousStep = -1;

    function draw(time) {
      started ??= time;
      const step = Math.max(0, Math.floor((time - started) / STEP_DURATION));
      if (step >= PIXEL_COLUMNS.length) {
        canvas.hidden = true;
        return;
      }
      if (step !== previousStep) {
        previousStep = step;
        canvas.width = PIXEL_COLUMNS[step];
        canvas.height = Math.round(canvas.width * visibleHeight / visibleWidth);
        context.drawImage(screenshot, 0, cropTop, visibleWidth, visibleHeight, 0, 0, canvas.width, canvas.height);
        canvas.hidden = false;
      }
      frame = requestAnimationFrame(draw);
    }

    function start() {
      if (screenshot.naturalWidth) draw(performance.now());
    }

    if (screenshot.complete) start();
    else screenshot.addEventListener('load', start, { once: true });

    return () => {
      cancelAnimationFrame(frame);
      screenshot.removeEventListener('load', start);
      canvas.hidden = true;
    };
  }, [animate, cropTop, reduce, visible, visibleHeight, visibleWidth]);

  return (
    <div
      ref={animate ? frameRef : undefined}
      className="relative overflow-hidden rounded-lg border border-border bg-bg"
      style={{ aspectRatio: `${visibleWidth} / ${visibleHeight}` }}
    >
      <img
        ref={imageRef}
        src={`${import.meta.env.BASE_URL}${image.src}`}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="absolute left-0 block h-auto max-w-none"
        style={{
          top: `${-cropTop / visibleHeight * 100}%`,
          width: `${image.width / visibleWidth * 100}%`,
        }}
      />
      {animate && (
        <canvas
          ref={canvasRef}
          hidden
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]"
        />
      )}
    </div>
  );
}
