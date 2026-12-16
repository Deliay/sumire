/** 录播归档外链（夸克网盘）配置与分享文案。 */

export const RECORDING_ARCHIVE = {
  folder: "Recordings",
  provider: "夸克网盘",
  url: "https://pan.quark.cn/s/e9b9502bb147?pwd=kQLX",
  password: "kQLX",
  shareToken: "/~6e9a3crpkF~:/",
} as const;

/** 夸克网盘标准分享文案：复制后可直接被 App 识别。 */
export const RECORDING_ARCHIVE_SHARE_TEXT = [
  `我用${RECORDING_ARCHIVE.provider}给你分享了「${RECORDING_ARCHIVE.folder}」，点击链接或复制整段内容，打开「${RECORDING_ARCHIVE.provider}APP」即可获取。`,
  RECORDING_ARCHIVE.shareToken,
  `链接: ${RECORDING_ARCHIVE.url}`,
  `提取码: ${RECORDING_ARCHIVE.password}`,
].join("\n");
