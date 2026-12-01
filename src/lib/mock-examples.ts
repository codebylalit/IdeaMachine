import type {
  ContentType,
  GeneratedMetadata,
  StudioSettings,
} from "../types/idea.ts";
import { DEFAULT_STUDIO_SETTINGS } from "./constants.ts";

export interface DemoOutputEntry {
  exampleId: string;
  contentType: ContentType;
  metadata: GeneratedMetadata;
}

/**
 * Curated sample metadata for each starter inspiration card so evaluators
 * can preview and test the full studio workflow without a Gemini API key.
 */
export const EXAMPLE_DEMO_OUTPUTS: Record<string, DemoOutputEntry> = {
  "midnight-in-tokyo": {
    exampleId: "midnight-in-tokyo",
    contentType: "music",
    metadata: {
      titles: [
        "Midnight in Tokyo — Cinematic Synthwave Track",
        "Driving Through Neon Tokyo at 2 AM (Synthwave)",
        "Midnight in Tokyo | Retro Outrun & Night Drive Music",
        "Neon Rain & Cassette Dreams — Midnight in Tokyo",
        "Late-Night City Lights: Midnight in Tokyo (Official Audio)",
      ],
      description: [
        "Inspired by quiet expressways, neon reflections on wet asphalt, and late-night drives after midnight.",
        "",
        "Midnight in Tokyo blends warm analog synths, punchy retro drums, and atmospheric pads built for nocturnal focus, night drives, and visual storytelling.",
        "",
        "Put on your headphones, dim the lights, and let the city drift by.",
        "If this track fits your late-night playlist, subscribe and drop a comment about where you are listening from.",
      ].join("\n"),
      hashtags: [
        "#MidnightInTokyo",
        "#Synthwave",
        "#NightDrive",
        "#RetroMusic",
        "#CinematicSynth",
        "#Outrun",
        "#NeonVibes",
        "#IndieElectronic",
        "#InstrumentalMusic",
        "#LateNightVibes",
        "#ChillSynth",
        "#MusicProduction",
      ],
    },
  },
  "the-last-letter": {
    exampleId: "the-last-letter",
    contentType: "film",
    metadata: {
      titles: [
        "The Last Letter — Emotional Short Film",
        "Some Words Arrive Too Late | The Last Letter (Short Film)",
        "The Unopened Envelope That Changed Everything — Short Film",
        "The Last Letter | An Independent Drama Short",
        "What If You Never Opened It? — The Last Letter (Short Film)",
      ],
      description: [
        "Years after a quiet goodbye, a single unopened envelope resurfaces inside an old coat pocket—forcing a choice between leaving the past sealed or reading the truth inside.",
        "",
        "The Last Letter is an intimate, character-driven short film exploring memory, unspoken regret, and the small moments that stay with us.",
        "",
        "Watch in fullscreen with sound on for the full experience.",
        "Let us know what you think the letter meant to you in the comments, and subscribe for more original short films.",
      ].join("\n"),
      hashtags: [
        "#TheLastLetter",
        "#ShortFilm",
        "#IndieFilm",
        "#EmotionalDrama",
        "#Storytelling",
        "#Filmmaking",
        "#ShortFilmShowcase",
        "#Cinema",
        "#IndependentCinema",
        "#DramaShort",
        "#FilmDirecting",
        "#WatchShortFilms",
      ],
    },
  },
  "somewhere-between-us": {
    exampleId: "somewhere-between-us",
    contentType: "music",
    metadata: {
      titles: [
        "Somewhere Between Us — Indie Love Song",
        "Drifting Apart Quietly | Somewhere Between Us (Audio)",
        "Somewhere Between Us — Melancholic Acoustic Indie",
        "When Two People Become Strangers | Somewhere Between Us",
        "Somewhere Between Us (Original Indie Track)",
      ],
      description: [
        "Written for the quiet space between holding on and letting go.",
        "",
        "Somewhere Between Us captures the bittersweet feeling of realizing two people are slowly growing in different directions—even when the memories still feel close.",
        "",
        "Best heard late at night with headphones on.",
        "If this song resonated with you, save it to your playlist and subscribe for upcoming acoustic releases.",
      ].join("\n"),
      hashtags: [
        "#SomewhereBetweenUs",
        "#IndieMusic",
        "#IndieLoveSong",
        "#SadIndie",
        "#AcousticVibes",
        "#HeartbreakSong",
        "#OriginalMusic",
        "#SingerSongwriter",
        "#DreamyIndie",
        "#LateNightListening",
        "#EmotionalMusic",
        "#NewIndie",
      ],
    },
  },
  "03-17-am": {
    exampleId: "03-17-am",
    contentType: "film",
    metadata: {
      titles: [
        "03:17 AM — Psychological Thriller Short Film",
        "Never Answer a Call at 03:17 AM | Thriller Short",
        "03:17 AM: One Phone Call. Zero Answers. (Short Film)",
        "Who Is Calling at 03:17 AM? — Mystery Short Film",
        "03:17 AM | A Late-Night Psychological Suspense Film",
      ],
      description: [
        "Every night at 03:17 AM, the landline rings once—and the voice on the other end already knows what happens next.",
        "",
        "03:17 AM is a tense psychological thriller short built around silence, paranoia, and a mystery that refuses to stay on the line.",
        "",
        "Best watched in the dark with headphones.",
        "Share your theory about the caller in the comments below and subscribe for our next thriller short.",
      ].join("\n"),
      hashtags: [
        "#0317AM",
        "#PsychologicalThriller",
        "#ThrillerShortFilm",
        "#MysteryFilm",
        "#SuspenseShort",
        "#IndieThriller",
        "#ShortFilm",
        "#HorrorThriller",
        "#Filmmaking",
        "#CinematicSuspense",
        "#PlotTwist",
        "#IndieCinema",
      ],
    },
  },
};

