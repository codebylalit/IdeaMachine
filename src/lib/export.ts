import type { ContentType, CreativeTone, LanguageOption } from "../types/idea.ts";

export interface ExportPackage {
  selectedTitle: string;
  description: string;
  hashtags: string[];
  contentType?: ContentType;
  tone?: CreativeTone;
  language?: LanguageOption;
}

/**
 * Formats the selected title, edited description, and active hashtags into clean YouTube-ready text.
 */
export function formatYouTubeExport({
  selectedTitle,
  description,
  hashtags,
}: ExportPackage): string {
  const cleanTitle = selectedTitle.trim();
  const cleanDescription = description.trim();
  const cleanHashtags = hashtags.map((tag) => tag.trim()).filter(Boolean).join(" ");

  const sections: string[] = [];

  if (cleanTitle) {
    sections.push(`TITLE:\n${cleanTitle}`);
  }
  if (cleanDescription) {
    sections.push(`DESCRIPTION:\n${cleanDescription}`);
  }
  if (cleanHashtags) {
    sections.push(`HASHTAGS:\n${cleanHashtags}`);
  }

  return sections.join("\n\n");
}

/**
 * Builds a clean filename slug from a title for TXT downloads.
 */
export function buildDownloadFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return `${slug || "idea-machine-metadata"}.txt`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
