# ISHAN: Complete Brand, Design & Build Specification

**Repo:** `exceptionalappstudios-ship-it/ishan_demo` · **Branch:** `main` · **Status:** built and tested, not yet deployed
**Snapshot date for all stats and content:** December 2026

This one document holds everything needed to understand, rebuild, extend or hand off the ISHAN website.

## Contents
1. Project brief
2. Brand strategy
3. Brand identity (logo, colour, type, devices, photography, voice)
4. Design system (tokens, spacing, components, states)
5. Page specification (section by section)
6. Responsive behaviour
7. Interaction & motion
8. Accessibility
9. Content inventory (links, releases, videos, assets)
10. Data model (`js/data.js`)
11. Technical architecture
12. Security standard
13. Performance & SEO
14. Deployment
15. Maintenance
16. Open items & decisions
17. QA checklist

---

## 1. Project brief

| | |
|---|---|
| **Client** | ISHAN, independent singer-songwriter from Melbourne, Australia |
| **Deliverable** | Single-page official website |
| **Primary goal** | YouTube subscribers |
| **Secondary goals** | Instagram follows and DMs (the way to reach the artist), streaming on any app, word-of-mouth sharing |
| **Must have** | All music videos showcased (music only, no vlogs). A subscribe button everywhere it matters. Mood sections ("Newly released", "Feeling happy", etc.). Instagram follow button. Every streaming app from the smart link. The artist's own photos and videos used throughout. |
| **Design references supplied** | Kaio Gomez (warm orange, sun circle behind portrait, bold condensed type, "new album" card). Kuzi Cee (dark maroon, big headline + "read more" blocks, nav with social icons). A plain link list (Instagram, Spotify, Apple Music, TikTok, Discord, Newsletter, Linktree). The design takes cues from these but is its own identity. |

### Sources
| What | Where |
|---|---|
| YouTube channel | https://www.youtube.com/channel/UCRriWpKuyxBi3mMoeiD5kqw (37.2K subs, 128 long-form videos, daily Shorts) |
| YouTube RSS (latest 15) | https://www.youtube.com/feeds/videos.xml?channel_id=UCRriWpKuyxBi3mMoeiD5kqw |
| Smart link | https://ishan.lnk.to/CrazyHappy |
| Instagram | https://www.instagram.com/ishanincaps/ |
| Apple Music artist | https://music.apple.com/au/artist/ishan/1631726632 |
| Spotify artist | https://open.spotify.com/artist/4bOSK7fslWnqp8M4YQRBzm |
| Channel bio | "Singer songwriter from Melbourne 🤘🏽 · Album 2 (New) – Am I Alive? · Album 1 – Who the hell is Klara?" |

---

## 2. Brand strategy

### Positioning
ISHAN writes honest, sunlit indie-pop and plays it to strangers on Melbourne street corners: trams, loop pedals, good weather. The brand should feel like the artist's own camera roll curated with care. Never label-made.

### Audience
- **Discoverers (primary):** 16–34, found a Short or Reel, curious, one tap from subscribing or leaving.
- **Fans:** already know *My Mouth (la la la)*, want the new album and the live/acoustic versions.
- **Locals & bookers:** saw a busking set, want to reach out (Instagram DM).

### Conversion funnel
`Watch a video` → **`Subscribe on YouTube`** → `Follow / DM on Instagram` → `Stream on their app` → `Share a song`
Every section either ends in a subscribe action or sits next to one.

### Proof points (Dec 2026)
- 37.2K YouTube subscribers (goal: 50K)
- 6.4M views on *My Mouth (la la la)* (Official Lyric Video)
- 2 albums + 1 EP + 14 singles
- 128 long-form videos, plus a new busking Short almost daily

### Brand idea: "Always in caps"
The handle is literally `@ishanincaps`, and every platform writes the name **ISHAN** in capitals. That quirk becomes the identity: a heavy, condensed, all-caps wordmark that's **loud like a gig poster**, paired with handwritten asides that are **quiet like a note on a setlist**. Loud name, soft voice.

### Brand pillars
| Pillar | Means | Shows up as |
|---|---|---|
| **Honest** | First person, plain words, no hype | Copy written as ISHAN ("I'm a singer-songwriter…") |
| **Sunlit** | Golden hour, good weather, lamp light | Amber sun motif, warm photography |
| **Street-level** | Trams, corners, loop pedals | Street Sessions rail, live/looped filter |
| **Hand-made** | Imperfect, personal | Caveat handwriting, rotated stickers, film grain |

---

## 3. Brand identity

### 3.1 Wordmark
- Text: **ISHAN**, always uppercase. Never "Ishan", never "ishan".
- Font: Big Shoulders Display, weight 900, letter-spacing +0.02em.
- **Sun dot:** 8px amber (`#FFB23F`) circle directly after the N, top-aligned (margin-left 3px, margin-top 3px).
- Clear space: the height of the letter "I" on all sides.
- Minimum size: 20px cap height (nav uses 30px).
- Colour: paper `#F3EBDD` on dark, ink `#141611` on light. The dot is always amber.
- **Footer variant:** outline-only, 2px stroke at 18% paper, 120–420px.

### 3.2 Favicon / avatar mark
64×64, 14px radius, forest `#0D1310` square, cream vertical bar (the "I", 12×36 at x18 y14, radius 2), amber sun (r9 at 44,20). File: `assets/favicon.svg`.

### 3.3 Colour palette
Every colour is sampled from ISHAN's own release photography.

