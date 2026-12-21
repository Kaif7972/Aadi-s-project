import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import type { ScratchNote } from '../data/surpriseData';

interface ScratchCardProps {
  note: ScratchNote;
  revealed: boolean;
  onReveal: (id: string) => void;
}

export function ScratchCard({ note, revealed, onReveal }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#E8BA6B');
    gradient.addColorStop(0.5, '#D98E5C');
    gradient.addColorStop(1, '#E9C985');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle matte foil diagonal sheen
    ctx.fillStyle = 'rgba(255, 251, 247, 0.2)';
    ctx.beginPath();
    ctx.moveTo(rect.width * 0.12, 0);
    ctx.lineTo(rect.width * 0.34, 0);
    ctx.lineTo(rect.width * 0.14, rect.height);
    ctx.lineTo(0, rect.height);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(rect.width * 0.62, 0);
    ctx.lineTo(rect.width * 0.78, 0);
    ctx.lineTo(rect.width * 0.56, rect.height);
    ctx.lineTo(rect.width * 0.42, rect.height);
    ctx.closePath();
    ctx.fill();

    // Fine foil grain dots
    ctx.fillStyle = 'rgba(255, 251, 247, 0.24)';
    for (let i = 0; i < 42; i++) {
      const gx = ((i * 73) % 97) * (rect.width / 100);
      const gy = ((i * 41) % 89) * (rect.height / 100);
      ctx.fillRect(gx, gy, 2, 2);
    }

    ctx.fillStyle = '#2D221D';
    ctx.font = '600 18px "Fraunces", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(note.label, rect.width / 2, rect.height / 2 - 12);

    ctx.fillStyle = 'rgba(45, 34, 29, 0.76)';
    ctx.font = '500 13px "DM Sans", system-ui, sans-serif';
    ctx.fillText(note.hint, rect.width / 2, rect.height / 2 + 16);

    strokeCountRef.current = 0;
  }, [note.hint, note.label, revealed]);

  useEffect(() => {
    paintFoil();
    const handleResize = () => {
      if (!revealed) paintFoil();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintFoil, revealed]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    let transparentPixels = 0;
    let totalSampled = 0;
    const stride = 24;

    for (let i = 3; i < imageData.length; i += 4 * stride) {
      totalSampled += 1;
      if (imageData[i] < 128) transparentPixels += 1;
    }

    if (totalSampled > 0 && transparentPixels / totalSampled >= 0.42) {
      onReveal(note.id);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 8 === 0) {
      checkProgress();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    scratchAt(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(event.clientX, event.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative h-[196px] overflow-hidden rounded-2xl border border-[#EEDBC9] bg-[#FFFBF7] card-lift">
        {/* Hidden heartfelt message */}
        <div className="flex h-full flex-col justify-between p-5">
          <span className="text-xs text-[#6B564C]">
            {note.label} · Khul gaya
          </span>
          <p className="font-display text-lg leading-snug text-[#2D221D]">
            {note.message}
          </p>
          <span className="text-xs font-medium text-[#C98E1F]">
            {note.footer}
          </span>
        </div>

        {/* Golden peach foil layer */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={`${note.label} scratch foil`}
          className={`absolute inset-0 h-full w-full touch-none select-none transition-opacity duration-300 ${
            revealed ? 'pointer-events-none opacity-0' : 'cursor-grab opacity-100 active:cursor-grabbing'
          }`}
        />
      </div>

      {!revealed && (
        <button
          type="button"
          onClick={() => onReveal(note.id)}
          className="self-end px-2 py-1 text-xs font-medium text-[#6B564C] underline decoration-[#EEDBC9] underline-offset-4 transition-colors hover:text-[#D96846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
        >
          Seedha dekho
        </button>
      )}
    </div>
  );
}
