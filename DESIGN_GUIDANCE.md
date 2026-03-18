# Design Guidance for Child Memorial Obituary Pages

## Purpose

This document defines the visual and UX direction for the obituary pages on the memorial site. The goal is to create memorial pages for children who have passed away that feel gentle, respectful, and easy for families to use and share.

This guidance is intentionally detailed so it can be used later during product design, frontend implementation, content modeling, and template creation.

## Scope

This document covers:

- The public obituary and memorial page experience
- Visual tone and emotional design rules
- Template directions for obituary page designs
- Content hierarchy and layout guidance
- Typography, color, imagery, spacing, and interaction rules
- Accessibility and mobile requirements
- Print and sharing considerations

This document does not cover:

- The moderation dashboard
- Internal admin workflows
- Analytics or operational tooling
- General brand guidelines outside the memorial pages

## Product Goal

The product should help grieving families create a dignified obituary page for a child with as little friction as possible.

The page should:

- Center the child with warmth and respect
- Feel like a keepsake, not a form letter
- Be emotionally gentle, never cold or institutional
- Be easy to read on mobile, where many families will first open it
- Be easy to print or share digitally with family, schools, churches, and funeral attendees
- Support mobile-friendly sharing from the memorial page itself
- Give families a clear export/download path so the memorial can be saved or hosted elsewhere later

## Emotional Design Principles

Every obituary template should follow these principles.

### 1. Gentle, Not Dramatic

The page should feel calm, soft, and steady. Avoid visual drama, harsh contrast, aggressive decoration, or anything that feels theatrical.

Use:

- Soft light backgrounds
- Spacious layouts
- Quiet color accents
- Rounded or softened framing
- Natural textures and subtle illustration

Avoid:

- Heavy black blocks
- Loud gradients
- Flashy animation
- Sharp visual contrast used for effect
- Busy decorative borders

### 2. Keepsake, Not Newspaper

The page should resemble a printed remembrance card or keepsake page more than a traditional obituary column.

Use:

- Large, meaningful photos
- Thoughtful whitespace
- Clear sections with room to breathe
- Simple, elegant typography

Avoid:

- Dense text walls
- Multi-column newspaper layouts
- Small type packed tightly together
- Generic CMS-looking pages

### 3. Child-Centered, Not Generic Funeral Design

Most standard obituary templates are designed for adults and often feel too severe for child memorials.

Use:

- Softer motifs like sky, stars, meadows, clouds, light florals, or paper textures
- Warmer wording like "Remembering," "In Loving Memory," or "Celebrating the Life of"
- Space for favorite things, nicknames, personality, and joyful details when the family wants them

Avoid:

- Somber gothic styling
- Heavy religious symbolism as a default
- Traditional obituary labels that sound legalistic or cold

### 4. Family Ease Comes First

Families using this site may be exhausted, grieving, and under time pressure. The design should reduce decision fatigue.

That means:

- A small number of template choices
- Clear defaults
- Strong visual previews
- Minimal required styling decisions
- Good results even when only a little content is provided

## Audience and Use Context

The primary audience includes:

- Parents and guardians creating the obituary
- Extended family and close friends viewing and sharing it
- Funeral homes, schools, churches, and community members accessing it from a link or QR code

Common contexts of use:

- On a phone during an emotionally difficult day
- Shared in text threads or social media
- Printed from a browser
- Displayed at a service or gathering
- Downloaded by a family member for safekeeping or alternate hosting

The design must work well in all of these settings.

## Core Page Anatomy

Every obituary page should follow the same overall content structure, even if templates vary visually.

### Required Structural Order

1. Child's name
2. Dates or lifespan display
3. Primary photo
4. One-line remembrance or subheading
5. Main obituary narrative
6. Service information, if provided
7. Family and loved ones section, if provided
8. Memorial actions such as share, QR code, or light a candle
9. Export memorial action for the family

### Recommended Content Blocks

These blocks should exist in the content model, even if some are optional:

- `full_name`
- `display_name` or nickname
- `birth_date`
- `death_date`
- `hero_image`
- `short_remembrance`
- `obituary_body`
- `favorite_things`
- `family_message`
- `service_details`
- `charity_or_flower_instructions`
- `photo_gallery`

### Language Guidance for Section Labels

Prefer:

- "In Loving Memory"
- "Remembering"
- "About [Name]"
- "Service Information"
- "Family and Loved Ones"
- "Favorite Things"
- "Ways to Honor [Name]"

Avoid by default:

- "Survived By"
- "Deceased"
- "Obituary Notice"
- "Viewing and Disposition"
- "Guestbook" if comments are not enabled

### Public Action Guidance