| Token | Hex | Pulled from | Role |
|---|---|---|---|
| `--forest` | `#0D1310` | Fern forest at dusk (*Am I Alive?* cover) | Page background, dark sections |
| `--forest-2` | `#141C17` | | Raised dark surfaces, cards, player |
| `--forest-3` | `#1E2A22` | | Hover surfaces, thumbnail placeholders, progress track |
| `--paper` | `#F3EBDD` | Cream T-shirt, overexposed skies | Light sections, primary text on dark |
| `--paper-2` | `#E8DCC7` | | Cover placeholders, tab track |
| `--ink` | `#141611` | | Text on paper/amber |
| `--ink-soft` | `#4A4A40` | | Secondary text on paper |
| `--amber` | `#FFB23F` | Lamp glow (*Who the hell is Klara?*) | Sun motif, primary accent, play buttons, labels on dark, marquee, Street section |
| `--ember` | `#FF5532` | Red jacket (*You and I*), Melbourne trams | **Subscribe button only**, plus "Live" tag and recording dot |
| `--sky` | `#8DB8FF` | Blue sky (*Chasing Cars*, *My Mouth*) | "In my feelings" mood, lyric-video tag |
| `--fern` | `#A8D5A2` | Forest ferns | "Unplugged" / "Learn it" moods, success messages |
| `--dusk` | `#B9A2FF` | Purple bedroom (*Supernova*) | "Late-night drive" / "Behind the song" |
| `--muted` | paper @ 68% | | Secondary text on dark |
| `--line` | paper @ 14% | | Borders on dark |
| `--line-ink` | ink @ 16% | | Borders on paper |

**Colour rules**
1. **Ember means Subscribe.** No other button uses it, so the subscribe action always stands out.
2. Text on amber or ember is always dark (`#141611` / `#180804`), never white. Contrast is above 6:1.
3. Labels on paper use `#C2361A`. Labels on amber use `#7A1F0C`.
4. Instagram button: gradient `120deg, #FFB23F → #FF5532 45% → #D63A8E`, dark text `#1A0610`.
5. Screen mix: about 70% forest or paper, 20% photography, 10% accent.

**Platform icon tile colours** (40–44px rounded tiles, dark glyph):
Spotify `#1ED760` · Apple Music `#FF5A6E` · YouTube / YT Music `#FF5532` · Amazon `#4FD1E8` · Deezer `#B9A2FF` · TIDAL `#F3EBDD` · Instagram `#FFB23F` · TikTok `#F3EBDD` · Discord `#8C9EFF` · Newsletter `#FFB23F` · Linktree `#A8D5A2`

### 3.4 Typography
Loaded from Google Fonts with `display=swap`.

| Role | Family | Weights | Fallback |
|---|---|---|---|
| Display | **Big Shoulders Display** | 700, 800, 900 | "Arial Narrow", Impact, sans-serif |
| Body / UI | **Instrument Sans** | 400, 500, 600, 700 | system-ui, -apple-system, "Segoe UI", sans-serif |
| Handwritten | **Caveat** | 600, 700 | "Segoe Print", cursive |

**Type scale**
| Style | Font | Size | Line height | Case / tracking |
|---|---|---|---|---|
| Hero name (H1) | Display 900 | `clamp(120px, 21vw, 300px)` | 0.8 | Upper, −0.01em |
| Section title (H2) | Display 900 | `clamp(44px, 7vw, 96px)` | 0.9 | Upper |
| Card title (H3) | Display 800 | `clamp(26px, 3vw, 34px)` | 1.0 | Upper |
| Feature video title | Display 900 | `clamp(36px, 4.5vw, 64px)` | 0.9 | Upper |
| Album card title | Display 800 | 44px | 1.0 | Upper |
| Release / drop title | Display 800 | 21–24px (albums 34px) | 1.0–1.05 | Upper |
| Stat number | Display 800 | 40px (32px mobile) | 1.0 | |
| Lead | Body 400 | `clamp(18px, 1.6vw, 21px)` | 1.6 | |
| Body | Body 400 | 17px (16px mobile) | 1.6 | |
| Section intro | Body 400 | 18px | 1.6 | max 56ch |
| Button | Body 700 | 15px (14px small) | 1 | +0.01em |
| Nav link | Body 600 | 14px | | Upper, +0.1em |
| Label / eyebrow | Body 600 | 13px | 1 | Upper, +0.14em |
| Tag / badge | Body 700 | 11–12px | | Upper, +0.1em |
| Handwritten aside | Caveat 700 | 24–40px | 1.05–1.1 | Rotated −4° to −7° |

**Rules:** display type is always uppercase. Use at most one handwritten aside per section, 8 words or fewer. Highlighted words in headings use 55% opacity ("Am I Alive? *is out now.*").

### 3.5 Graphic devices
| Device | Spec | Where |
|---|---|---|
| **The sun** | Circle, 78% of portrait width, radial gradient `#FFD07A → #FFB23F 55% → #F08A24`, offset right −14% / top −8%, behind the image | Hero portrait |
| **The arch** | Image with 240px top radius, 28px bottom radius, 4:5 ratio | Hero portrait |
| **Sticker** | Pill, ember background, dark Caveat text 24–30px, rotated −7°, shadow | "speakers up ↗" on the portrait |
| **Section label** | `01 / Newly released` (number, slash, name) | Every section eyebrow |
| **Marquee tape** | Amber band, 2px ink top/bottom border, Display 900 28px uppercase, "✺" separators, 32s loop | Under the hero |
| **Film grain** | SVG fractal noise, 7% opacity | Hero only |
| **Glow** | Radial amber 16% top-right, fern 10% bottom-left | Hero background |
| **Outline wordmark** | Transparent fill, 2px stroke at 18% paper | Footer |
| **Pulse dot** | 8px ember with expanding ring, 2s | "New album" kicker |

