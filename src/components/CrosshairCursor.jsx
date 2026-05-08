import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function CrosshairCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return undefined;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    const interactiveSelector = 'a, button, input, textarea, select, [role="button"], [tabindex]:not([tabindex="-1"])';

    function update(event) {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.remove('crosshair-cursor-hidden');
      const active = event.target.closest?.(interactiveSelector);
      cursor.classList.toggle('crosshair-cursor-active', Boolean(active));
    }

    function show(event) {
      cursor.classList.remove('crosshair-cursor-hidden');
      update(event);
    }

    function render() {
      currentX += (targetX - currentX) * 0.32;
      currentY += (targetY - currentY) * 0.32;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(render);
    }

    window.addEventListener('pointermove', update, { passive: true });
    window.addEventListener('pointerover', show, { passive: true });
    frame = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', update);
      window.removeEventListener('pointerover', show);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(<div ref={cursorRef} className="crosshair-cursor" aria-hidden="true" />, document.body);
}
