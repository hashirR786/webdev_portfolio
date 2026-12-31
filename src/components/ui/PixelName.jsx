import { useEffect, useRef } from 'react';

const SWEEP_DURATION = 3500;
const SWEEP_WIDTH = 70;

export default function PixelName({ name }) {
  const labelRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const label = labelRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const mask = maskCanvas.getContext('2d', { willReadFrequently: true });
    if (!context || !mask) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const started = performance.now();
    let visible = false;
    let frame = null;
    let dots = [];
    let width = 0;
    let height = 0;
    let size = 0;
    let baseColor;
    let glintColor;

    function stop() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }

    function draw(time) {
      frame = null;
      if (!dots.length) return;

      const animated = visible && !motion.matches;
      const elapsed = time - started;
      const sweep = ((elapsed / SWEEP_DURATION) % 1) * (width + height + 300) - 150;
      const square = size - 0.45;
      context.clearRect(0, 0, width, height);

      context.globalAlpha = 1;
      context.fillStyle = baseColor;
      for (const { x, y } of dots) context.fillRect(x, y, square, square);

      if (animated) {
        for (const { x, y, phase } of dots) {
          const distance = Math.abs(x + 0.6 * y - sweep);
          if (distance < SWEEP_WIDTH) {
            context.globalAlpha = 1 - distance / SWEEP_WIDTH;
            context.fillStyle = glintColor;
            context.fillRect(x, y, square, square);
          }
          if (phase !== null && Math.sin(elapsed / 400 + phase) > 0.985) {
            context.globalAlpha = 1;
            context.fillStyle = '#ffd2b8';
            context.fillRect(x, y, square, square);
          }
        }
        frame = requestAnimationFrame(draw);
      }
    }

    function refresh() {
      stop();
      draw(performance.now());
    }

    function build() {
      stop();
      dots = [];
      width = label.clientWidth;
      height = label.clientHeight;
      label.removeAttribute('data-pixel-ready');
      if (!width || !height) return;

      const style = getComputedStyle(label);
      const fontSize = parseFloat(style.fontSize);
      maskCanvas.width = width;
      maskCanvas.height = height;
      mask.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const metrics = mask.measureText(name);
      // Keep the normal, wrappable heading if the name no longer fits on one line.
      if (metrics.width > width + 1) return;

      const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
      const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
      mask.fillText(name, 0, (height + ascent - descent) / 2);
      const pixels = mask.getImageData(0, 0, width, height).data;

      size = Math.max(2, Math.round(fontSize / 22));
      for (let y = 0; y < height; y += size) {
        for (let x = 0; x < width; x += size) {
          const right = Math.min(width, x + size);
          const bottom = Math.min(height, y + size);
          let alpha = 0;
          for (let row = y; row < bottom; row++) {
            for (let column = x; column < right; column++) {
              alpha += pixels[(row * width + column) * 4 + 3];
            }
          }
          if (alpha > 95 * (right - x) * (bottom - y)) {
            const sparkles = ((x * 3 + y * 5) / size) % 13 === 0;
            dots.push({ x, y, phase: sparkles ? x * 0.73 + y * 1.41 : null });
          }
        }
      }
      if (!dots.length) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      baseColor = style.color;
      glintColor = style.getPropertyValue('--color-accent').trim();
      draw(performance.now());
      label.setAttribute('data-pixel-ready', '');
    }

    const resize = new ResizeObserver(build);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resize.observe(label);
    intersection.observe(label);
    document.fonts?.addEventListener('loadingdone', build);
    motion.addEventListener('change', refresh);

    return () => {
      stop();
      resize.disconnect();
      intersection.disconnect();
      document.fonts?.removeEventListener('loadingdone', build);
      motion.removeEventListener('change', refresh);
      label.removeAttribute('data-pixel-ready');
    };
  }, [name]);

  return (
    <span ref={labelRef} className="pixel-name font-serif font-normal tracking-normal">
      <span className="pixel-name-text">{name}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </span>
  );
}
