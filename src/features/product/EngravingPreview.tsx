'use client';

export interface EngravingPreviewProps {
  text: string;
  maxLength: number;
  finishHex?: string;
}

export function EngravingPreview({
  text,
  maxLength,
  finishHex = '#C89D54',
}: EngravingPreviewProps) {
  const display = text.trim() || 'YOUR WORDS HERE';
  const isEmpty = !text.trim();

  return (
    <div className="rounded-[12px] border border-iris/15 bg-lavender p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono uppercase tracking-[0.06em] text-amethyst">
          Engraving preview
        </span>
        <span className="font-mono text-ink/65">
          {text.length}/{maxLength}
        </span>
      </div>

      <div
        className="mt-3 flex min-h-14 items-center justify-center rounded-[12px] border border-ink/15 px-4 py-3 text-center shadow-inner"
        style={{ backgroundColor: finishHex }}
      >
        <span
          className={`font-mono text-sm tracking-[0.14em] uppercase ${
            finishHex.toLowerCase() === '#3b2654' ||
            finishHex.toLowerCase() === '#5c3a28' ||
            finishHex.toLowerCase() === '#6d4c8c'
              ? 'text-parchment'
              : 'text-ink'
          } ${isEmpty ? 'opacity-45' : 'opacity-95'}`}
        >
          {display}
        </span>
      </div>
    </div>
  );
}
