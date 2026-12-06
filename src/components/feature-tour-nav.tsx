'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

type Chapter = { id: string; topic: string };

export function FeatureTourNav({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]);

  useEffect(() => {
    const fromLast = chapters.map((chapter) => ({
      chapter,
      element: document.getElementById(chapter.id),
    })).reverse();
    let frame = 0;

    function update() {
      frame = 0;
      const readingPosition = window.innerHeight * 0.42;
      const match = fromLast.find(({ element }) => element && element.getBoundingClientRect().top <= readingPosition);
      setActive(match?.chapter ?? chapters[0]);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  const links = chapters.map(({ id, topic }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        aria-current={active.id === id ? 'location' : undefined}
        onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
        className="block rounded-md border-l-2 border-transparent px-2.5 py-2 text-sm text-muted-foreground hover:bg-card hover:text-accent aria-[current=location]:border-accent aria-[current=location]:bg-primary/10 aria-[current=location]:text-accent"
      >
        {topic}
      </a>
    </li>
  ));

  return (
    <nav aria-label="Feature tour" className="sticky top-[76px] z-10 self-start border-b border-border bg-background py-2 md:static md:mt-6 md:border-0 md:bg-transparent md:p-0">
      <details className="group relative md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-md px-2.5 text-sm font-medium text-accent [&::-webkit-details-marker]:hidden">
          <span><span className="text-muted-foreground">Features</span> <span aria-hidden> / </span> {active.topic}</span>
          <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="absolute inset-x-0 top-full max-h-[55svh] space-y-1 overflow-y-auto rounded-xl border border-border bg-background p-2 shadow-xl shadow-black/50">
          {links}
        </ul>
      </details>
      <ul className="hidden space-y-1 md:block">{links}</ul>
    </nav>
  );
}