Public action areas should include:

- A primary share action that works well on mobile devices and uses native sharing when available
- A clear copy-link fallback when native sharing is unavailable
- QR code access for printed materials and programs
- An export/download action so the family can keep a self-contained version of the memorial

The share and export controls should be easy to find without overwhelming the memorial content itself.

## Layout Rules

### General Layout

All templates should use a single-column reading experience on mobile and a centered reading column on desktop.

Recommended desktop content width:

- Main text column: 640px to 760px
- Overall page canvas: up to 1200px depending on template

Recommended mobile behavior:

- Full-width reading area with generous side padding
- No sidebars
- No important content hidden in tabs

### Hero Area

The hero area is the emotional anchor of the page and should always include:

- Child's name
- Dates
- A prominent photo

Optional hero elements:

- A short phrase
- A small decorative motif
- A secondary image in collage-based templates

Guidance:

- The child photo should feel honored, not cropped awkwardly
- Templates should support portrait and square photos gracefully
- The image cropper should be optimized to keep the face centered
- Avoid edge-to-edge photo crops that feel like social media banners unless the template is explicitly photo-led

### Text Blocks

The obituary body should be easy to scan and emotionally calm.

Use:

- Short paragraphs
- Comfortable line height
- Clear paragraph spacing
- Left-aligned text for long passages

Avoid:

- Fully justified text
- Long centered paragraphs
- Tiny type for the body copy

### Secondary Information

Service details and donation instructions should be visually secondary to the remembrance content.

Use:

- A boxed card, subtle divider, or muted section background
- Clear labels
- Readable spacing

Avoid:

- Letting logistical details overpower the memorial narrative

## Typography Guidance

Typography will carry much of the emotional tone. We should use expressive but readable pairings.

### Typography Principles

- Use one serif plus one sans-serif in most templates
- Use the serif for names and headings when the design is more classic or keepsake-like
- Use the sans-serif for body copy and metadata
- Keep body copy highly legible
- Do not use novelty fonts, childish fonts, or decorative scripts as body text

### Recommended Type Roles

- Display name: expressive serif or refined soft script in limited use
- Headings: serif or clean sans-serif depending on template
- Body copy: readable sans-serif or highly legible serif
- Metadata and labels: quiet sans-serif

### Suggested Font Directions

These are directional pairings, not mandatory final decisions:

- `Cormorant Garamond` + `Source Sans 3`
- `Fraunces` + `Atkinson Hyperlegible`
- `Libre Baskerville` + `Work Sans`
- `Lora` + `Nunito Sans`
- `Newsreader` + `Source Sans 3`

### Size and Rhythm

Recommended desktop sizing:

- Child name: 40px to 64px
- Dates: 16px to 20px
- Section headings: 20px to 28px
- Body text: 18px to 20px
- Small metadata: 14px to 16px

Recommended mobile sizing:

- Child name: 30px to 40px
- Dates: 15px to 18px
- Section headings: 18px to 24px
- Body text: 17px to 19px

Line-height recommendations:

- Headings: 1.1 to 1.25
- Body text: 1.6 to 1.8

## Color Guidance

Color should support grief-sensitive warmth. The system should feel light, clean, and composed.

### Color Principles

- Prefer off-white or softly tinted backgrounds over pure white
- Use muted, natural accent colors
- Keep text contrast accessible
- Limit each template to one main accent family and one neutral family

### Recommended Base Palette Families

Use these as starting points:

- Warm ivory, linen, sand, dove gray
- Dusty blue, sky blue, slate blue
- Sage, eucalyptus, muted green
- Blush, petal pink, pale peach
- Buttercream, muted gold, warm beige

### Colors to Avoid as Primaries

- Harsh black
- Neon or saturated pinks
- Bright purple gradients
- Pure red
- Strong orange
- Anything that reads as celebratory party design

### Contrast Rules

- Body text must meet accessible contrast
- Decorative text should never carry essential information
- Pale colors can be used in backgrounds, but reading surfaces must remain readable

## Imagery Guidance

The photo is often the most important element on the page.

### Photo Treatment

Use:

- Large hero photo
- Gentle corner radius where appropriate
- Soft framing, subtle shadow, or simple border
- Portrait, square, and landscape support

Avoid:

- Aggressive filters
- Overlays on the face
- Heavy vignettes
- Decorative frames that overpower the photo

### Gallery Treatment

If the template supports a gallery:

- Limit visible gallery images to a manageable count
- Use consistent spacing and crop behavior
- Prefer soft rectangular or gently rounded crops
- Keep galleries below the main obituary, not above it

### Illustration and Motif Guidance

Suitable motifs:

