"use client";

import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const normalized = text.replace(/<(https?:\/\/[^>\s]+)>/g, "$1");
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(normalized.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-white">
          {renderInline(token.slice(2, -2))}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={key++} className="italic text-[#eae4ef]">
          {renderInline(token.slice(1, -1))}
        </em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key++}
          className="rounded bg-[#282434] px-1.5 py-0.5 text-[12px] text-[#d9f747]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        nodes.push(
          <a
            key={key++}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d9f747] underline underline-offset-2 hover:text-[#e7ff66]"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      const cleanUrl = token.replace(/[.,;!?]+$/, "");
      const trailing = token.slice(cleanUrl.length);
      nodes.push(
        <a
          key={key++}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-[#d9f747] underline underline-offset-2 hover:text-[#e7ff66]"
        >
          {cleanUrl}
        </a>
      );
      if (trailing) nodes.push(trailing);
    } else {
      nodes.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < normalized.length) {
    nodes.push(normalized.slice(lastIndex));
  }

  return nodes;
}

function renderCellContent(cell: string): React.ReactNode {
  const segments = cell.split(/<br\s*\/?>/i);
  if (segments.length === 1) {
    return renderInline(cell);
  }
  return segments.map((part, idx) => (
    <React.Fragment key={idx}>
      {idx > 0 && <br />}
      {renderInline(part.trim())}
    </React.Fragment>
  ));
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|[\s:|-]+\|$/.test(trimmed) && trimmed.includes("-");
}

function parseTableCells(line: string, expectedCols?: number): string[] {
  const raw = line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());

  if (expectedCols && raw.length > expectedCols) {
    return [
      ...raw.slice(0, expectedCols - 1),
      raw.slice(expectedCols - 1).join(" · "),
    ];
  }
  return raw;
}

/**
 * Dark-terminal Markdown renderer for AskIdeSection responses.
 * Uses explicit font-mono-tech everywhere so global <p> Times New Roman styles do not bleed in.
 */
export function AskTerminalMarkdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;
  let seenSection = false;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push(
        <pre
          key={key++}
          className="font-mono-tech my-3 overflow-x-auto rounded-lg border border-[#3d3749] bg-[#1b1823] p-3.5 text-[12px] leading-relaxed text-[#eae4ef]"
        >
          {lang && <div className="mb-1.5 text-[10px] uppercase text-[#d9f747]">{lang}</div>}
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      elements.push(<hr key={key++} className="my-4 border-[#2f2a3b]" />);
      i++;
      continue;
    }

    if (isTableRow(trimmed) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = parseTableCells(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(parseTableCells(lines[i], headers.length));
        i++;
      }

      elements.push(
        <div key={key++} className="font-mono-tech my-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="bg-[#211e2b] text-[#d9f747]">
                {headers.map((h, idx) => (
                  <th key={idx} className="border border-[#3d3749] px-3 py-2 font-semibold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-[#16141f]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="border border-[#3d3749] px-3 py-2 align-top text-[#eae4ef]/90"
                    >
                      {renderCellContent(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    const headingMatch = /^(#{1,4})\s+(.*)$/.exec(trimmed);
    if (headingMatch) {
      elements.push(
        <div
          key={key++}
          className={`font-mono-tech text-[13.5px] font-semibold text-[#d9f747] ${
            seenSection ? "mt-5 border-t border-[#2a2536] pt-4" : "mt-1"
          } mb-1.5`}
        >
          {renderInline(headingMatch[2])}
        </div>
      );
      seenSection = true;
      i++;
      continue;
    }

    // Bold standalone section header like "**1. Masti Mania 2026**" or "**Core Pillars**"
    if (/^\*\*[^*]+\*\*$/.test(trimmed) && trimmed.length <= 80) {
      elements.push(
        <div
          key={key++}
          className={`font-mono-tech flex items-center gap-2 text-[13.5px] font-semibold text-[#d9f747] ${
            seenSection ? "mt-5 border-t border-[#2a2536] pt-4" : "mt-1"
          } mb-2`}
        >
          <span>{trimmed.slice(2, -2)}</span>
        </div>
      );
      seenSection = true;
      i++;
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      elements.push(
        <ul key={key++} className="font-mono-tech my-2 space-y-1.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed text-[#eae4ef]/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9f747]/80" />
              <span className="min-w-0 flex-1">{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: { num: number; text: string; subItems: string[] }[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        const numMatch = /^(\d+)\.\s+(.*)$/.exec(cur);
        if (numMatch) {
          items.push({ num: Number(numMatch[1]), text: numMatch[2], subItems: [] });
          i++;
          while (
            i < lines.length &&
            /^\s+[-*•]\s+/.test(lines[i])
          ) {
            items[items.length - 1].subItems.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
            i++;
          }
        } else {
          break;
        }
      }
      elements.push(
        <ol
          key={key++}
          start={items[0]?.num || 1}
          className="font-mono-tech my-2 list-decimal space-y-2 pl-5 text-[#eae4ef]/90"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              <div>{renderInline(item.text)}</div>
              {item.subItems.length > 0 && (
                <ul className="mt-1.5 space-y-1 pl-1">
                  {item.subItems.map((sub, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 text-[#eae4ef]/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9f747]/70" />
                      <span className="min-w-0 flex-1">{renderInline(sub)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    elements.push(
      <div key={key++} className="font-mono-tech my-2 leading-relaxed text-[#eae4ef]/90">
        {renderInline(trimmed)}
      </div>
    );
    i++;
  }

  return <div className="font-mono-tech space-y-1">{elements}</div>;
}
