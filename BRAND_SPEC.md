# ISHAN: Brand Identity & Single-Page Design Specification

> Singer-songwriter from Melbourne. Busker. Two albums deep.
> Site goal: **turn a listener into a subscriber**, then into a follower, then into someone who shares a song.

---

## 1. Brand strategy

### Positioning
ISHAN writes honest, sunlit indie-pop and plays it to strangers on Melbourne street corners. Nothing about the brand should feel label-made. It should feel like the artist's own camera roll, curated with care.

| | |
|---|---|
| **Audience** | 16–34 listeners who find music through Shorts/Reels, then go deep on one artist. Melbourne locals who've walked past a busking set. |
| **The one job** | Subscribe on YouTube. Every section ends in, or sits next to, a subscribe action. |
| **Secondary jobs** | Follow/DM on Instagram · stream on the listener's app · share a song. |
| **Proof points** | 37.2K subscribers · 6.4M views on *My Mouth (la la la)* · 2 albums · ~130 videos (as of Dec 2026). |

### Brand idea: "Always in caps"
The handle is literally `@ishanincaps`. Every platform writes the name **ISHAN**, all caps. We turn that quirk into the identity: a heavy, condensed, all-caps wordmark that's loud like a gig poster, paired with a scrawled handwritten aside that's quiet like a note on a setlist. **Loud name, soft voice.**

### Pillars
1. **Honest:** first person, plain words, no hype. The artist's own captions are the tone reference.
2. **Sunlit:** golden hour, good weather, lamp light. Warmth over gloss.
3. **Street-level:** trams, corners, loop pedals. Real places, real crowds.
4. **Hand-made:** handwriting, grain, imperfect stickers. Never corporate.

### Voice
- Write as ISHAN, in first person ("I'm a singer-songwriter from Melbourne…"). Never "the artist".
- Short sentences. Lowercase warmth in asides (*speakers up ↗*, *always in caps ↙*).
- Signature phrase: **"Speakers up."** It's already a recurring caption and a T-shirt.
- Don't: superlatives ("the best new artist"), invented press quotes, or fake urgency.

---

## 2. Visual identity

### Logo / wordmark
- **ISHAN** in Big Shoulders Display 900, tracking +0.02em, followed by an amber **sun dot** (8px circle, top-aligned).
- The sun dot is the brand's smallest unit. It's usable alone as an avatar/favicon accent.
- Favicon: forest square, cream "I" bar, amber sun (see `assets/favicon.svg`).
- Clear space = height of the "I". Minimum size 20px tall.
- Never set the name in lowercase or title case.

### Colour, pulled from his own photography
| Token | Hex | Source in photos | Use |
|---|---|---|---|
| `--forest` | `#0D1310` | Fern forest at dusk (*Am I Alive?*) | Primary background |
| `--forest-2/3` | `#141C17` / `#1E2A22` | | Raised surfaces, cards |
| `--paper` | `#F3EBDD` | Cream tee, overexposed sky | Light sections, text on dark |
| `--amber` | `#FFB23F` | Lamp glow (*Who the hell is Klara?*) | Sun motif, primary accent, play buttons |
| `--ember` | `#FF5532` | Red jacket (*You and I*), trams | **Subscribe only**, plus live badges |
| `--sky` | `#8DB8FF` | Blue sky (*Chasing Cars*, *My Mouth*) | "In my feelings" mood, lyric tags |
| `--fern` | `#A8D5A2` | Forest ferns | "Unplugged" mood, success states |
| `--dusk` | `#B9A2FF` | Purple room (*Supernova*) | "Late-night drive" mood, behind-the-song |

**Rules:** Ember is reserved for the subscribe action so it always reads as *the* button. Text on amber/ember is always dark ink (`#141611` / `#180804`), never white (contrast ≥ 6:1). Ratio target per screen is roughly 70% forest or paper, 20% photography, 10% accent.

### Typography
| Role | Face | Spec |
|---|---|---|
| Display / wordmark | **Big Shoulders Display** 800–900 | Uppercase always. H1 120–300px, H2 44–96px, line-height 0.8–0.9 |
| Body / UI | **Instrument Sans** 400–700 | 16–17px body, 1.6 line-height; labels 13px, +0.14em tracking, uppercase |
| Handwritten aside | **Caveat** 700 | Max one per section. Short (≤ 8 words). Amber on dark, ink on paper |

### Graphic devices
- **The sun:** amber circle behind the hero portrait (golden-hour reference).
- **The arch:** portrait cropped into a rounded-top window (240px top radius).
- **Stickers:** rotated pill labels (−4° to −7°) in Caveat, e.g. *speakers up ↗*.
- **Marquee tape:** amber band with ink borders, all-caps message loop.
- **Film grain:** 7% noise overlay on the hero only.
- **Outline wordmark:** giant stroked ISHAN in the footer as a sign-off.

### Photography
Use only the artist's own photos and video frames (release art, YouTube thumbnails, Shorts). Keep the natural, warm grade. No duotones or heavy filters. Faces stay uncropped at the eyes. Busking shots go in Street Sessions, portraits go in hero/about.

### Motion
Ease `cubic-bezier(.2,.7,.2,1)`. Reveal: 24px rise + fade, 0.8s. Hover: 2px lift on buttons, 1.05 scale on imagery. Marquee: 32s linear loop. Everything is disabled under `prefers-reduced-motion`.

---

## 3. Page architecture (single page)

