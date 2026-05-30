# 🎬 "Talk to the Guide" — Video Production Guide

The Talk feature plays one short pre-recorded clip per answer. This guide lists **every
clip to record**, the **script** for each, the **keywords** it should match, and the
**recording specs**. The script for each clip is simply the `answer` text already written
in [`src/content/talk/conversation.ts`](../src/content/talk/conversation.ts) — feel free
to say it naturally in your own words.

## How it fits together

- Each question is a **node** with an `id` (e.g. `samarkand`).
- Record one clip and save it as **`public/videos/<id>.mp4`**, plus a poster frame at
  **`public/videos/posters/<id>.jpg`**.
- The site picks them up automatically — no code changes needed. Until a file exists, the
  stage shows an elegant "answer video coming soon" frame, so the site works today.

## Recording specs

| Setting | Recommendation |
|---|---|
| **Orientation** | Landscape **16:9** (the stage is 16:9). 1920×1080 is plenty. |
| **Length** | 10–40 seconds per clip. Keep it warm and conversational. |
| **Framing** | Chest-up, eyes to lens, consistent background across all clips (a tiled wall, the Registan, or a simple studio). Consistency makes the conversation feel seamless. |
| **Audio** | Use a lapel/phone mic if possible. Quiet room. Clear, friendly tone. |
| **Lighting** | Soft, frontal. Avoid strong backlight. |
| **Wardrobe** | Same (or similar) outfit across clips so cuts feel continuous. |
| **Export** | `H.264` MP4, ~8–12 Mbps. Web-optimised ("fast start"/moov atom at front). |
| **Poster** | Export one nice still per clip → `public/videos/posters/<id>.jpg`. |

> **Languages:** Record an **English** set first. For Japanese visitors you can either (a)
> record a **Japanese** set later and we'll serve them by locale, or (b) keep English video
> with Japanese on-screen captions (the transcript is already translated). Tell us which and
> we'll wire it up.

## The shot list (record these clips)

There are **two special clips** plus one per question.

| # | File name | What to say (script) |
|---|---|---|
| 1 | `welcome.mp4` | A warm greeting inviting them to ask anything — see `welcome` node. |
| 2 | `fallback.mp4` | "I haven't recorded an answer to that yet, but I'd love to help…" — see `fallback` node. |

### About you
| File | Question it answers |
|---|---|
| `who-are-you.mp4` | Who are you? |
| `why-you.mp4` | Why travel with you? |
| `languages.mp4` | What languages do you speak? |
| `japanese.mp4` | Can you guide in Japanese? |

### Places
| File | Question it answers |
|---|---|
| `where-can-you-take-me.mp4` | Where can you take me? |
| `samarkand.mp4` | Tell me about Samarkand |
| `bukhara.mp4` | Tell me about Bukhara |
| `khiva.mp4` | Tell me about Khiva |
| `desert.mp4` | Can we visit the desert / yurt? |

### Tours
| File | Question it answers |
|---|---|
| `which-tour.mp4` | Which tour do you recommend? |
| `how-long.mp4` | How many days do I need? |
| `customise.mp4` | Can you customise a tour? |
| `groups.mp4` | Families / solo travellers? |

### Practical
| File | Question it answers |
|---|---|
| `best-time.mp4` | When's the best time to visit? |
| `safety.mp4` | Is Uzbekistan safe? |
| `visa.mp4` | Do I need a visa? |
| `food.mp4` | What's the food like? |
| `money.mp4` | Cash or card? |
| `getting-around.mp4` | How do we travel between cities? |

### Booking
| File | Question it answers |
|---|---|
| `how-book.mp4` | How do I book? |
| `price.mp4` | How much does it cost? |
| `deposit.mp4` | Do I pay a deposit? |
| `contact.mp4` | How can I contact you? |

**Total: 25 clips** (23 questions + welcome + fallback).

## Want to add a new question later?

1. Add a node to `src/content/talk/conversation.ts` (copy an existing one). Give it an
   `id`, a `label`, some `patterns` (keywords people might say/type), the `answer`
   transcript, and `followUps` (which questions to suggest next).
2. Record `public/videos/<id>.mp4` + poster.
3. Reference it from another node's `followUps` so it appears as a suggestion.

> 💡 The **admin inbox** (`/admin`) lists *"Questions without an answer video"* — real
> things visitors asked that didn't match. It's your ready-made to-do list for new clips.
