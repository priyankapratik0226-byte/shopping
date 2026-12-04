import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

interface ShopShutterProps {
  isOpen: boolean;
  onOpen: () => void;
}

const PULL_THRESHOLD = 90;

export function ShopShutter({ isOpen, onOpen }: ShopShutterProps) {
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startY = useRef<number | null>(null);
  const dragged = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (isOpen) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startY.current = e.clientY;
    dragged.current = false;
    setIsDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || startY.current === null || isOpen) return;

    const delta = e.clientY - startY.current;
    if (Math.abs(delta) > 6) {
      dragged.current = true;
    }

    // Clamp so pulling downward doesn't move past the floor
    setDragOffset(Math.min(0, delta));
  };

  const onPointerUpOrCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const shouldOpen = dragOffset <= -PULL_THRESHOLD || !dragged.current;
    setIsDragging(false);
    setDragOffset(0);
    startY.current = null;

    if (shouldOpen) onOpen();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <div
      role="button"
      tabIndex={isOpen ? -1 : 0}
      aria-label="Open shop rolling shutter"
      aria-hidden={isOpen}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUpOrCancel}
      onPointerCancel={onPointerUpOrCancel}
      onKeyDown={onKeyDown}
      style={{
        transform: isOpen ? 'translateY(-100%)' : `translateY(${dragOffset}px)`,
      }}
      className={`fixed inset-0 z-50 flex select-none flex-col justify-between touch-none ${
        isDragging
          ? 'cursor-grabbing transition-none'
          : 'cursor-grab transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
      } ${isOpen ? 'pointer-events-none' : ''}`}
    >
      <div className="relative z-10 h-6 w-full border-b-4 border-zinc-900 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 shadow-lg" />

      <div
        className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6"
        style={{
          backgroundColor: '#525866',
          backgroundImage:
            'repeating-linear-gradient(to bottom, #6b7280 0px, #7b8391 7px, #4b5563 14px, #374151 17px, #6b7280 20px)',
        }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-3 border-r border-zinc-900/70 bg-gradient-to-r from-zinc-900 to-zinc-700 sm:w-5" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-3 border-l border-zinc-900/70 bg-gradient-to-l from-zinc-900 to-zinc-700 sm:w-5" />

        <div className="relative rounded-xl border-4 border-amber-300/90 bg-zinc-900/85 px-8 py-7 text-center shadow-2xl sm:px-12 sm:py-9">
          <h2 className="text-3xl font-extrabold tracking-wide text-white sm:text-5xl">
            SHOPPING STORE
          </h2>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-xs font-bold tracking-wider text-zinc-950 uppercase shadow-md sm:text-sm">
            <span className="animate-bounce text-base leading-none">↑</span>
            <span>Tap or pull up to open</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-12 w-full items-center justify-between border-t-4 border-zinc-900 bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-900 px-8 shadow-[0_-4px_12px_rgba(0,0,0,0.45)] sm:px-16">
        <div className="h-3 w-14 rounded-full border border-zinc-400/50 bg-zinc-800 shadow-inner" />
        <div className="h-1.5 w-28 rounded-full bg-amber-400/90" />
        <div className="h-3 w-14 rounded-full border border-zinc-400/50 bg-zinc-800 shadow-inner" />
      </div>
    </div>
  );
}
