import type { ContentType } from "../types/idea";

interface CopyAllInput {
  title: string;
  description: string;
  hashtags: string[];
}

/**
 * Formats selected title, edited description, and active hashtags into a clean YouTube-ready block.
 */
export function formatYouTubeMetadata({
  title,
  description,
  hashtags,
}: CopyAllInput): string {
  const parts: string[] = [];
  const trimmedTitle = title.trim();
  const trimmedDescription = description.trim();
  const cleanTags = hashtags.map((tag) => tag.trim()).filter(Boolean);

  if (trimmedTitle) {
    parts.push(`TITLE:\n${trimmedTitle}`);
  }
  if (trimmedDescription) {
    parts.push(`DESCRIPTION:\n${trimmedDescription}`);
  }
  if (cleanTags.length > 0) {
    parts.push(`HASHTAGS:\n${cleanTags.join(" ")}`);
  }

  return parts.join("\n\n");
}

/**
 * Generates a safe, human-readable .txt filename from the chosen title or content type.
 */
export function buildDownloadFilename(
  title: string,
  contentType: ContentType
): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return slug
    ? `idea-machine-${slug}.txt`
    : `idea-machine-${contentType}-metadata.txt`;
}

/**
 * Formats an ISO timestamp into a concise editorial date string.
 */
export function formatHistoryDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return "Recently";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}
