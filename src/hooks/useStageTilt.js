import { useEffect } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../lib/utils.js';

const MAX_TILT_X = 4; // degrees
const MAX_TILT_Y = 6;
const EASING = 0.08;

// Eases a 3D "stage" toward the cursor while the pointer is over its section.
// Children placed at different translateZ depths parallax as it tilts.
// Skipped for touch devices and for visitors who prefer reduced motion.
export function useStageTilt(stageRef) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion() || !hasFinePointer()) return undefined;

    const area = stage.closest('section') ?? stage;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = null;

    const tick = () => {
      x += (targetX - x) * EASING;
      y += (targetY - y) * EASING;
      stage.style.transform = `rotateX(${(-y * MAX_TILT_X).toFixed(3)}deg) rotateY(${(x * MAX_TILT_Y).toFixed(3)}deg)`;
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.002;
      frame = settled ? null : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };
    const onMove = (event) => {
      const rect = area.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      kick();
    };

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      if (frame !== null) cancelAnimationFrame(frame);
      stage.style.transform = '';
    };
  }, [stageRef]);
}
