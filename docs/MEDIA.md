# Site media

Placement slots use the ids from [bam-site-media-map PR #1](https://github.com/Redbaron13/bam-site-media-map/pull/1). The typed list is `src/content/media-map/catalog.ts`. Do not invent a second set of slot ids.

The homepage hero has two playback entries:

| Id | Role |
| --- | --- |
| `hero.current` | The hero cut shipped with the site. This is the default. |
| `hero.range` | The range-of-work cut, edited separately. |

`HERO_VARIANT` selects one. `current` is the default. If the variant is `range` and those files are not marked ready, or a file fails to load, the page plays `hero.current`. The placement slot `home.hero.1` is the hero position on the homepage. It plays whichever cut is active.

## When a file is served

`MEDIA_SOURCE` defaults to `local`. The site then uses the files already in this repository.

An object is requested from R2 only when all of these are true:

1. `MEDIA_SOURCE=r2`
2. `R2_PUBLIC_BASE` is the public base URL
3. A PPI registry row for that slot has an `r2_key` and `kevin_approved`

Until then the page keeps the current file. Set the variables in the environment before `npm run build` so the browser bundle and the server see the same values. `npm run media:check` reads `R2_PUBLIC_BASE` at runtime. If that variable is unset, the script prints a skip line and exits 0.

## Bucket and upload

The site media bucket is the private R2 bucket `bam-website-media`. Uploads go under a `test/` prefix first. Strip metadata before upload:

- Stills: `exiftool -all=`
- Video: `ffmpeg -map_metadata -1`

Do not upload SRT or LRF sidecars. R2 does not resize. The pipeline generates every rendition before upload.

## Rendition names

Object keys use the slot id and a fixed suffix. Widths for stills are 640, 1280, and 1920. Formats are AVIF, WebP, and JPEG. Video keys are 720p and 1080p MP4, plus a vertical mobile MP4 at those same sizes, plus poster stills.

```text
test/renditions/<slot-id>/image-w640.avif
test/renditions/<slot-id>/image-w640.webp
test/renditions/<slot-id>/image-w640.jpg
test/renditions/<slot-id>/image-w1280.avif
test/renditions/<slot-id>/image-w1280.webp
test/renditions/<slot-id>/image-w1280.jpg
test/renditions/<slot-id>/image-w1920.avif
test/renditions/<slot-id>/image-w1920.webp
test/renditions/<slot-id>/image-w1920.jpg
test/renditions/<slot-id>/720.mp4
test/renditions/<slot-id>/1080.mp4
test/renditions/<slot-id>/mobile-720.mp4
test/renditions/<slot-id>/mobile-1080.mp4
test/renditions/<slot-id>/poster-w640.avif
test/renditions/<slot-id>/poster-w1920.jpg
```

JPEG keys use `.jpg`. The hero cuts use the same pattern with slot ids `hero.current` and `hero.range`. Local pages still use the responsive files already generated for the current assets (WebP at the widths in `src/data/assets.manifest.json`) until an approved R2 object replaces them.

Alt text that is not already the reviewed line is `TODO: alt text pending review` for Bri and Eddy. Do not add marketing claims in the manifest.