### 3.6 Photography
- Use **only the artist's own images**: release cover photos, the YouTube banner and avatar, video thumbnails, Shorts frames.
- Keep the natural, warm grade. No duotones, no heavy filters.
- Never crop through the eyes. Portraits use `object-position: 50% 30%`.
- Portraits go in the hero and About. Busking frames go in Street Sessions. Cover art goes in drops, discography and the Instagram mosaic.

### 3.7 Voice & copy
- Write as ISHAN, in first person. Never "the artist".
- Short and warm. Asides in lowercase handwriting (*always in caps ↙*, *speakers up ↗*).
- Signature phrase: **"Speakers up."** (already a recurring caption and a T-shirt).
- **Don't:** invent press quotes or facts, use superlatives, create fake urgency, or speak for the artist about things he hasn't said.

**Approved copy (live on the site)**
| Spot | Copy |
|---|---|
| Hero lead | Honest songs from Melbourne. Written on trams, tested on street corners, finished on the drive home. |
| Hero aside | always in caps ↙ |
| Portrait sticker | speakers up ↗ |
| Marquee | Speakers up ✺ New album — Am I Alive? ✺ Subscribe on YouTube ✺ Busking Melbourne ✺ |
| 01 title | Am I Alive? *is out now.* |
| Album card | The second record, following 2024's *Who the hell is Klara?* Go deeper with the producer interview and the making-of films. |
| 02 title / intro | How are you feeling? · Every music video, live session and acoustic take on the channel. Pick a feeling and press play. |
| 03 title / CTA | Busking Melbourne, one corner at a time. · New short almost every day. Subscribe so you catch the next one → |
| 04 title | Every record so far. |
| 05 title | Crazy Happy, *on your app.* |
| 06 title / intro | Independent music travels person to person. · No big machine behind these songs. Every subscribe, follow and share helps the next one reach someone who needs it. |
| Ways | 1 Subscribe on YouTube: The single biggest thing you can do. It takes one tap, and it's free. · 2 Follow & say hi on Instagram: Behind-the-scenes, busking spots, release news. DMs are the best way to reach out. · 3 Send a song to a friend: Word of mouth is how indie songs travel. Share the one that got you. |
| 07 About | Hi, I'm ISHAN. · I'm a singer-songwriter from Melbourne. Most days you'll find me busking somewhere in the city with a guitar and a loop pedal, or chasing good weather with a camera. · My debut album, *Who the hell is Klara?*, came out in 2024. Album two, *Am I Alive?*, is out now. Thanks for listening. It genuinely means everything. · — ISHAN |
| IG note | Got a gig, a collab, or a song that got you through the week? Send a message on Instagram → |
| Player | Enjoying it? Subscribe · Open on YouTube |
| Share text | Found an artist you should hear: ISHAN, singer-songwriter from Melbourne. |
| Footer | © 2026 ISHAN. Made in Melbourne. |

> The About bio is a draft built only from public facts (Melbourne, busking with a loop pedal, the two albums, his "chase good weather" caption). It needs the artist's approval.

---

## 4. Design system

### 4.1 Layout tokens
| Token | Value |
|---|---|
| Max content width `--max` | 1280px |
| Gutter `--gutter` | `clamp(16px, 4vw, 48px)` |
| Section padding | `clamp(80px, 11vw, 140px)` top and bottom |
| Section head → content | 44px |
| Radius `--r-sm` / `--r-md` / `--r-lg` | 10 / 18 / 28px |
| Pills | 999px |
| Shadow `--shadow` | `0 20px 50px -20px rgba(0,0,0,.55)` |
| Easing `--ease` | `cubic-bezier(.2,.7,.2,1)` |
| Scroll offset for anchors | 80px |

**Spacing rhythm:** 4 · 6 · 8 · 10 · 12 · 14 · 16 · 18 · 22 · 24 · 28 · 32 · 36 · 44 · 56px.

### 4.2 Section surfaces
| Surface | Background | Text | Label colour |
|---|---|---|---|
| Forest (default) | `#0D1310` | paper | amber |
| Forest raised (Support) | `#141C17` | paper | amber |
| Paper | `#F3EBDD` | ink | `#C2361A` |
| Sun (Street) | `#FFB23F` | ink | `#7A1F0C` |

Order on the page: Forest (hero) → Amber tape → **Paper** (01) → **Forest** (02) → **Sun** (03) → **Paper** (04) → **Forest** (05) → **Forest raised** (06) → **Paper** (07) → Forest (footer). The alternation gives rhythm, and no two neighbouring sections share a surface.

### 4.3 Buttons
Base: pill, min-height 48px, horizontal padding 22px, gap 10px, 20px icon, Body 700 15px, 2px border. Hover: lift 2px. Active: back to 0.

| Variant | Background | Text | Use |
|---|---|---|---|
| `btn--sub` | ember `#FF5532` (hover `#FF6B4C`) + ember glow | `#180804` | **Subscribe only** |
| `btn--amber` | amber + amber glow | ink | Primary play action |
| `btn--ig` | Instagram gradient | `#1A0610` | Instagram follow |
| `btn--ink` | ink | paper | Actions on paper (Apple Music, Spotify) |
| `btn--ghost-ink` | transparent, ink border | ink | Secondary on paper |
| `btn--line` | transparent, `--line` border (hover: paper) | paper | Secondary on dark |
| `btn--sm` | | | 40px tall, 16px padding, 14px text, 17px icon |
| `icon-btn` | 44px circle, 2px `--line` border | paper | Social, arrows, player controls |
| `icon-btn--ink` | same with `--line-ink` | ink | On amber or paper |

