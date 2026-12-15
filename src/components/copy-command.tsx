'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** A command to paste into a terminal, with a button that puts it on the clipboard. */
export function CopyCommand({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-background/60 py-2 pl-3.5 pr-2 text-left transition-colors focus-within:border-primary/50 hover:border-border">
      <span className="w-20 shrink-0 text-xs font-medium text-muted-foreground">{label}</span>
      <code className="min-w-0 flex-1 break-all py-0.5 font-mono text-xs text-accent sm:text-[13px]">{command}</code>
      <button
        type="button"
        aria-label={`Copy the ${label} command`}
        className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition hover:bg-primary/15 hover:text-foreground"
        onClick={() => {
          navigator.clipboard?.writeText(command).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          });
        }}
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-accent" />
            <span className="text-accent">Copied</span>
          </>
        ) : (
          <Copy className="size-3.5" />
        )}
      </button>
    </div>
  );
}
