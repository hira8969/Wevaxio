import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-wvx-text">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-wvx-elevated px-1.5 py-0.5 font-mono text-[0.875em] text-wvx-accent border border-wvx-border"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`list-${keyBase}`} className="my-5 space-y-2.5 pl-5 list-disc text-wvx-secondary marker:text-wvx-accent">
        {listItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {renderInline(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      return;
    }

    if (line.startsWith('## ')) {
      flushList(idx);
      blocks.push(
        <h2
          key={idx}
          className="mt-10 mb-4 font-display text-2xl md:text-3xl font-semibold tracking-tight text-wvx-text"
        >
          {line.slice(3)}
        </h2>
      );
      return;
    }

    if (line.startsWith('### ')) {
      flushList(idx);
      blocks.push(
        <h3
          key={idx}
          className="mt-8 mb-3 font-display text-xl font-semibold tracking-tight text-wvx-text"
        >
          {line.slice(4)}
        </h3>
      );
      return;
    }

    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      listItems.push(line.replace(/^([-*]|\d+\.)\s+/, ''));
      return;
    }

    flushList(idx);
    blocks.push(
      <p key={idx} className="my-4 text-base md:text-[17px] leading-[1.75] text-wvx-secondary">
        {renderInline(line)}
      </p>
    );
  });

  flushList(lines.length);

  return <div className="max-w-prose">{blocks}</div>;
}
