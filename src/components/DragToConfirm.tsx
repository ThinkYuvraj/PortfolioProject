import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface DragToConfirmProps {
  onConfirm: () => boolean | void;
  label?: string;
  confirmedLabel?: string;
  resetKey?: string | number | boolean;
}

export const DragToConfirm: React.FC<DragToConfirmProps> = ({
  onConfirm,
  label = 'Drag to confirm',
  confirmedLabel = 'Confirmed',
  resetKey,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [maxDrag, setMaxDrag] = useState(240);

  const startXRef = useRef(0);
  const startDragXRef = useRef(0);

  const HANDLE_SIZE = 44;
  const PADDING = 5;

  useEffect(() => {
    setConfirmed(false);
    setDragging(false);
    setDragX(0);
  }, [resetKey]);

  useEffect(() => {
    const updateMax = () => {
      if (!trackRef.current) return;
      const width = trackRef.current.clientWidth;
      setMaxDrag(Math.max(40, width - HANDLE_SIZE - PADDING * 2));
    };
    updateMax();
    window.addEventListener('resize', updateMax);
    return () => window.removeEventListener('resize', updateMax);
  }, []);

  const triggerConfirm = () => {
    const ok = onConfirm();
    if (ok === false) {
      setDragX(0);
      setConfirmed(false);
      return;
    }
    setDragX(maxDrag);
    setConfirmed(true);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (confirmed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (trackRef.current) {
      setMaxDrag(Math.max(40, trackRef.current.clientWidth - HANDLE_SIZE - PADDING * 2));
    }
    setDragging(true);
    startXRef.current = e.clientX;
    startDragXRef.current = dragX;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || confirmed) return;
    const delta = e.clientX - startXRef.current;
    const next = Math.max(0, Math.min(maxDrag, startDragXRef.current + delta));
    setDragX(next);
  };

  const handlePointerUp = () => {
    if (!dragging || confirmed) return;
    setDragging(false);
    if (dragX >= maxDrag * 0.84) {
      triggerConfirm();
    } else {
      setDragX(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (confirmed) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      triggerConfirm();
    }
  };

  const progress = maxDrag > 0 ? dragX / maxDrag : 0;
  const fillWidth = confirmed ? '100%' : `${PADDING * 2 + HANDLE_SIZE + dragX}px`;

  return (
    <div
      ref={trackRef}
      className="relative h-[54px] w-full rounded-xl bg-[#fafafa] border border-[#e4e4e7] overflow-hidden select-none touch-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
    >
      {/* Blue progress fill behind the handle */}
      <div
        aria-hidden="true"
        style={{ width: fillWidth }}
        className={`absolute inset-y-0 left-0 pointer-events-none ${
          confirmed ? 'bg-[#16a34a]/12' : 'bg-[#2563eb]/12'
        } ${dragging ? '' : 'transition-all duration-200 ease-out'}`}
      />

      {/* Right dashed target box */}
      <div
        aria-hidden="true"
        className={`absolute right-[5px] top-[5px] w-[44px] h-[44px] rounded-lg border border-dashed flex items-center justify-center transition-colors ${
          confirmed
            ? 'border-[#16a34a]/40 text-[#16a34a]'
            : 'border-[#d4d4d8] text-[#52525b]'
        }`}
      >
        <Check className="w-4 h-4" strokeWidth={2.2} />
      </div>

      {/* Center prompt label */}
      <div
        aria-hidden="true"
        style={{ opacity: confirmed ? 1 : Math.max(0, 1 - progress * 1.45) }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span
          className={`text-sm font-medium tracking-tight ${
            confirmed ? 'text-[#15803d]' : 'text-[#18181b]'
          }`}
        >
          {confirmed ? confirmedLabel : label}
        </span>
      </div>

      {/* Draggable blue handle */}
      <div
        role="slider"
        tabIndex={confirmed ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{
          transform: `translateX(${dragX}px)`,
        }}
        className={`absolute left-[5px] top-[5px] w-[44px] h-[44px] rounded-lg flex items-center justify-center text-white shadow-sm focus:outline-2 focus:outline-offset-2 focus:outline-[#1d56d8] ${
          confirmed
            ? 'bg-[#16a34a] cursor-default'
            : 'bg-[#1d56d8] hover:bg-[#1e40af] cursor-grab active:cursor-grabbing'
        } ${dragging ? '' : 'transition-transform duration-200 ease-out'}`}
      >
        {confirmed ? (
          <Check className="w-5 h-5" strokeWidth={2.4} aria-hidden="true" />
        ) : (
          <ArrowRight className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
        )}
      </div>
    </div>
  );
};
