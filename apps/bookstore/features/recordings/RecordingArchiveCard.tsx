"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Archive, Check, Copy, ExternalLink } from "lucide-react";
import { RECORDING_ARCHIVE, RECORDING_ARCHIVE_SHARE_TEXT } from "@/features/recordings/archive";

/** 录播归档入口：完整历史录播托管于夸克网盘，提供打开链接与复制分享内容。 */
export default function RecordingArchiveCard() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(RECORDING_ARCHIVE_SHARE_TEXT);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // 剪贴板不可用时静默，链接仍可手动复制
    }
  }, []);

  return (
    <section aria-labelledby="recording-archive-heading" className="flex flex-col gap-4">
      <h2 id="recording-archive-heading" className="font-serif text-h2 text-ink">
        录播归档
      </h2>

      <div className="rounded-2xl border border-vine/50 bg-raised/60 px-5 py-5">
        <div className="flex flex-wrap items-start gap-4">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-vine/40 bg-soft text-flower"
            aria-hidden
          >
            <Archive size={20} />
          </span>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <p className="font-serif text-ink">「{RECORDING_ARCHIVE.folder}」</p>
            <p className="text-small text-ink-dim">
              历史录播完整归档保存在{RECORDING_ARCHIVE.provider}
              ，点击链接或复制分享内容，打开夸克网盘 App 即可转存获取。
            </p>
            <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
              <a
                href={RECORDING_ARCHIVE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 truncate text-tiny text-flower underline decoration-vine underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-flower"
              >
                {RECORDING_ARCHIVE.url}
              </a>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-vine/60 px-2.5 py-0.5 text-tiny text-ink-dim">
                提取码
                <span className="font-serif tracking-widest text-ink">{RECORDING_ARCHIVE.password}</span>
              </span>
            </div>
          </div>

          <div className="grid w-full shrink-0 grid-cols-2 gap-2 pl-[3.75rem] sm:flex sm:w-auto sm:pl-0">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-vine px-3.5 py-1.5 text-tiny text-ink-dim transition-colors hover:border-flower hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-flower"
            >
              {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
              {copied ? "已复制" : "复制分享内容"}
            </button>
            <a
              href={RECORDING_ARCHIVE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 text-tiny text-night transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-flower"
            >
              <ExternalLink size={14} aria-hidden />
              打开夸克网盘
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
