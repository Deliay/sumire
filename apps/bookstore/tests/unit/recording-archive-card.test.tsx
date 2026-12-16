// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import RecordingArchiveCard from "@/features/recordings/RecordingArchiveCard";
import {
  RECORDING_ARCHIVE,
  RECORDING_ARCHIVE_SHARE_TEXT,
} from "@/features/recordings/archive";

const writeText = vi.fn(() => Promise.resolve());

beforeEach(() => {
  writeText.mockClear();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("RECORDING_ARCHIVE_SHARE_TEXT", () => {
  it("按夸克网盘分享格式拼装完整分享文案", () => {
    expect(RECORDING_ARCHIVE_SHARE_TEXT).toBe(
      "我用夸克网盘给你分享了「Recordings」，点击链接或复制整段内容，打开「夸克网盘APP」即可获取。\n" +
        "/~6e9a3crpkF~:/\n" +
        "链接: https://pan.quark.cn/s/e9b9502bb147?pwd=kQLX\n" +
        "提取码: kQLX",
    );
  });
});

describe("RecordingArchiveCard", () => {
  it("展示归档链接与提取码，链接新窗口打开", () => {
    render(<RecordingArchiveCard />);

    expect(screen.getByRole("heading", { name: "录播归档" })).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /打开夸克网盘/ });
    expect(link).toHaveAttribute("href", RECORDING_ARCHIVE.url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByText(RECORDING_ARCHIVE.password)).toBeInTheDocument();
  });

  it("点击「复制分享内容」写入完整分享文案并提示已复制", async () => {
    render(<RecordingArchiveCard />);

    fireEvent.click(screen.getByRole("button", { name: "复制分享内容" }));

    expect(writeText).toHaveBeenCalledWith(RECORDING_ARCHIVE_SHARE_TEXT);
    expect(await screen.findByRole("button", { name: "已复制" })).toBeInTheDocument();
  });
});