### 4.4 Components
| Component | Spec |
|---|---|
| **Nav** | Fixed. 14px vertical padding. Transparent over the hero; after 40px of scroll becomes `rgba(13,19,16,.82)` with 14px blur and a bottom hairline. Wordmark 30px, 6 links with 26px gaps, IG icon-btn and small Subscribe pill on the right. Active section link turns paper (`aria-current`). |
| **Kicker** | Pill with 1px line border, 8×14 padding, 14px 600, pulse dot + text. |
| **Stats row** | Top border hairline, 24px padding-top, 44px margin. Number (Display 40) above a 13px muted label. |
| **Feature video** | 16:10, radius 28, maxres thumbnail cover, bottom gradient to 78% black, 88px cream play badge in the centre (scales 1.08 on hover). Caption bottom-left: amber tag, Display title, 15px meta. |
| **Album card** | `#FFF8EC`, ink hairline, radius 28, 22px padding, cover (radius 18, max 300px tall), label, 44px title, 15px description, button row. |
| **Cover tile** | 1:1, radius 18, paper-2 placeholder. 42px cream play disc bottom-right, appears on hover/focus. Image scales 1.05 on hover. |
| **Mood chip** | Pill, 52px tall, 2px line border, emoji 20px + label 700 16px + count 12px at 60%. Hover: border takes the mood colour, lift 2px. Selected (`aria-pressed=true`): filled with mood colour, ink text. |
| **Video card** | 16:9 thumb (radius 18, hqdefault cropped to fill), duration chip bottom-right (black 72%, 12px 700), hover overlay with 60px amber play disc. Meta row: kind tag (outline pill in kind colour, 11px upper) + views. Title 17px 600. |
| **Kind tags** | Official video = amber · Lyric video = sky · Live = ember · Acoustic = fern · Cover = paper · Behind the song = dusk · Guitar lesson = fern |
| **Short card** | 9:16, radius 28, dark placeholder, bottom gradient to 80% black, caption in Caveat 24px cream, 38px cream play disc top-right, warm shadow. |
| **Rail** | Horizontal grid, card width `clamp(200px, 22vw, 260px)`, 18px gap, scroll-snap to start, padding and scroll-padding aligned to the page margin, hidden scrollbar, ← → icon buttons. |
| **Tabs** | Track pill paper-2 with 5px padding. Tabs 40px tall, 14px 700. Selected = ink fill, paper text. |
| **Release tile** | Cover tile + Display title + meta row ("Single · 2026" left, "♪ Listen" Apple link right). Albums/EP span 2 columns × 2 rows with a 34px title and an amber tag ("New album", "Debut album"). Grid packs densely. |
| **Platform row** | 52px row: 40px colour tile with icon, name 600, "Play →" 13px muted (amber on hover), hover surface forest-3. |
| **Profile row** | Bordered card, radius 18, 44px tile, name 700 + handle 14px muted, external-link icon. Hover: amber border, nudges right 4px. |
| **Goal bar** | Card: forest, line border, radius 28. Heading "Road to **50K** on YouTube" with "37.2K as of Dec 2026" on the right. 14px track (forest-3) with an amber → ember gradient fill that animates from 0 to 74.4% over 1.4s when scrolled into view. |
| **Way card** | Forest, line border, radius 28, 30×26 padding. Big amber number (Display 64), H3, muted text, button. The Subscribe card gets an ember-tinted gradient and ember border. |
| **Instagram card** | `#FFF8EC`, radius 28, 18px padding, big soft shadow. Header: 56px round avatar with ember ring, handle + "Melbourne · singer-songwriter", small Follow button. 3×2 photo grid (4px gaps, radius 12). Note with link below. |
| **Mobile dock** | Fixed, 12px from the bottom and sides, pill, forest at 90% with blur, two equal buttons (Subscribe, Follow). Hidden until the visitor scrolls past 70% of the hero, then slides up. Only at ≤820px. |
| **Player** | Native `<dialog>`, width `min(1100px, 100vw − 32px)`, forest-2, radius 28. Backdrop 86% black with 6px blur. Top bar: title (ellipsis) + prev / next / close. 16:9 frame (Shorts: 9:16, max 420px wide, max 72vh tall). Footer: small Subscribe + "Open on YouTube ↗". |
| **Focus ring** | 3px amber outline, 3px offset (ember on paper tiles, ink on amber). |

### 4.5 Iconography
A single inline SVG sprite in `index.html`, 24×24 grid, filled glyphs, used via `<use href="#i-name">`:
`play, youtube, instagram, spotify, apple, ytmusic, amazon, deezer, tidal, tiktok, discord, mail, link, arrow, out, close, share, chev-l, chev-r`. Size 1em by default, 20px in buttons, 22px in platform tiles. Brand glyphs are simplified.

---

## 5. Page specification

```
┌ NAV (fixed) ─ ISHAN● · New Moods Street Music Listen Support · [IG] [▶ Subscribe] ┐
│ HERO            [● New album Am I Alive? out now]          ╭──── sun ────╮       │
│                 ISHAN                                      │  arch photo │       │
│                 always in caps ↙                           │ speakers up↗│       │
│                 lead line                                  ╰─────────────╯       │
│                 [▶ Play the new video] [▶ Subscribe on YouTube]                 │
│                 37.2K subs · 6.4M views · 2 albums                               │
├ MARQUEE (amber tape) ───────────────────────────────────────────────────────────┤
│ 01 NEWLY RELEASED (paper)  [ big video: Take You With Me ] [ album card ]        │
│                            Latest drops: 6 covers                                │
│ 02 HOW ARE YOU FEELING? (forest)  9 mood chips → grid of videos (12 + more)      │
│ 03 STREET SESSIONS (amber)  ← → rail of 20 vertical Shorts · subscribe nudge     │
│ 04 DISCOGRAPHY (paper)  [All|Albums & EPs|Singles]  17 tiles                     │
│ 05 LISTEN EVERYWHERE (forest)  Crazy Happy card + 7 apps │ Follow everywhere ×8  │
│ 06 SUPPORT (forest raised, banner fade)  Road to 50K bar · 3 numbered ways       │
│ 07 ABOUT (paper)  bio + signature │ Instagram card + 6-photo grid + DM note      │
│ FOOTER  outline ISHAN · © · social icons                                         │
└ mobile: Subscribe | Follow dock ─────────────────────── player <dialog> overlay ─┘
```