- Clouds
- Stars
- Leaves
- Wildflowers
- Soft paper grain
- Gentle line art

Use sparingly. Decoration should frame the memorial, not compete with it.

## Template System Guidance

We should launch with a small set of obituary templates that cover distinct emotional styles while sharing the same underlying content structure.

Each template should differ in:

- Color palette
- Typography pairing
- Decorative treatment
- Photo presentation
- Section dividers

Each template should not differ in:

- Core content order
- Accessibility requirements
- Mobile behavior
- Share and print support

## Recommended Obituary Templates

These are the recommended obituary template directions for the site.

### 1. Quiet Classic

Tone:

- Formal, gentle, timeless

Best for:

- Families who want a traditional memorial feel without harsh funeral styling

Visual direction:

- Warm ivory background
- Thin border or paper edge framing
- Centered portrait photo
- Large serif name
- Subtle divider rules

Typography:

- Elegant serif for the name and headings
- Clean sans-serif for body and details

Color palette:

- Ivory
- Taupe
- Soft charcoal
- Muted gold accent

Notes:

- This should be the safest default template
- It should print beautifully
- It should work well with limited content

### 2. Gentle Garden

Tone:

- Soft, tender, comforting

Best for:

- Families who want warmth and natural softness

Visual direction:

- Cream background with watercolor-style floral or leafy corner accents
- Rounded image frame
- Light blush or sage section accents
- Slightly more decorative than Quiet Classic

Typography:

- Soft serif or humanist serif for name
- Readable sans-serif for body

Color palette:

- Cream
- Sage
- Blush
- Moss-gray text

Notes:

- Decoration must stay light
- Keep florals understated and airy
- Avoid wedding invitation energy

### 3. Cloudline Minimal

Tone:

- Clean, modern, quiet

Best for:

- Families who want almost no decoration
- Cases where content and photo should do all the work

Visual direction:

- Very pale background
- Minimal dividers
- Simple centered or left-aligned structure
- One strong photo and generous whitespace

Typography:

- Refined serif or modern sans-serif for display
- Highly legible sans-serif body

Color palette:

- Soft white
- Light gray
- Cloud blue accent
- Charcoal text

Notes:

- This is the minimal template, not the sterile template
- It should still feel warm through spacing, tone, and photography

### 4. Starlight Remembrance

Tone:

- Gentle, symbolic, quietly luminous

Best for:

- Infant and child memorials where families want a softer symbolic theme

Visual direction:

- Soft dusk blue or pale sky wash
- Tiny star or glow motif used sparingly
- Circular or oval photo framing
- Subtle layered background texture

Typography:

- Elegant serif display
- Calm sans-serif body

Color palette:

- Dusk blue
- Cream
- Mist gray
- Pale gold accents

Notes:

- This template must remain restrained
- It should suggest light and remembrance, not fantasy

### 5. Linen Keepsake

Tone:

- Handmade, tactile, keepsake-like

Best for:

- Families who want the page to feel like a printed remembrance card

Visual direction:

- Linen or paper-texture background
- Soft inset card layout
- Framed portrait with optional caption
- Slightly narrower text column

Typography:

- Classic bookish serif
- Quiet sans-serif labels

Color palette:

- Linen
- Oatmeal
- Dusty blue
- Soft graphite

Notes:

- This template should feel especially printable
- Texture should be subtle and never interfere with readability

### 6. Storybook Collage

Tone:

- Memory-rich, photo-led, personal

Best for:

- Families with multiple meaningful photos
- Memorials where personality and favorite moments are central

Visual direction:

- One primary hero photo plus 2 to 4 smaller supporting images
- Soft card or frame grouping
- Body text beneath the photo story
- Slightly more visual variety than other templates

Typography:

- Warm serif or soft sans display
- Clean readable body copy

Color palette:

- Cream
- Warm gray
- Sage or dusty blue accent

Notes:

- Keep the collage structured, never scrapbook-chaotic
- Do not let small photos compete with the primary portrait

## Template Selection Strategy

At launch, the recommended set is:

- Quiet Classic
- Gentle Garden
- Cloudline Minimal
- Starlight Remembrance

These four cover the main emotional needs without making the template picker overwhelming.

Later additions:

- Linen Keepsake
- Storybook Collage

## Content and Writing Guidance

The design should support writing that feels human and loving.

### Content Priorities

The page should make room for:

- Who the child was
- How they were loved
- What made them special
- Important service details

### Suggested Writing Support

Prompt chips should encourage specific, gentle memory writing such as:

- "What made their smile unforgettable?"
- "What did they love to do most?"
- "What nickname did family use?"
- "What brought them comfort or joy?"
- "What would you want people to remember first?"

