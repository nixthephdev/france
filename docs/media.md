# Photographs and portrait cutout

The user supplied five downloaded photographs and six Facebook reels for the website. The original photographic pixels are preserved; responsive crops are presentation styles. JPEG comments record each shipping raster's supplied origin. Three captioned professional reels are selected; the other downloads remain untouched.

| File | Dimensions | Placement |
| --- | --- | --- |
| public/images/france-portrait.jpg | 2048 × 2048 | Original supplied photograph; About page portrait on desktop and mobile |
| public/images/france-asean-event.jpg | 1920 × 2048 | Original supplied photograph; Speaking & Mentorship page |
| public/images/france-portrait-cutout.png | 1254 × 1254 | Derived transparent hero portrait; built-in image generation/editing tool, background removal |
| public/images/france-go-negosyo.jpg | 2048 × 2048 | Homepage conversation feature; original downloaded photograph |
| public/images/france-asean-summit.jpg | 1358 × 2048 | About photo album; original downloaded photograph |
| public/images/france-running-track.jpg | 960 × 960 | About photo album; original downloaded photograph |
| public/images/france-tedx-poster.jpg | 720 × 1280 | Exact frame at 9 seconds of the TEDx web reel |
| public/images/france-panel-poster.jpg | 720 × 1280 | Exact frame at 30 seconds of the panel web reel |
| public/images/france-green-earth-poster.jpg | 720 × 1280 | Exact frame at 14 seconds of the Green Earth web reel |
| public/images/france-portrait-studio.jpg | 1948 × 1948 | About portrait. Unedited copy of a Facebook profile picture (193614245_4570851359596275_908097271496434142_n.jpg) |
| public/images/france-portrait-bw.jpg | 1344 × 1344 | About album. Unedited copy of a Facebook profile picture (556801972_25479722728282500_2926478797825055666_n.jpg) |
| public/images/france-outdoors.jpg | 720 × 960 | About album. Unedited copy of a Facebook photo (4867217109959697-65ff929a-f4f7-40dc-ae21-2c550e84c670.jpg) |
| public/images/france-avatar.jpg | 600 × 600 | Contact and closing-invitation avatar. Straight face crop (x 545, y 250, 1000 × 1000, resized) of profile picture 493974547_24177841675137285_6701928548470535478_n.jpg |
| public/images/france-nestle-office.jpg | 960 × 960 | Homepage career journey, Nestlé chapter. Unedited copy of a Facebook photo (5644716112209789-0524c2da-d506-4a40-b231-8c418850748b.jpg). The Nestlé logo on the desk and her Nestlé lanyard place it at Nestlé's office; the caption claims only that |
| public/images/france-stage-tourism.jpg | 1080 × 1920 | Speaking photo. Exact frame at 49 s of the tourism reel source, rendered by Chrome |

Next.js Image generates responsive sources. The hero cutout is preloaded and reserves its display area; supporting photography loads lazily. The original source JPEGs remain unchanged. The PNG is a generated derivative, not a claim of pixel-identical extraction: it removes the interior background for a transparent silhouette while preserving the supplied identity, dress and existing crop. No body extension was requested. Its alpha channel was checked, its embedded prompt retained, and the rendered result inspected on the warm studio canvas.

The event caption describes only what the supplied image establishes. It does not claim France spoke at, represented, or organised the event. Event title, date, photographer credit, and any additional context can be added when supplied.

Project-story evidence remains unsupplied. The Projects page retains a visibly labelled photograph placeholder rather than assigning an unprovided project role or outcome to these event images.

## Facebook media added on 22 November 2026

The user explicitly requested yesterday's downloads, inspected locally from Downloads. The three source photographs are 906653674_30128528790068514_1225478996720513717_n.jpg (Go Negosyo), 907517552_30128515486736511_1408148488176703930_n.jpg (summit), and 473158864_9739556049392421_4378938652245519076_n.jpg (track). They were copied without photographic edits. Embedded JPEG origin comments do not change decoded pixels.

| Website reel | User-supplied source | Length | Placement |
| --- | --- | --- | --- |
| public/videos/france-tedx.mp4 | b0eac301-de66-4303-a86c-01d454b1fbef.mp4 | 1:08 | Home and Speaking |
| public/videos/france-panel.mp4 | f286f154-c9fb-45db-94ac-8f512f042607.mp4 | 0:32 | Home and Speaking |
| public/videos/france-green-earth.mp4 | Facebook.mp4 | 1:01 | Speaking and Projects |
| public/videos/france-tourism.mp4 | 3b715e4b-06f3-400b-81dc-1aacb518aef5.mp4 | 1:21 | Home and Speaking |
| public/videos/france-learn2lead.mp4 | 2f2cdd84-a3ad-4a37-9d12-222a9d88274c.mp4 | 1:20 | Speaking |
| public/videos/france-hero-loop.mp4 | 3b715e4b-06f3-400b-81dc-1aacb518aef5.mp4 | 0:03 | Homepage hero bubble (silent loop) |

