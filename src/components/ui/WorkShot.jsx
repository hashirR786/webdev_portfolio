import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const COLUMNS = 32;
const REVEAL_MS = 800;
const PIXEL_COLORS = ['#2f2b27', '#3a302b', '#5a3d33'];

export default function WorkShot({ project }) {
  const shotRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !window.IntersectionObserver) return;

    const shot = shotRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context || (image.complete && !image.naturalWidth)) return;

    const rows = Math.max(1, Math.round(COLUMNS * project.imageHeight / project.imageWidth));
    canvas.width = COLUMNS;
    canvas.height = rows;

    const cells = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < COLUMNS; x++) {
        context.fillStyle = PIXEL_COLORS[Math.floor(Math.random() * PIXEL_COLORS.length)];
        context.fillRect(x, y, 1, 1);
        cells.push({ x, y, order: x + Math.random() * 10 });
      }
    }
    cells.sort((a, b) => a.order - b.order);
    canvas.hidden = false;

    let inView = false;
    let frame = null;
    let started;
    let cleared = 0;

    function reveal(time) {
      started ??= time;
      const visibleCount = Math.min(cells.length, Math.floor((time - started) / REVEAL_MS * cells.length));
      while (cleared < visibleCount) {
        const { x, y } = cells[cleared++];
        context.clearRect(x, y, 1, 1);
      }
      if (cleared < cells.length) {
        frame = requestAnimationFrame(reveal);
      } else {
        canvas.hidden = true;
        frame = null;
      }
    }

    function start() {
      if (!inView || !image.naturalWidth || frame !== null) return;
      frame = requestAnimationFrame(reveal);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.4) return;
      inView = true;
      observer.disconnect();
      start();
    }, { threshold: 0.4 });

    function hideMask() {
      canvas.hidden = true;
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }

    observer.observe(shot);
    image.addEventListener('load', start);
    image.addEventListener('error', hideMask);
    return () => {
      hideMask();
      image.removeEventListener('load', start);
      image.removeEventListener('error', hideMask);
    };
  }, [project.imageHeight, project.imageWidth, reduce]);

  return (
    <figure>
      <div ref={shotRef} className="work-shot">
        <img
          ref={imageRef}
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
        <canvas ref={canvasRef} aria-hidden="true" hidden />
      </div>
      <figcaption className="sr-only">{project.name}</figcaption>
    </figure>
  );
}