| # | Section | Purpose | Key components |
|---|---|---|---|
| — | **Nav** (sticky, blurs on scroll) | Orientation + always-visible subscribe | Wordmark, 6 anchors, Instagram icon, ember Subscribe pill |
| 0 | **Hero** | Who + what's new + subscribe | Kicker "New album *Am I Alive?* out now", giant ISHAN, aside, one-line pitch, **Play the new video** + **Subscribe on YouTube**, proof stats, arched portrait with sun |
| — | **Marquee** | Energy + repetition of the ask | "Speakers up ✺ New album ✺ Subscribe ✺ Busking Melbourne" |
| 01 | **Newly released** (paper) | Push the newest work | 16:10 featured video (*Take You With Me*), album card (*Am I Alive?*: Apple, Spotify, producer interview), 6 "Latest drops" covers that play their video |
| 02 | **How are you feeling?** (forest) | *All the music* in one place, browsable by emotion | 9 mood chips with counts → filtered grid, 12 per page + "Show more", "All videos on YouTube" |
| 03 | **Street sessions** (amber) | Daily Shorts = the busking story | Horizontal snap rail of 9:16 cards with handwritten captions, arrow controls, subscribe nudge |
| 04 | **Discography** (paper) | Every release | Tabs (All / Albums & EPs / Singles), albums as 2×2 tiles, play video + Apple Music link |
| 05 | **Listen everywhere** (forest) | Every platform from `ishan.lnk.to/CrazyHappy` + all profiles | Crazy Happy card with Spotify, Apple Music, YouTube, YouTube Music, Amazon, Deezer, TIDAL. "Follow everywhere" list: YouTube, Instagram, Spotify, Apple Music, TikTok, Discord, Newsletter, Linktree |
| 06 | **Support the music** | The ask, made explicit and human | **Road to 50K** progress bar, 3 numbered ways: Subscribe · Follow & DM on Instagram · Share (Web Share API or copy-link) |
| 07 | **About + Instagram** (paper) | Human connection + reach-out | First-person bio, signed "— ISHAN". Instagram card with avatar, Follow, 6-photo mosaic, "Send a message on Instagram →" |
| — | **Footer** | Sign-off | Outline wordmark, socials |
| — | **Mobile dock** | Conversion on small screens | Fixed Subscribe + Follow pill bar, appears after the hero |
| — | **Player** (modal `<dialog>`) | Watch without leaving | Privacy-enhanced YouTube embed, prev/next through the current list, "Enjoying it? Subscribe", "Open on YouTube". Shorts open in a 9:16 variant |

### Mood system (02)
| Chip | Colour | Rule |
|---|---|---|
| 🎧 Everything | paper | All music (excludes making-ofs and lessons) |
| ☀️ Crazy happy | amber | Songs tagged `happy`: Crazy Happy, My Mouth (la la la), Friendly, Hello, Adventure… |
| 💙 In my feelings | sky | `feels`: The Blue, Hearing You, Numbers, Klara… |
| 🌙 Late-night drive | dusk | `night`: Driving Home, Stay Awake With Me, You and I, Supernova… |
| 🎸 Live & looped | ember | kind = live (live, looping, busking) |
| 🍃 Unplugged | fern | kind = acoustic / home / alt |
| 🎙️ Covers | paper | kind = cover |
| 🎬 Behind the song | dusk | Making-ofs, *The ISHAN Cast*, producer interview |
| 🎓 Learn it on guitar | fern | Tutorials |

> **Mood tags are a first pass inferred from song titles.** ISHAN should review them; they're plain arrays in `js/data.js` (`MOOD` per video).

### Responsive
- ≥1081px: full nav, 2-column hero, 6-up drops.
- ≤1080px: nav links collapse (wordmark + IG + Subscribe remain), feature stacks.
- ≤820px: hero portrait moves above the name, support cards stack, **mobile dock** turns on.
- ≤560px: 1-column video grid, 2-column drops and discography.
- Minimum touch target 44px. No horizontal page scroll at 390px (verified).

### Accessibility
Skip link · semantic landmarks · all chips/tabs use `aria-pressed` · progress bar has ARIA values · native `<dialog>` with focus trap and Esc · every image has alt text or is marked decorative · amber focus ring · reduced-motion support · colour contrast ≥ 4.5:1 for text.

---

## 4. Content & data
All content lives in **`js/data.js`**. No build step.
- `CONFIG`: name, YouTube/IG URLs, subscriber count and goal (`statsAsOf`), `autoplay`.
- `RELEASES`: 17 releases with cover art (`assets/img/art/`), Apple Music link, lead video.
- `VIDEOS`: 91 music videos from the channel's long-form uploads (vlogs and announcements excluded), each with `kind`, `song`, `moods`, duration, views snapshot.
- `SHORTS`: latest 20 busking Shorts.
- `LISTEN` / `PROFILES`: every streaming and social link.

**Keeping it fresh:** add new uploads to the top of `VIDEOS`/`SHORTS` and update `subscribers`. Next step: a small scheduled script that rebuilds `data.js` from the channel's public RSS feed.

---

## 5. Open items for the artist
1. **Name spelling:** every platform uses **ISHAN**. The brief said "ISHAAN". The site uses ISHAN to match YouTube/Spotify search. Change `CONFIG.artist` and the wordmark text if you want otherwise.
2. Approve the bio copy (section 07) and mood tags.
3. Instagram photos: Instagram doesn't allow pulling posts without login, so the mosaic uses ISHAN's own release photos and links to the profile. For a live feed, add an official Instagram embed or a token-based Basic Display integration later.
4. Autoplay is off (`CONFIG.autoplay = false`). Turn it on after testing on the live domain.
5. Add an absolute URL to `og:image` once the domain is known.
