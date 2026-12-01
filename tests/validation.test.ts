import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_CLIENT_MODEL,
  normalizeModelSelection,
} from "../src/lib/client-key.ts";
import { playThemeSwitchSound } from "../src/lib/theme-sound.ts";
import {
  buildDownloadFilename,
  formatYouTubeExport,
} from "../src/lib/export.ts";
import {
  adaptDemoOutputToSettings,
  EXAMPLE_DEMO_OUTPUTS,
} from "../src/lib/mock-examples.ts";
import { checkRateLimit, resetRateLimitStore } from "../src/lib/rate-limit.ts";
import { normalizeStudioSettings } from "../src/lib/settings.ts";
import {
  normalizeHashtag,
  normalizeTitle,
  validateAndNormalizeAiResponse,
  validateGenerateInput,
} from "../src/lib/validation.ts";

test("validateGenerateInput accepts valid music and film requests", () => {
  const result = validateGenerateInput({
    idea: "  A dreamy indie track about late-night train rides.  ",
    contentType: "music",
    tone: "Cinematic",
    language: "English",
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(
      result.data.idea,
      "A dreamy indie track about late-night train rides."
    );
    assert.equal(result.data.contentType, "music");
  }
});

test("validateGenerateInput rejects empty, short, or over-limit ideas", () => {
  const emptyResult = validateGenerateInput({
    idea: "   ",
    contentType: "film",
    tone: "Emotional",
    language: "English",
  });
  assert.equal(emptyResult.ok, false);

  const shortResult = validateGenerateInput({
    idea: "Hi",
    contentType: "film",
    tone: "Emotional",
    language: "English",
  });
  assert.equal(shortResult.ok, false);

  const longResult = validateGenerateInput({
    idea: "a".repeat(1001),
    contentType: "music",
    tone: "Catchy",
    language: "Hindi",
  });
  assert.equal(longResult.ok, false);
});

test("normalizeTitle caps titles strictly under 100 characters", () => {
  const longTitle =
    "An Extraordinarily Long Cinematic Short Film Title That Keeps Going Past One Hundred Characters Without Stopping";
  const normalized = normalizeTitle(longTitle);
  assert.ok(normalized.length < 100);
  assert.ok(normalized.length > 0);
});

test("normalizeHashtag formats clean hashtags without spaces", () => {
  assert.equal(normalizeHashtag("Indie Music"), "#IndieMusic");
  assert.equal(normalizeHashtag("##ShortFilm!"), "#ShortFilm");
  assert.equal(normalizeHashtag("   "), null);
});

test("validateAndNormalizeAiResponse validates 5 titles, description, and 12 unique hashtags", () => {
  const rawJson = JSON.stringify({
    titles: [
      "Midnight in Tokyo — Official Synthwave Visual",
      "Late Night Drive Through Neon Tokyo (Synthwave)",
      "Midnight in Tokyo | Retro Synth Track",
      "Driving Past Shibuya at 2 AM — Original Song",
      "Neon Rain & Cassette Dreams: Midnight in Tokyo",
    ],
    description: "A late-night synthwave journey.\n\nSubscribe for more.",
    hashtags: [
      "#Synthwave",
      "#MidnightInTokyo",
      "#IndieMusic",
      "#RetroVibes",
      "#NightDrive",
      "#ElectronicMusic",
      "#ChillSynth",
      "#NewMusic",
      "#MusicVideo",
      "#TokyoNights",
      "#AudioVisual",
      "#CreativeStudio",
    ],
  });

  const validated = validateAndNormalizeAiResponse(rawJson);
  assert.equal(validated.ok, true);
  if (validated.ok) {
    assert.equal(validated.data.titles.length, 5);
    assert.equal(validated.data.hashtags.length, 12);
    assert.match(validated.data.description, /Subscribe for more/);
  }
});

test("validateAndNormalizeAiResponse rejects incomplete AI payloads", () => {
  const invalid = validateAndNormalizeAiResponse({
    titles: ["Only One Title"],
    description: "Desc",
    hashtags: ["#One"],
  });
  assert.equal(invalid.ok, false);
});

test("formatYouTubeExport and buildDownloadFilename produce clean output", () => {
  const exported = formatYouTubeExport({
    selectedTitle: "The Last Letter | Short Film",
    description: "Line one\nLine two",
    hashtags: ["#ShortFilm", "#Cinema"],
  });

  assert.match(exported, /^TITLE:\nThe Last Letter \| Short Film/);
  assert.match(exported, /DESCRIPTION:\nLine one\nLine two/);
  assert.match(exported, /HASHTAGS:\n#ShortFilm #Cinema/);
  assert.equal(
    buildDownloadFilename("The Last Letter | Short Film"),
    "the-last-letter-short-film.txt"
  );
});

test("checkRateLimit enforces sliding window limits", () => {
  resetRateLimitStore();
  const baseTime = 1_000_000;
  for (let i = 0; i < 3; i += 1) {
    const res = checkRateLimit("127.0.0.1", 3, 60_000, baseTime + i * 100);
    assert.equal(res.allowed, true);
  }
  const blocked = checkRateLimit("127.0.0.1", 3, 60_000, baseTime + 500);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);

  const afterWindow = checkRateLimit(
    "127.0.0.1",
    3,
    60_000,
    baseTime + 61_000
  );
  assert.equal(afterWindow.allowed, true);
});

test("all inspiration demo outputs satisfy strict metadata validation", () => {
  const entries = Object.values(EXAMPLE_DEMO_OUTPUTS);
  assert.equal(entries.length, 4);

  for (const entry of entries) {
    const validated = validateAndNormalizeAiResponse(entry.metadata);
    assert.equal(
      validated.ok,
      true,
      `Expected demo output ${entry.exampleId} to pass validation`
    );
    if (validated.ok) {
      assert.equal(validated.data.titles.length, 5);
      assert.equal(validated.data.hashtags.length, 12);
      for (const title of validated.data.titles) {
        assert.ok(title.length < 100);
      }
    }
  }
});

test("validateGenerateInput and adaptDemoOutputToSettings support custom quantities", () => {
  const validCustom = validateGenerateInput({
    idea: "An ambient guitar piece recorded in a rainy cabin.",
    contentType: "music",
    tone: "Emotional",
    language: "English",
    titleCount: 10,
    hashtagCount: 20,
    descriptionStyle: "detailed",
    includeCta: false,
  });
  assert.equal(validCustom.ok, true);
  if (validCustom.ok) {
    assert.equal(validCustom.data.titleCount, 10);
    assert.equal(validCustom.data.hashtagCount, 20);
    assert.equal(validCustom.data.descriptionStyle, "detailed");
    assert.equal(validCustom.data.includeCta, false);
  }

  const invalidCount = validateGenerateInput({
    idea: "A thriller short film about a locked room.",
    contentType: "film",
    tone: "Mysterious",
    language: "English",
    titleCount: 99,
  });
  assert.equal(invalidCount.ok, false);

  const clampedSettings = normalizeStudioSettings({
    titleCount: 25,
    hashtagCount: 40,
    descriptionStyle: "concise",
    includeCta: false,
  });
  const adapted = adaptDemoOutputToSettings(
    EXAMPLE_DEMO_OUTPUTS["midnight-in-tokyo"],
    clampedSettings
  );
  assert.equal(adapted.titles.length, 25);
  assert.equal(adapted.hashtags.length, 40);
});

test("normalizeModelSelection migrates retired models to default active model", () => {
  assert.equal(DEFAULT_CLIENT_MODEL, "gemini-2.5-flash");
  assert.equal(normalizeModelSelection("gemini-2.0-flash"), DEFAULT_CLIENT_MODEL);
  assert.equal(normalizeModelSelection(""), DEFAULT_CLIENT_MODEL);
  assert.equal(normalizeModelSelection("gemini-2.5-flash"), "gemini-2.5-flash");
});

test("playThemeSwitchSound no-ops safely when Web Audio is unavailable", () => {
  assert.equal(playThemeSwitchSound("dark"), false);
  assert.equal(playThemeSwitchSound("light"), false);
});
