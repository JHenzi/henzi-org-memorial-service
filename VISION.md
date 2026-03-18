## Proposed Feature List for the Memorial Service

- **Single-Page Submission Form:** A streamlined, "low-friction" interface for grieving parents to enter details and upload a photo in one step.

- **Template Selector:** A set of 3-4 pre-designed CSS "skins" (e.g., Classic, Whimsical, Minimalist) that users can toggle to set the visual tone.

- **Interactive Image Cropper:** A client-side tool (e.g., Cropper.js) that allows users to manually center and frame the child's photo before it is uploaded.

- **Legacy Writing Prompts:** "Prompt chips" or text suggestions within the editor to help users overcome writer's block during a difficult time.

- **Pre-Publish Moderation Dashboard:** A private administrative backend where you can review, approve, or reject submissions before they go live on the site.

- **Spam & Bot Protection:** Integration of invisible CAPTCHA (like Cloudflare Turnstile) and server-side rate limiting to prevent automated abuse.

- **Static Page Generator:** A mechanism that converts approved submissions into lightweight, static HTML files to ensure fast loading and low server costs.

- **Dynamic Open Graph (OG) Tags:** Automated meta-tag generation so that social media shares (Facebook, X, etc.) automatically display the child's name and photo.

- **Native Web Share Integration:** Utilization of the Web Share API to allow users to share memorials via their device's native apps (SMS, WhatsApp, Instagram).

- **QR Code Generator:** Automatic creation of a unique, downloadable QR code for every memorial to be used on physical funeral programs.

- **"Light a Candle" Interaction:** A simple, text-free "tribute" button (e.g., a heart or candle icon) to allow for community support without the risk of unmoderated comments.

- **Automated Image Optimization:** A backend process to resize and compress uploaded photos to save on storage space and bandwidth.

- **Static Memorial Directory & Search:** A pre-rendered `/memorials/index.html` that loads a static `registry.json` and lets visitors search memorials client-side by name and optional location, without depending on a live application server.

## Scope Correction Addendum

The product direction has been tightened since the original feature list was written.

### Static-First Publishing

- The public site should be fundamentally static.
- The database is an authoring, moderation, and publication tool, not the canonical public experience.
- Approved memorials should publish as flat files that can stand on their own outside the application runtime.

### Preservation

- Public memorials should be preserved through:
  - the primary static host
  - a GitHub Pages mirror/backup
  - a Wayback Machine archival workflow
  - family export/download

### Directory and Discovery

- The archive should also have a static "quiet entry" at `/memorials/index.html`.
- That page should:
  - load and render from a static `registry.json`
  - support client-side memorial search without SQL or live API calls
  - continue working even if the primary application server is unavailable
- Directory assets should use relative paths so the index can survive domain changes or mirrored hosting.

### Privacy Option

- Memorials should support a `Mark as private` option.
- Private memorials should still be publishable as static pages, but treated as:
  - `noindex`
  - not intended for broad public discovery
  - shared intentionally by direct link rather than open indexing

### Interaction Scope

- The original `Light a Candle` idea is now considered likely out of scope for launch because it introduces runtime interactivity that conflicts with a stricter static-first preservation model.
- The preferred launch direction is a static memorial experience focused on:
  - viewing
  - sharing
  - QR access
  - export
  - preservation