### Writing Tone to Encourage

- Warm
- Specific
- Personal
- Loving
- Plainspoken

### Writing Tone to Avoid

- Overly formal funeral language
- Generic cliches stacked together
- Euphemisms that make the content vague or confusing
- Institution-like copy

## Interaction Guidance

The memorial page should feel calm and stable. Interaction should be minimal and supportive.

### Appropriate Interactions

- Native share button
- Copy link action
- Download QR code
- Light a candle or heart tribute
- Expandable gallery only if needed

### Interactions to Avoid

- Autoplay media
- Parallax or dramatic scroll effects
- Popups over the obituary content
- Comment threads
- Animated counters that feel gamified

### Motion Rules

If motion is used:

- Keep it subtle and optional
- Use gentle fades or small upward reveals
- Keep durations short
- Respect reduced motion settings

The obituary content should still feel complete with zero animation.

## Accessibility Requirements

Accessibility is essential. Many users will be stressed, tired, and on mobile devices.

### Minimum Requirements

- Full keyboard support
- Sufficient color contrast
- Clear heading hierarchy
- Meaningful alt text behavior for uploaded images
- Large tap targets on mobile
- Reduced motion support
- Responsive layout with no horizontal scrolling

### Readability Requirements

- Body text should never be too small
- Line lengths should stay comfortable
- Decorative scripts should not be used for paragraphs
- Important information should not appear only in image form

### Emotional Accessibility

Also consider grief-sensitive accessibility:

- Avoid overwhelming the page with choices
- Avoid clutter
- Keep action labels clear and plain
- Use calm error messages and helpful recovery states

## Mobile-First Requirements

The memorial page must be designed for mobile first.

### Mobile Priorities

- Name, dates, and photo should appear immediately without feeling cramped
- Body text should be readable without zooming
- Service info should be easy to find
- Share action should be near the top and repeated at the bottom if needed
- QR code should be accessible but not intrusive on small screens

### Mobile Layout Rules

- Stack all content in one column
- Use generous vertical spacing
- Keep decorative motifs near edges so they do not crowd text
- Avoid side-by-side text blocks except for very small metadata rows

## Print and Save Guidance

These pages may be printed for services or family keepsakes.

### Print Requirements

- Backgrounds should degrade gracefully in print
- Page content should remain legible when printed in grayscale
- Large hero photo should print cleanly
- Service details should not be cut off awkwardly

### Print Design Rules

- Avoid relying on very light text
- Avoid full-bleed dark backgrounds as the default
- Provide clean print margins
- Preserve hierarchy without requiring color

## Social Sharing Guidance

The page will often be shared digitally first.

### Open Graph Preview Priorities

The share preview should include:

- Child's name
- A dignified photo crop
- A short remembrance line if available

### Share Preview Style

- Simple and calm
- Not overloaded with extra metadata
- Consistent with the page template system

Avoid:

- Cluttered preview images
- Tiny unreadable text in OG images

## What To Avoid Across All Templates

These should be considered hard guardrails.

- No black funeral-home aesthetic as the default
- No childish novelty design
- No cartoon themes
- No scrapbook clutter
- No generic blog layout
- No ad-like cards or promotional UI near memorial content
- No "engagement" patterns that feel social-media-driven
- No decorative elements that crowd the child's name or face

## Implementation Guidance for Later

When the design is translated into code, the system should be built around shared structure plus theme tokens.

Recommended architecture:

- One shared obituary page layout component
- A template theme layer with CSS variables
- Shared content blocks across all templates
- Shared mobile rules across all templates
- Shared print stylesheet

Recommended theme token categories:

- Background colors
- Surface colors
- Text colors
- Accent colors
- Border styles
- Font families
- Font sizes
- Corner radius
- Section spacing
- Image frame treatment

This will allow us to support several templates without creating separate one-off page systems.

## Design Review Checklist

Any obituary template should pass this checklist before release.

- Does the page feel calm within the first 3 seconds?
- Is the child's name the emotional focal point?
- Does the photo feel honored and well-framed?
- Is the obituary body easy to read on a phone?
- Does the design avoid harsh or institutional funeral cues?
- Can the page work with short content as well as long content?
- Are service details clear without dominating the page?
- Does the page still work in grayscale print?
- Is the share preview dignified and readable?
- Does the template support both warmth and restraint?

## Recommended Next Step

The next design deliverable should be a template matrix that turns the six template directions in this document into concrete build specs with:

- Palette tokens
- Font selections
- Hero layout variants
- Section divider styles
- Photo treatment rules
- Mobile mock guidance
- Print behavior notes