### Hero (`#top`)
- Full viewport height (`100svh`). Padding 120px top, 72px bottom. 2-column grid 1.15fr / 0.85fr with a `clamp(24px, 5vw, 72px)` gap.
- **Left:** kicker → H1 "ISHAN" (screen readers hear "ISHAN, singer-songwriter from Melbourne") → Caveat aside (30px amber, −4°) → lead (30ch max) → CTAs ("Play the new video" plays *Take You With Me*, `NYkVUg5N4VI`; then Subscribe) → stats.
- **Right:** arched portrait (`assets/img/artist.jpg`, max 480px wide, right-aligned) with the sun behind and the sticker overlapping bottom-left.
- The portrait loads with `fetchpriority="high"`.

### Marquee
Decorative (`aria-hidden`). Content repeated twice so the loop is seamless (translateX −50%).

### 01 Newly released (`#new`, paper)
- Head: label + H2.
- Feature grid 1.45fr / 1fr, 24px gap:
  - Video tile: *Take You With Me (Official Video)*, maxres thumbnail, tag "Official video", meta "From the new album · 3:06".
  - Album card: *Am I Alive?* cover, "Album two · 2026", copy, buttons **Apple Music** (album link), **Spotify** (artist link), **Producer interview** (plays `kGeMSJe0d6s`).