const EXTRA_MUSIC_TITLES = [
  "Studio Cut: Late Night Sessions (Visualizer)",
  "Midnight Echoes — Unreleased Studio Version",
  "Turn Up the Volume | Original Track & Audio",
  "Dreamscape Audio — Chill Late-Night Listening",
  "After Hours Mix: Atmospheric Indie Cut",
  "Headphones On: Ambient Story in Sound",
  "Slow Burn Melody (Full Official Audio)",
  "Evening Horizon — Original Studio Release",
  "Analog Tape Sessions — Track Preview",
  "Quiet Hours | Cinematic Soundscape",
];

const EXTRA_FILM_TITLES = [
  "Official Short Film Selection — Full Story",
  "Watch Until the Final Frame (Indie Short)",
  "A Quiet Character Study | Independent Film",
  "Director's Cut — Late-Night Short Film",
  "One Scene, One Turning Point (Short Film)",
  "Behind the Silence — Original Drama Short",
  "Captured on 35mm Aesthetic | Indie Short",
  "What Happens After Dark? (Short Film)",
  "Minimalist Storytelling | Independent Cinema",
  "Festival-Style Short Film — Full Watch",
];

const EXTRA_MUSIC_HASHTAGS = [
  "#NewMusicRelease",
  "#IndependentArtist",
  "#MusicLovers",
  "#HeadphoneMusic",
  "#NightPlaylist",
  "#AmbientVibes",
  "#SoundDesign",
  "#OriginalAudio",
  "#IndiePlaylist",
  "#CreativeStudio",
  "#YouTubeMusic",
  "#TrackOfTheDay",
  "#ChillBeats",
  "#AnalogSynths",
  "#AudioVisual",
  "#DreamySounds",
  "#StudioSession",
  "#MusicDiscovery",
];

