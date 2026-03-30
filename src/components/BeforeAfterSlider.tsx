import { useState, useRef, useCallback } from "react";

interface Props {
  before: string;
  after: string;
  label: string;
}

const BeforeAfterSlider = ({ before, after, label }: Props) => {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => { if (dragging.current) updatePos(e.clientX); };
  const onPointerUp = () => { dragging.current = false; };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] overflow-hidden rounded-xl cursor-col-resize select-none touch-none shadow-lg"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <img src={after} alt="Después" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img src={before} alt="Antes" className="h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} loading="lazy" />
        </div>
        <div className="absolute top-0 bottom-0" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
          <div className="h-full w-1 bg-primary-foreground shadow-lg" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground shadow-xl">
            <span className="text-foreground font-bold text-xs">↔</span>
          </div>
        </div>
        <span className="absolute top-3 left-3 rounded bg-foreground/70 px-2 py-1 text-xs font-bold text-primary-foreground">ANTES</span>
        <span className="absolute top-3 right-3 rounded bg-primary/90 px-2 py-1 text-xs font-bold text-primary-foreground">DESPUÉS</span>
      </div>
      <p className="mt-3 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
};

export default BeforeAfterSlider;
