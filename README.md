# Idea Machine

**Idea Machine** is an AI creative studio tool built for musicians, filmmakers, and creative teams to turn a simple song or film concept into YouTube-ready titles, descriptions, and hashtags in seconds.
---

## Features

- **Music & Film Modes**: Tailored placeholders, prompts, and metadata framing for songs or films.
- **Creative Tone & Language Controls**: Choose from 6 tones (`Cinematic`, `Emotional`, `Catchy`, `Mysterious`, `Professional`, `Energetic`) and 5 languages (`English`, `Hindi`, `Hinglish`, `Spanish`, `French`).
- **Structured AI Generation**: Server-side Google Gemini integration returning 5 unique titles (under 100 characters), 1 polished description, and 12 deduplicated hashtags.
- **Interactive Editing & Export**:
  - Pick your preferred YouTube title with live character counts and one-click copy.
  - Edit the generated description in place while preserving line breaks.
  - Remove individual hashtags or copy all remaining tags at once.
  - **Copy everything** in a clean YouTube-ready bundle or **Download as TXT**.
- **Starter Inspiration Cards**: 4 clickable example prompts for instant exploration.
- **Local Generation History**: Automatically saves the latest 10 generations in `localStorage` with reopen, individual delete, and clear actions — no login required.
- **Editorial Scrapbook UI & Accessibility**: Custom mixed typography, pastel card hierarchy, playful SVG collage stickers, accessible drawer/controls, and full `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (`@google/genai`)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage`
- **Deployment**: Vercel

---

## Local Installation

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd IdeaMachine
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Then add your Google Gemini API key and preferred model in `.env.local`:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.8-flash
   ```

---

## Environment Variables & Gemini API Setup

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Yes | — | Server-side API key from Google AI Studio. Never exposed to the browser. |
| `GEMINI_MODEL` | No | `gemini-3.8-flash` | Gemini model supporting structured JSON output (`responseMimeType: "application/json"`). |

### Getting a Gemini API Key

1. Open [Google AI Studio](https://aistudio.google.com/).
2. Sign in and click **Get API key** → **Create API key**.
3. Paste the key into `GEMINI_API_KEY` inside `.env.local`.

---

## Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Scripts

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Deploying to Vercel

1. Push the repository to GitHub (make sure `.env.local` is never committed; only `.env.example` is tracked).
2. Import the project in [Vercel](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL` (e.g., `gemini-3.8-flash`)
4. Click **Deploy**.

---

## Project Structure

```text
src/
  app/
    api/generate/route.ts   # Server-side Gemini endpoint + validation + rate limiting
    globals.css             # Theme palette, paper grain, grid, zine shadows, marquee
    layout.tsx              # Mixed editorial font setup & page metadata
    page.tsx                # Root page entry
  components/
    Navbar.tsx              # Minimal navigation bar & custom typographic logo
    Hero.tsx                # Editorial hero + scrapbook collage elements
    Marquee.tsx             # Animated studio ticker
    IdeaGenerator.tsx       # Content type, idea input, tone, language & generate CTA
    ExamplePrompts.tsx      # 4 starter pastel inspiration cards
    LoadingState.tsx        # Animated star/sparkle loader with rotating messages
    GeneratedResults.tsx    # Results section + global actions (Copy, Download, Regenerate)
    TitleCard.tsx           # Pastel pink card for 5 selectable/copyable titles
    DescriptionCard.tsx     # Pastel blue editable description card
    HashtagCard.tsx         # Pastel green removable hashtag chip card
    HistoryDrawer.tsx       # Accessible slide-over LocalStorage history drawer
    HowItWorks.tsx          # Compact 3-step guide
    Footer.tsx              # Dark editorial footer with oversized mixed typography
    ScrapbookDecor.tsx      # Retro SVG stickers (camera, headphones, vinyl, stars, cursors)
    Toast.tsx               # Tactile toast notifications
    IdeaMachineStudio.tsx   # Main interactive client state orchestrator
  lib/
    constants.ts            # Palette, tones, languages, examples, loading copy
    export.ts               # Clipboard & TXT export helpers
    gemini.ts               # Server-only @google/genai integration & schema
    rate-limit.ts           # Sliding-window rate limiter
    storage.ts              # LocalStorage history persistence (latest 10 items)
    validation.ts           # Client/server input & AI output validation
  types/
    idea.ts                 # Shared TypeScript interfaces
```

---

## AI Tools Used During Development

- **Antigravity AI Coding Assistant**: Used to architect components, TypeScript validation, Gemini structured JSON integration, and responsive Tailwind CSS styling.
- **Google Gemini (`gemini-3.8-flash`)**: Powers runtime YouTube metadata generation inside the application.

---

## Future Improvements

- Optional thumbnail concept & color-palette suggestions for music and film releases.
- YouTube chapter timestamp generator for long-form music mixes or film behind-the-scenes videos.
- Export presets for YouTube Shorts vs. full-length releases.
- Distributed rate limiting (e.g., Upstash Redis) for high-traffic production deployments.