- "Latest drops": 6-column grid of `RELEASES[1..6]` (Something I'll Outgrow, You and I, Friendly, Driving Home, Crazy Happy, Stay Awake With Me). Each plays its lead video and queues all releases.

### 02 How are you feeling? (`#moods`, forest)
- 9 chips (counts generated from data). Below them: the mood's line in Caveat amber on the left, "N videos" on the right (announced to screen readers).
- Grid `auto-fill, minmax(270px, 1fr)`, 28/22px gaps. Shows 12, "Show more videos" adds 12 (focus moves to the first new card). "All videos on YouTube ↗" next to it.
- Clicking a card plays it and queues the rest of the current filtered list.

| Chip | Colour | Count | Rule | Line |
|---|---|---|---|---|
| 🎧 Everything | paper | 68 | All except making-ofs and lessons | All the music, newest first. |
| ☀️ Crazy happy | amber | 25 | mood `happy` | Sunny-day songs for tram windows and good weather. |
| 💙 In my feelings | sky | 29 | mood `feels` | For when you need a song to sit with you. |
| 🌙 Late-night drive | dusk | 13 | mood `night` | Headphones on, streetlights passing. |
| 🎸 Live & looped | ember | 20 | kind `live` | Street corners, loop pedals and real rooms. |
| 🍃 Unplugged | fern | 9 | kind `acoustic` | Stripped back. Just a guitar and the song. |
| 🎙️ Covers | paper | 5 | kind `cover` | Songs I love, done my way. |
| 🎬 Behind the song | dusk | 21 | kind `bts` | Making-of films and long chats about where the songs come from. |
| 🎓 Learn it on guitar | fern | 2 | kind `lesson` | Grab a guitar. Here's how to play them. |

**Song → mood mapping (first pass from titles, needs artist review):**
- **happy:** Crazy Happy, My Mouth (la la la), Friendly, Hello, Adventure, Make Up Moves, Take You With Me, Bizarre Love Triangle, Shape of You, Go, Universe Needs
- **feels:** The Blue, Hearing You, Someone Like Me, Something I'll Outgrow, Numbers, Klara, Her Boyfriend's House, Olivia Rodrigo, Cardboard Box Apartment, A Song For My Brother, Supposed To Be, Characters I Drew, Am I Alive ("soft, honest, and a little heartbreaking"), Ceilings, Stick Season, Chasing Cars
- **night:** Driving Home, Stay Awake With Me, You and I, Counting Clouds, Supernova, An Impromptu Hug, Orange Sky, How You Remind Me

Making-ofs and lessons never get a mood.

### 03 Street sessions (`#street`, amber)
- Head split: label + H2 on the left, ← → buttons on the right (scroll 80% of the rail width).
- Rail of 20 Shorts (thumbnail `https://i.ytimg.com/vi/{id}/oar2.jpg`, a vertical frame), caption = the Short's title without hashtags.
- Click opens the vertical player and queues all Shorts.
- Below: "New short almost every day. **Subscribe so you catch the next one →**"

### 04 Discography (`#music`, paper)
- Head split with tabs (All / Albums & EPs / Singles; `aria-pressed`).
- Grid `auto-fill, minmax(200px, 1fr)`, dense packing, 32/22px gaps. Albums and the EP are 2×2 with a tag.
- Each tile plays its lead video. "♪ Listen" opens Apple Music.

### 05 Listen everywhere (`#listen`, forest)
- 2 columns, 1.3fr / 1fr.
- Left: H2 + card (Crazy Happy cover + 7 platform rows from the smart link).
- Right: "Follow everywhere" + 8 profile rows.

### 06 Support the music (`#support`, forest raised)
- Top: YouTube banner photo (`banner.jpg`) at 35% opacity fading to transparent over 260px.
- Head, goal bar, then 3 way cards in a row (stacked on mobile).
- Share uses `navigator.share`. If unavailable, it copies the link to the clipboard. The result is shown in a live status line (fern).

### 07 About (`#about`, paper)
- 2 columns. Left: label, "Hi, I'm ISHAN.", two 19px paragraphs (46ch max), Caveat signature 40px.
- Right: Instagram card. Photos: crazy-happy, cycle-of-codependence, my-mouth, friendly, driving-home, numbers. Every photo links to Instagram.

### Footer
Outline wordmark centred, then a row: "© {current year} ISHAN. Made in Melbourne." + 8 social icon buttons. 120px bottom padding so the mobile dock never covers it.

---

## 6. Responsive behaviour

| Breakpoint | Changes |
|---|---|
| **> 1080px** | Full layout as specified |
| **≤ 1080px** | Nav links hidden (wordmark, IG and Subscribe stay). Feature stacks (album card turns horizontal, cover at 40%). Drops 3-up. Listen section stacks. |
| **≤ 820px** | Body 16px. Hero stacks with the portrait first (78% width, max 380px, centred). Way cards stack. About stacks. **Mobile dock on.** Nav Subscribe pill hidden (the dock replaces it). |
| **≤ 560px** | Drops 2-up. Album card fully stacked. Feature caption insets 18px, play badge 64px. Listen card stacks (cover max 220px). Discography 2-up (albums span both). Video grid 1-up. Chips 46px. Stats 32px. Marquee 22px. Tabs full width. |

Tested at 1440×900 and 390×844: no horizontal page scroll, no console errors.
Minimum touch target 44px. Uses `100svh` so mobile browser bars don't jump the layout.

---

## 7. Interaction & motion

| Interaction | Behaviour |
|---|---|
| Button hover | Lift 2px, 0.2s |
| Image hover | Scale 1.04–1.06, 0.5–0.6s |
| Section reveal | Fade + rise 24px, 0.8s, triggered once at 8% into view (heads, feature, drops, goal, ways, listen card, IG card) |
| Nav | Turns solid after 40px of scroll. Current section highlighted using the middle band of the viewport. |
| Marquee | 32s linear infinite |
| Kicker dot | 2s pulse ring |
| Goal bar | Fills over 1.4s when 40% visible |
| Mobile dock | Slides up 0.35s after 70% of the hero |
| Player | Opens as a modal. Esc, the close button or a backdrop click closes it, and the video is removed so it stops playing. Prev/next are disabled at the ends of the list. |
| Rail arrows | Smooth scroll (instant under reduced motion) |
| Show more | Adds 12, moves focus to the first new card |
| **Reduced motion** | All animation and transitions off, reveals shown immediately, smooth scrolling off |

**Autoplay:** off (`CONFIG.autoplay = false`). From the build environment, ISHAN's videos showed "Video unavailable" when autoplay was on and loaded fine without it. Test on the real domain before switching it on.

---

## 8. Accessibility (WCAG 2.1 AA target)
- Skip link to `#main`. Landmarks: header, nav ("Sections"), main, footer.
- Exactly one H1 (visually "ISHAN", announced as "ISHAN, singer-songwriter from Melbourne"). H2 per section, H3 for cards.
- Toggle groups (mood chips, tabs) use `role="group"` + `aria-pressed`.
- Video count and mood line update in an `aria-live="polite"` region.
- Goal bar: `role="progressbar"` with min/max/now values.
- Player: native `<dialog>` with `showModal()` (focus is trapped, Esc closes), labelled by its title. The iframe has a `title`.
- Every play button has an `aria-label` ("Play {title}"). Decorative images use `alt=""`. Content images are described.
- The marquee, hero aside and footer wordmark are `aria-hidden`.
- Focus ring is always visible (3px). All interactive elements are reachable by keyboard.
- Contrast: body text on dark about 13:1; muted about 7:1; ink on amber/ember 6:1 or better.

---

## 9. Content inventory

### 9.1 Links
| Purpose | URL |
|---|---|
| Subscribe (opens YouTube's subscribe prompt) | https://www.youtube.com/channel/UCRriWpKuyxBi3mMoeiD5kqw?sub_confirmation=1 |
| Channel videos | https://www.youtube.com/channel/UCRriWpKuyxBi3mMoeiD5kqw/videos |
| Instagram | https://www.instagram.com/ishanincaps/ |
| Smart link | https://ishan.lnk.to/CrazyHappy |

**Crazy Happy on every app** (tracking/affiliate parameters removed)
| App | URL |
|---|---|
| Spotify | https://open.spotify.com/track/39mQgueQdnuWRgQUNfVfj8 |
| Apple Music | https://music.apple.com/au/album/crazy-happy/1893043887?i=1893043888 |
| YouTube | https://www.youtube.com/watch?v=5bAh8lwwXXs |
| YouTube Music | https://music.youtube.com/watch?v=OCIhIyYuWTw |
| Amazon Music | https://music.amazon.com/tracks/B0GWXHTH5V |
| Deezer | https://www.deezer.com/track/3955766791 |
| TIDAL | https://tidal.com/track/519171619 |

**Profiles**
| Platform | Label | URL |
|---|---|---|
| YouTube | ISHAN | https://www.youtube.com/channel/UCRriWpKuyxBi3mMoeiD5kqw |
| Instagram | @ishanincaps | https://www.instagram.com/ishanincaps/ |
| Spotify | Artist profile | https://open.spotify.com/artist/4bOSK7fslWnqp8M4YQRBzm |
| Apple Music | Artist profile | https://music.apple.com/au/artist/ishan/1631726632 |
| TikTok | @ishanincaps | https://www.tiktok.com/@ishanincaps |
| Discord | Join the community | https://discord.gg/KfshXVqDNr |
| Newsletter | Letters from Melbourne | https://mailchi.mp/71ed634f38b8/ishanincaps-newsletter-signup |
| Linktree | Everything else | https://linktr.ee/ishanincaps |

### 9.2 Releases (17)
| Type | Year | Title | Lead video | Apple Music |
|---|---|---|---|---|
| Album | 2026 | **Am I Alive?** | NYkVUg5N4VI | /album/am-i-alive/6809550845 |
| Single | 2026 | Something I'll Outgrow | UER2QIPd3Oc | /album/something-ill-outgrow-single/6809549651 |
| Single | 2026 | You and I | TW-gNEF5gVE | /album/you-and-i-single/6786778728 |
| Single | 2026 | Friendly | tEHxhjbtzi0 | /album/friendly-single/6778066239 |
| Single | 2026 | Driving Home | ByRkc1dIQCA | /album/driving-home-single/6769091942 |
| Single | 2026 | Crazy Happy | 5bAh8lwwXXs | /album/crazy-happy-single/1893043887 |
| Single | 2026 | Stay Awake With Me | chbeYkvHgoU | /album/stay-awake-with-me-single/1885842743 |
| Single | 2026 | Numbers | sF6RUfQgBG4 | /album/numbers-single/1877679825 |
| Single | 2026 | Hearing You | biCIyqnQxUA | /album/hearing-you-single/1871278986 |
| Single | 2025 | Chasing Cars | YmprDbwnAiU | /album/chasing-cars-single/1854872998 |
| Single | 2025 | The Blue (Acoustic) | DVZnFX_1sYE | /album/the-blue-acoustic-single/1834142079 |
| Album | 2024 | **Who the hell is Klara?** | gg_sFE9Vvxo | /album/who-the-hell-is-klara/1768076617 |
| Single | 2024 | Supposed To Be | ansLZPmFDYI | /album/supposed-to-be/1782234223 |
| Single | 2024 | Supernova | Ru4JUd22KMI | /album/supernova/1759992750 |
| Single | 2024 | My Mouth (la la la) | sW465HDdvRo | /album/my-mouth-la-la-la/1759990414 |
| EP | 2023 | **The Cycle of Codependence** | diwlGf1-O-Y | /album/someone-like-me/1695080662 |
| Single | 2023 | Hello | huH6_DmpLXg | /album/hello/1681724460 |

(Apple paths are under `https://music.apple.com/au`.)

### 9.3 Videos
- **91 music videos** taken from the newest 100 of the channel's 128 long-form uploads. Excluded as non-music: vlogs, tour clips, announcements, the launch-day video, the SYN TV interview. The 28 oldest uploads weren't on the public page, so "All videos on YouTube" covers them.
- By kind: official video 20 · live 20 · behind the song 21 · lyric 14 · acoustic 9 · cover 5 · lesson 2.
- Most viewed: *My Mouth (la la la)* Official Lyric Video 6.4M · Official Music Video 616K · Acoustic 320K · Someone Like Me 163K · Hello 136K.
- **20 Shorts** (busking/acoustic, late Nov – early Dec 2026).
- Thumbnails come straight from `i.ytimg.com`: `hqdefault` for cards, `maxresdefault` for the feature, `oar2` for Shorts.

### 9.4 Image assets (`assets/img/`)
| File | Size | Source | Use |
|---|---|---|---|
| `artist.jpg` | 1000² | Apple Music artist photo (forest, black hoodie) | Hero portrait |
| `banner.jpg` | 2120×351 | YouTube channel banner | Support section band |
| `avatar.jpg` | 240² | YouTube avatar | Instagram card |
| `og.jpg` | 1200×630 | Crop of the artist photo | Social share image |
| `art/*.jpg` (17) | 700² | Apple Music cover art | Drops, discography, listen card, IG mosaic |

Cover files: am-i-alive, who-the-hell-is-klara, cycle-of-codependence, something-ill-outgrow, you-and-i, friendly, driving-home, crazy-happy, stay-awake-with-me, numbers, hearing-you, chasing-cars, the-blue-acoustic, my-mouth, supernova, supposed-to-be, hello.
All recompressed (JPEG q80, progressive). Total assets about 1.3 MB.

---

## 10. Data model (`js/data.js`)
All content lives in this one file. Everything is frozen (`Object.freeze`).

```js
window.CONFIG = { artist, tagline, youtubeChannel, subscribeUrl, instagram, instagramHandle,
                  subscribers: 37200, subscriberGoal: 50000, statsAsOf: 'Dec 2026',
                  totalVideos: 128, autoplay: false };
window.LISTEN   = { release, art, smartLink, platforms: [{ key, name, url }] };
window.PROFILES = [{ key, name, handle, url }];
window.RELEASES = [{ title, type: 'Album'|'EP'|'Single', year, art, apple, yt, tag? }]; // newest first; [0] = featured album
window.VIDEOS   = [{ id, title, song, kind, moods: ['happy'|'feels'|'night'], dur, views }]; // newest first
window.SHORTS   = [{ id, title }];
```
- `kind`: `video | lyric | live | acoustic | cover | bts | lesson`
- `key` (icons): `spotify | apple | youtube | ytmusic | amazon | deezer | tidal | instagram | tiktok | discord | mail | link`
- Video IDs must match `^[A-Za-z0-9_-]{11}$`, otherwise they're skipped. Links must start with `https://`, otherwise they're shown as plain text.

---

## 11. Technical architecture
```
index.html        markup, CSP, icon sprite, section structure
css/styles.css    tokens (:root), components, sections, breakpoints, reduced motion
js/data.js        content (loaded first, deferred)
js/app.js         one script that renders everything from data
assets/           images, favicon
_headers          HTTP security headers
SPEC.md           this document
README.md         quick start
```
- **No build step, no framework, no third-party JS.** It runs from any static host.
- All dynamic DOM is built with `createElement` + `textContent`. **No `innerHTML`.**
- Video playback uses a YouTube iframe on `youtube-nocookie.com` (privacy-enhanced mode), with `referrerpolicy="strict-origin-when-cross-origin"` (YouTube needs a referrer).
- Browser features used: `<dialog>`, IntersectionObserver, CSS `aspect-ratio`, `100svh`, `backdrop-filter`, Web Share API (with clipboard fallback). Works in all current evergreen browsers.

---

## 12. Security standard
Apply and report on this checklist after every change (passed / failed / fixed).

| # | Check | Status |
|---|---|---|
| 1 | No secrets, keys or tokens in the code | ✅ Pass |
| 2 | No third-party JavaScript | ✅ Pass |
| 3 | Content-Security-Policy (meta + header): `default-src 'self'; script-src 'self'; style-src 'self' fonts.googleapis.com; font-src fonts.gstatic.com; img-src 'self' i.ytimg.com data:; frame-src www.youtube-nocookie.com; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'` (header only); `upgrade-insecure-requests` | ✅ Pass |
| 4 | No inline scripts or inline event handlers (so the CSP stays strict) | ✅ Pass |
| 5 | No `innerHTML` / `eval` / `document.write` | ✅ Pass |
| 6 | Video IDs validated before going into any URL; only https links rendered | ✅ Pass |
| 7 | Every `target="_blank"` link has `rel="noopener noreferrer"` | ✅ Pass |
| 8 | HTTPS only, no mixed content | ✅ Pass |
| 9 | Tracking/affiliate parameters stripped from outbound links | ✅ Pass |
| 10 | Privacy-enhanced YouTube embeds | ✅ Pass |
| 11 | HTTP headers in `_headers`: HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` (camera/mic/geo/payment/usb off), `Cross-Origin-Opener-Policy` | ⚠️ Set at deploy (automatic on Netlify / Cloudflare Pages) |
| 12 | No forms or user data collected (newsletter is an external Mailchimp link) | ✅ Pass |

---

## 13. Performance & SEO
- Fonts: preconnect + `display=swap`. Hero portrait loads at high priority. Every other image lazy-loads with `decoding="async"` and fixed width/height (no layout shift).
- Preconnect to `i.ytimg.com`. The YouTube player only loads when a visitor presses play, so no iframe slows the page load.
- Total local assets about 1.3 MB. CSS about 25 KB, JS about 35 KB, unminified.
- Meta: title "ISHAN — Singer-songwriter from Melbourne", description, theme-color `#0D1310`, Open Graph + Twitter card, favicon.
- **To do at launch:** absolute `og:image` URL, `<link rel="canonical">`, MusicGroup JSON-LD (needs a CSP hash or an external file), `sitemap.xml`, `robots.txt`.

---

## 14. Deployment
1. Choose a host: **Netlify** or **Cloudflare Pages** recommended (they apply `_headers` automatically). Vercel or GitHub Pages work too, with headers set in their own config.
2. Point it at `exceptionalappstudios-ship-it/ishan_demo`, branch `main`, publish directory `/`, no build command.
3. Connect a domain and enforce HTTPS.
4. Update `og:image` to an absolute URL and add a canonical link.
5. Test the player on the live domain, then decide on `CONFIG.autoplay`.
6. Run the QA checklist (section 17).

Local preview: `python3 -m http.server 8000` in the repo, then open http://localhost:8000.

---

## 15. Maintenance
| Task | How | How often |
|---|---|---|
| New music video | Add `{ id, title, song, kind, moods, dur, views }` to the **top** of `VIDEOS` | Per release |
| New Short | Add `{ id, title }` to the top of `SHORTS` (keep about 20) | Weekly |
| New release | Add to the top of `RELEASES`, add cover to `assets/img/art/{slug}.jpg` (700×700), update the hero/feature video IDs in `index.html` | Per release |
| New single in "Listen everywhere" | Update `LISTEN` with the new smart-link platform URLs | Per release |
| Stats | Update `subscribers` and `statsAsOf` in `CONFIG`, and the hero numbers in `index.html` | Monthly |
| Moods | Edit `moods` arrays | As the artist wants |

**Recommended upgrade:** a scheduled script (e.g. a GitHub Action) that reads the channel's RSS feed and adds new uploads to `data.js`, so the site stays current automatically.

---

## 16. Open items & decisions
| # | Item | Decision needed from |
|---|---|---|
| 1 | **Name spelling.** All platforms say **ISHAN**; the brief said "ISHAAN". The site uses ISHAN for search consistency. | Artist / client |
| 2 | Approve the About bio | Artist |
| 3 | Review the mood tags | Artist |
| 4 | Instagram has no live feed (Instagram requires login). The mosaic uses release photos and links out. Option: an official embed or a token-based Instagram API integration. | Client |
| 5 | Autoplay (see section 7) | Test on the live domain |
| 6 | Domain, hosting, absolute og:image | Client |
| 7 | Possible additions: tour/gig dates, merch ("Speakers Up" tee), newsletter signup inline, press section | Client |

---

## 17. QA checklist
- [ ] No console errors (desktop + mobile)
- [ ] No horizontal scroll at 390px
- [ ] Every Subscribe button opens YouTube's subscribe prompt
- [ ] Every Instagram button opens @ishanincaps
- [ ] All 7 platform links and 8 profile links open the right page
- [ ] Each mood chip filters correctly, counts match, "Show more" works
- [ ] The player opens, plays, prev/next work, Esc/backdrop/close stop playback
- [ ] Shorts open in the vertical player
- [ ] Discography tabs filter. Albums show as 2×2 with no gaps.
- [ ] Share works (native sheet on mobile, copy on desktop)
- [ ] Mobile dock hidden over the hero, shown after it, never covers the footer
- [ ] Keyboard only: every control reachable, focus visible, dialog traps focus
- [ ] Reduced motion: no animation
- [ ] Security checklist (section 12) all pass