**Hero loop (10 December 2026).** The close-up at 17.15–20.05 s of the tourism source (Chrome's timeline) is cropped to the top 1080 × 1040 of the 1080 × 1920 frame, which removes the burned-in captions. It was scaled to 360 × 346 and recorded by Chrome's MediaRecorder as H.264 MP4 (167 KB, no audio). VLC's seeking in the VP9 source was unreliable, landing seconds off. The bubble's poster is the existing france-tourism-poster.jpg. The hero also reuses france-portrait-cutout.png for the pop-out (only the part above the frame shows).

**Added 10 December 2026.** The two sources were 1080 × 1920 VP9 downloads, which Safari and iPhones don't play reliably. Installing FFmpeg was declined, so they were converted with the already-installed VLC: x264 High profile at CRF 26, scaled to 720 × 1280, AAC 128 kbps, with the MP4 fast-start layout checked. Framing and the source's on-screen captions are kept. Posters are exact frames, rendered by Chrome and saved as JPEG: tourism at 17 s, Learn2Lead at 52 s (chosen so the venue's lectern logo is small). **Before launch, listen to both for background music added on Facebook.** A licensed song there doesn't cover use on her website.

FFmpeg creates 720 × 1280 H.264/yuv420p MP4s with AAC audio and fast-start metadata, preserving full framing, audio and the source's on-screen captions. Total selected web-video payload is about 27.2 MiB, fetched only when a visitor chooses playback; the page does not preload MP4 data. Original downloaded files remain unchanged. Exact-frame poster extraction uses FFmpeg, not AI image generation. MP4 comments retain source filenames and transformation context; JPEG poster comments retain source and extraction time.

On-screen captions are part of the supplied clips, not separately switchable text tracks. No complete approved transcript was provided or fabricated. Context descriptions are neutral summaries of visible material. The 72px control rail preserves space below the picture so native playback controls do not hide the source captions. Native controls provide pause, audio, seeking and fullscreen; keyboard activation/focus, one-at-a-time playback, route cleanup, byte ranges and failed-load retry are verified.

The remaining 29-second event montage, 59-second farm/cooking reel and 55-second food-event reel are not shipped. These can be considered when specific project/context copy is supplied.

## AI-made film (homepage scroll section)

The homepage film (`src/components/home/farm-film.tsx`) uses AI-generated scenery only. It shows no people, and France must never be AI-generated: her photos and reels stay real.

- **Generation (11 December 2026):** Higgsfield Seedance 2.5, text-to-video, 16:9, 5 s, 720p, no audio. It was made in a claude.ai chat through the Higgsfield connector, on the user's free trial. The trial's unlimited allowance covers Seedance 2.5 only at 480p and 720p; 1080p would have cost 80 credits. The allowance isn't available through Claude Code's own MCP connection. The source is `Begins-in-near-total-warm-black-darkness.mp4` (1.2 MB, H.264, no audio track), kept in the user's Downloads and not committed.
- **Frames:** `node scripts/extract-film-frames.mjs <clip.mp4>` has headless Chrome decode the clip, seek to 90 evenly spaced times and save three outputs:
  - `public/film/desktop/NNN.webp`: 1280 × 720, 1.5 MB in all.
  - `public/film/phone/NNN.webp`: a 405 × 720 centre crop, 0.7 MB in all.
  - `public/film/still.jpg`: the last frame at 1280 × 720, shown under reduced motion.
  The script and the component share the frame count (FRAMES).
- **Checked:** the clip opens on near-black with a few drifting embers. It pushes through dark, ember-lit foreground shapes and ends on a long wooden table with tomatoes and greens, with golden-hour fields behind. No people, text or logos appear in any frame.

```text
Begins in near-total warm-black darkness with a few glowing embers drifting. Slow, continuous dolly forward through the embers; they part to reveal a sunlit farm-to-table scene at golden hour: a long wooden table with fresh vegetables, green fields behind. Centered composition. One unbroken camera move, no cuts, no people, no text or logos. Warm amber and gold light, shallow depth of field, cinematic.
```

## Cutout provenance

Source: public/images/france-portrait.jpg. Method: built-in image_gen edit with transparent_background true. Final project asset: public/images/france-portrait-cutout.png. The original generated output is retained in Codex's generated-images directory. The exact prompt is also embedded in the PNG metadata and reproduced below.

```text
Edit target: the supplied photograph of Olga France Blas-Obias in a light blue dress. Purpose: a transparent photographic cutout for her personal website hero. Remove ONLY the entire interior background (curtains, shelving, books and objects). Keep the original woman and her actual silhouette: preserve her exact identity, face, expression, gaze, hairstyle and fine hair edges, jewelry, skin texture, clothing colors and existing body crop. Do not retouch, beautify, redraw, change pose, add limbs or extend her body beyond the supplied crop. Preserve the original photograph's subject pixels and natural lighting as faithfully as possible. Output one high-resolution PNG with genuine transparent alpha around the subject, no shadow, no background, no text, no logos. Keep her whole visible hair and shoulders within the square crop.
```