const EXTRA_FILM_HASHTAGS = [
  "#IndependentFilm",
  "#FilmCommunity",
  "#ShortFilmOfTheDay",
  "#Cinematography",
  "#VisualStorytelling",
  "#IndieDirector",
  "#FilmProduction",
  "#MovieLovers",
  "#NarrativeShort",
  "#CreativeDirection",
  "#YouTubeCinema",
  "#MicroBudgetFilm",
  "#FilmFestival",
  "#IndieCreators",
  "#Screenwriting",
  "#MoodyCinema",
  "#Auteur",
  "#FilmArt",
];

export function adaptDemoOutputToSettings(
  entry: DemoOutputEntry,
  settings: StudioSettings = DEFAULT_STUDIO_SETTINGS
): GeneratedMetadata {
  const baseTitles = [...entry.metadata.titles];
  const extraTitles =
    entry.contentType === "music" ? EXTRA_MUSIC_TITLES : EXTRA_FILM_TITLES;
  for (const title of extraTitles) {
    if (baseTitles.length >= settings.titleCount) break;
    if (!baseTitles.includes(title)) {
      baseTitles.push(title);
    }
  }
  let titleVariant = 1;
  while (baseTitles.length < settings.titleCount) {
    const base = entry.metadata.titles[(titleVariant - 1) % entry.metadata.titles.length];
    const candidate = `${base} — Alt Cut #${titleVariant}`.slice(0, 99);
    if (!baseTitles.includes(candidate)) {
      baseTitles.push(candidate);
    }
    titleVariant += 1;
  }
  const titles = baseTitles.slice(0, settings.titleCount);

  const baseTags = [...entry.metadata.hashtags];
  const extraTags =
    entry.contentType === "music" ? EXTRA_MUSIC_HASHTAGS : EXTRA_FILM_HASHTAGS;
  for (const tag of extraTags) {
    if (baseTags.length >= settings.hashtagCount) break;
    if (!baseTags.includes(tag)) {
      baseTags.push(tag);
    }
  }
  let tagVariant = 1;
  while (baseTags.length < settings.hashtagCount) {
    const prefix = entry.contentType === "music" ? "#StudioMix" : "#IndieScene";
    const candidate = `${prefix}${tagVariant}`;
    if (!baseTags.includes(candidate)) {
      baseTags.push(candidate);
    }
    tagVariant += 1;
  }
  const hashtags = baseTags.slice(0, settings.hashtagCount);

  const paragraphs = entry.metadata.description.split("\n\n");
  const coreParagraphs = settings.includeCta
    ? paragraphs
    : paragraphs.slice(0, Math.max(1, paragraphs.length - 1));

  let description = coreParagraphs.join("\n\n");
  if (settings.descriptionStyle === "concise") {
    description = coreParagraphs[0] ?? entry.metadata.description;
    if (settings.includeCta && paragraphs.length > 1) {
      description = `${description}\n\n${paragraphs[paragraphs.length - 1]}`;
    }
  } else if (settings.descriptionStyle === "detailed") {
    const moodNote =
      entry.contentType === "music"
        ? "Crafted with layered textures and dynamic pacing for late-night playlists, creative edits, and immersive listening."
        : "Built around visual atmosphere, pacing, and emotional subtext—crafted for viewers who appreciate character-first cinema.";
    description = `${description}\n\n${moodNote}`;
  }

  return {
    titles,
    description,
    hashtags,
  };
}

export function getDemoOutputByExampleId(
  exampleId: string,
  settings?: StudioSettings
): DemoOutputEntry | null {
  const found = EXAMPLE_DEMO_OUTPUTS[exampleId];
  if (!found) return null;
  return {
    ...found,
    metadata: adaptDemoOutputToSettings(found, settings),
  };
}

export function getDemoOutputForContentType(
  contentType: ContentType,
  settings?: StudioSettings
): DemoOutputEntry {
  const base =
    contentType === "film"
      ? EXAMPLE_DEMO_OUTPUTS["the-last-letter"]
      : EXAMPLE_DEMO_OUTPUTS["midnight-in-tokyo"];
  return {
    ...base,
    metadata: adaptDemoOutputToSettings(base, settings),
  };
}
