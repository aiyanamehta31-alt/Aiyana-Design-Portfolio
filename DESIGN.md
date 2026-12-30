# DESIGN.md — Aiyana's portfolio brief

> The source of truth for this portfolio. Refer back to this in future prompts.
> Last updated 2026-12-30 (Skills room rebuilt again to the pin's proportions: one screen high, paper cards, big cropped desk, the picked picture growing misty on the wall with labels; Hello rewritten with a hello in five languages; "student" removed; Photography skill; Branding zoomed out, grids filled, 6 pieces per strip). 2026-12-29 (Branding: generated planning pages, a strip of new pieces, grey, no repeats; see "Project worlds: Brands"). 2026-11-23 (branch `simplify`): one pure black, a Hello section after the hero, a narrow two-column work grid (Nexo, Branding, Maggi, Wiglet), the journey world (the result first, then numbered chapters) for Maggi and Branding, the Skills stage removed, and the guide light replaced by a fabric the cursor bends (see "Homepage", "The fabric" and "Project worlds: Journey"). 2026-11-05: the homepage redesigned as one black world, with a calm type scale, a Skills placeholder, About as Aiyana's desktop and a wandering guide light (see "Homepage"). 2026-10-27: Wiglet added as the first project (see "Project worlds: Wiglet"). 2026-10-25: Nexo rebuilt as its own world inside the glass sheet (see "Project worlds: Nexo"). 2026-10-23: case studies added as a glass sheet over the homepage (first project: Nexo). 2026-10-22: hero rebuilt as a black stage with a constant, perspective wheel matching the Quadro reference frames.

I'm Aiyana, a designer building my portfolio for summer design internships at companies like Google, Microsoft, and design agencies. It must feel creative, personal, and professional, not like a generic AI-made template.

## References

- `references/quadro-opening-frame-1.png`, `-2.png`, `references/quadro-motion-frame-1.png` to `-4.png` and `references/quadro-motion-contact-sheet.png`: frames from a screen recording of the Quadro Studio (Framer template) opening, about one second apart.
- The hero copies their **layout, sizing, motion and typography style**. Never copy the reference's logo, text, photos or the "Made in Framer" badge.
- A reference for the final projects-grid design is still to come.

## Personality and idea

- I'm fun and bubbly, but very focused: when I have a goal, I get there. The site should express that tension: playful while wandering, precise when it lands.
- The look comes from my desktop wallpaper: a moody, warm grey stormy sea with one bright line of light on the water. Calm and atmospheric, with one sharp line of light cutting through.
- My case studies tell a journey: they open on the final outcome, then go back to the start and play the process forward.

## Tech

- Plain HTML, CSS, and JavaScript. No framework, no build step (it will go on GitHub Pages later).
- GSAP with ScrollTrigger (CDN) for scroll animation, Lenis (CDN) for smooth scrolling.
- Files: `index.html`, `css/style.css`, `js/main.js`, `js/home/` (the fabric, the intro, the locker, the desktop, the storm mixer), `css/case-study.css`, `js/case-study.js`, `projects/<slug>.js`, `js/worlds/<world>.js` + `css/worlds/<world>.css` (a project's own world, loaded on demand), `assets/images/`, `content/` (original project files), `references/`, `BUILD_LOG.md` (a dated entry for every change).
- All colours, fonts, spacing, and animation timings are CSS variables at the top of `style.css`.
- Animate with GPU-friendly properties only: translate, rotate, scale, opacity.

## Light mode (since 2026-12-23)

The site is black by default. A **sun and moon switch** (`.theme-switch`, from `js/theme.js`) at the top right of the hero bar, the top bar and every project sheet turns it white and bright, and back. The knob sits under the one in use. The choice is remembered, and the new theme opens as a circle from the switch.

| Role | Light | Black |
| --- | --- | --- |
| Page | `#F7F7F4` | `#000000` |
| Primary text | `#141414` | `#EDEDED` |
| Secondary text | `#4A4A47` | `#9A9A9A` |
| Muted | `#5F5F5B` | `#7A7A7A` |
| Amber | `#8A5A14` (5.6:1) | `#E2B877` |

- Everything lives in `css/theme.css`, as `html[data-theme="light"]` overrides. Hairlines use `rgba(var(--edge), a)`, so they flip by themselves.
- Brand pages, Nexo, Maggi and Wiglet keep their own colours in both modes. The homepage, the Branding scroll, Skills and Codes follow the switch.

## Palette: one black world (do not add other colours)

| Role | Hex | Use |
| --- | --- | --- |
| Black | `#000000` | The whole homepage, top to bottom, the same as the hero |
| Primary text | `#EDEDED` | Body text and titles (16.9:1) |
| Secondary text | `#9A9A9A` | Descriptions, intros (7.0:1) |
| Muted | `#7A7A7A` | Labels and quiet notes (4.6:1; the brief's `#6B6B6B` is only 3.7:1) |
| Amber | `#E2B877` | Links, focus, active states (11.3:1) |

- In either mode, one ground colour runs top to bottom: no contrasting sections, colour blocks or hard cuts. Sections are separated by space alone.
- No film grain: the black is one continuous `#000` from the hero down.
- **The hero** keeps its own black stage and type (`--hero-*` tokens).
- **Frosted widgets** (About) sit over a photo, so inside them the greys are lighter (`#BDBDBD`, `#ADADAD`) and the glass denser (`rgba(16,16,18,0.72)`), which keeps AA (5.5:1 and 4.6:1 on the brightest wallpaper).
- Case-study sheets keep their own worlds and colours (`css/case-study.css`, `css/worlds/`).

## Typography

- **Hero:** **Geist** (headline, paragraph, name, "Scroll to explore") and **Geist Mono** (nav links, "Let's talk" corner, card labels), unchanged.
- **Rest of the homepage:** **Funnel Display** (section titles, project names), **Funnel Sans** (body) and **Geist Mono** (small labels).

### Type scale (homepage, strict)

| Step | Size | Font and style | Token |
| --- | --- | --- | --- |
| Label | 12px | Geist Mono, uppercase, letter-spacing 0.06em | `--t-label` |
| Secondary | 14px | Funnel Sans | `--t-small` |
| Body | 16px, line-height 1.6 | Funnel Sans | `--t-body` |
| Section title | clamp(28px, 3.2vw, 44px), weight 600, letter-spacing −0.025em | Funnel Display | `--t-title` |

- Only the hero headline may be larger.
- At most three text sizes per section; lines no longer than about 60 characters (`--measure: 60ch`).
- Project names are body size in weight 600; category and year are labels.

## Homepage: one continuous scroll

No full-screen chapters, no slides, no snapping: one long page.

### Layout

- Content sits in one centred column, at most 1200px wide (`--page-max`); Hello, Selected work, Skills and Contact use the narrower 960px column (`--page-narrow`, `.wrap--narrow`).
- Order: hero, Hello, Selected work, Skills, About, Contact, footer.

### Section 1: the hero (first screen)

Built to match the reference frames. The code lives in `index.html` (section `.hero`), `css/style.css` (section 5) and `js/main.js` (section 6). Settings at the top of `main.js`: `WHEEL_SECONDS_PER_TURN = 30`, `WHEEL_IMAGES` (the card list) and `ENABLE_CUSTOM_CURSOR = false`.

**Stage**
- Full viewport (`100vh`, then `100svh`), `overflow: hidden`, background `--hero-bg` (`#000000`).
- Layers, back to front: wheel cards (z-index by depth), centre text, then the top bar and corner details. Cards in the lower half of the ring pass behind the text.

**Wheel geometry**
- 10 cards (8 on tablets and phones), evenly spaced (36° apart). Theta is measured clockwise from 12 o'clock, from -180 to 180; d = (1 + cos theta) / 2 (1 at the top, 0 at the bottom).
- The ring is drawn **in perspective**, like the reference: a ring tilted towards the viewer, so cards near the top come closer, growing and spreading apart, while the sides sink low and small. It is anchored to these numbers:
  - Top card centre at `ringCentreY - Ry`, `32vw` wide. Bottom card centre at `ringCentreY + Ry`, about `5vw` wide, below the screen edge and cut off.
  - Widest horizontal reach `Rx` from the centre line (x = 50%).
  - The depth strength comes from the smallest/largest card ratio: u = (1 - min/max) / (1 + min/max).
  - Card width at any angle = maxW × (1 - u) / (1 - u cos theta). Height = width × 0.625 (16:10).
- **Desktop:** ring centre y 63%, Ry 33vh (clamped 220-420px), Rx 25vw (clamped 240-520px). Cards 5vw to 32vw. The brief's starting values were centre 66% and Ry 38vh; 63% and 33vh were measured from the reference frames.
- **Tablet (under 1024px):** Rx 32vw, cards 9vw to 40vw, 8 cards. (9vw keeps the top arc full on tall screens.)
- **Phone (under 640px):** ring centre y 62%, Rx 42vw, Ry 30vh, cards 14vw to 62vw, 8 cards.
- **Text guard:** cards in the upper half of the ring must never touch the words. If one would at any angle, the ring widens a little until it clears. On phones, where the text fills most of the width, this pushes the side cards partly off-screen.
- **Per card, every frame:**
  - In-plane tilt `rotate(-0.22 × theta deg)`: left cards lean clockwise, right cards anticlockwise; the top card is almost level.
  - Lean back `perspective(1000px) rotateX(14deg × d)`, so the top edge looks narrower.
  - Brightness lerp(0.3, 1, d^1.2), done as a black overlay's opacity (same look as `filter: brightness()`, but GPU-only).
  - Opacity lerp(0.4, 1, d); z-index round(d × 100).
  - Corner radius 4% of the card's width; no border, no shadow.
- Cards are sized once at their largest and moved only with `translate3d`, `rotate`, `scale` and opacity.

**Wheel motion**
- Clockwise: up the left side, across the top left to right, down the right side.
- One constant speed: a full turn takes `WHEEL_SECONDS_PER_TURN` (30s), using requestAnimationFrame with delta time.
- Scrolling, dragging and hovering never change speed or direction. It pauses when the tab is hidden or the hero is off screen, and resumes from the same angle.

**Hover**
- The image zooms 1 → 1.08 inside its frame over 600ms, `cubic-bezier(0.22, 1, 0.36, 1)`, and back on leave. The frame stays the same size.
- Pointer (hand) cursor. The wheel keeps turning. Cards are not links and do nothing on click.
- No hover zoom on touch devices or with reduced motion.

**Card images**
- One array in `main.js`: `WHEEL_IMAGES = [{ src, alt, label }]`, with `object-fit: cover` so any real image fills its card.
- Placeholders in `assets/images/wheel/` are tonal, photographic-feeling SVGs: Blended image, 3D model, Model photo, UI screens, Blueprint, Poster, Sketch, Journey map, Prototype, Render.
- The `label` shows as a small, quiet tag in the card's corner (set to `''` to hide).

**Centre text** (centred, vertical centre at 69%)
- Headline "Welcome to Aiyana's portfolio.": Geist 600, `#FFFFFF`, clamp(20px, 1.6vw, 26px) (phones clamp(18px, 5vw, 22px)), letter-spacing -0.03em, line-height 1.15. Small and confident, not a huge hero headline.
- Paragraph, 14px below: "A designer with a marketer’s brain. Fun on the outside, focused underneath." Geist 400, `#8A8A8A`, clamp(14px, 1.05vw, 16px), line-height 1.45, max-width 380px.

**Top bar** (over the hero, transparent, padding 34px 32px)
- Left: my own monogram mark (a white circle with an "A", 28px), then "Aiyana Mehta" (`#FFFFFF`) over "Design portfolio" (`#8A8A8A`), Geist 14px.
- Centre "WORK"; right "ABOUT", "RESUME", "CONTACT" with 36px gaps.
- Links: Geist Mono 12px, uppercase, letter-spacing 0.02em, `#EDEDED`. On hover they turn `#FFFFFF` and a thin underline draws in from the left. They jump to the sections on the page.
- Phones: name on the left, a "MENU" button on the right that opens the links (Escape or choosing a link closes it).

**Corners**
- Bottom left (32px in): "LET'S TALK" over the email, Geist Mono 12px, letter-spacing 0.08em, `#8A8A8A`.
- Bottom centre (40px up): a small four-way arrow icon and "SCROLL TO EXPLORE", Geist 12px uppercase, letter-spacing 0.02em, `#8A8A8A`, linking to the work.
- Nothing in the bottom-right corner.

**Entrance**
- Cards fade in from opacity 0 and scale 0.95 over 1.2s, 60ms apart.
- Headline and paragraph fade up 12px over 800ms, starting at 300ms.
- Top bar and corners fade in over 600ms.

**Reduced motion:** no rotation, no entrance, no hover zoom; the cards stay still in their ring with two cards either side of 12 o'clock.

**Below the hero:** the black top bar (name, Work, Skills, About, Resume, Contact) stays tucked away while the hero is on screen and slides in once the visitor scrolls past it.

### Section 2: Hello

- Straight after the hero, before the work: who I am, in her own words (2026-12-30), opening like a hello rather than a label: "Hi, I'm Aiyana. / I'm a designer with a marketer's brain." in Funnel Display, then one paragraph: "I wander, play and sketch until an idea clicks, and once I have a goal, I get there." No "Hello" label above it. The words light from grey to white as they scroll by (`js/home/intro.js`, any `[data-light-words]` heading). The "Hi" cycles through the five languages she speaks: Hi, Bonjour, Hola, नमस्ते, કેમ છો, resting longest on "Hi"; "Hi, I'm Aiyana." never wraps, so nothing moves when the word changes. It pauses off screen; with reduced motion it stays "Hi", lit.
- **Never "student" (2026-12-30, her call):** she is presented as a designer everywhere (site copy, meta description, resume profile). Her degree and years stay as plain facts.
- One short paragraph and six pills for what I work on, then her degree, school and years in small grey type.

### Section 3: Selected work

- A narrow two-column grid (one column under 640px), in this order: **Nexo, Branding, Maggi, Wiglet**. Each card: picture (4:3), category and year, name, one line, tag pills; it opens the project (`#project/<slug>`). Branding's picture is a small open book in 3D (tilted back on a table, pages rising from the spine over stacked paper edges, a thick cover, a cast shadow; it lifts a little on hover) that keeps turning its pages, one spread per brand (logo on the left, the brand in use on the right). Every 3.4 s a page turns like real paper over 1.6 s: it's built from ten thin strips hinged edge to edge, lifts by its outer edge and curls as it rises, then settles spine-first with the edge floating down last, each strip shaded by its angle; every picture is decoded before use so nothing flashes (`js/home/minibook.js`, pages in the card's `data-pages`; it turns only on screen, and stays open on the first spread with reduced motion). Wiglet's picture (2026-11-26) is a dummy phone on the same dark stage (with a faint blue glow), drawn in HTML/CSS: tilted -8°, cropped by the card's bottom edge, with Wiglet open on its lock screen (9:41, the "Today" card with the rows from Aiyana's own phone mockup: fixed classes as blue dots, flexible tasks as teal dots, free time as open rings) and the blob floating beside it. It is sized in container-query units so it scales as one piece; on hover it lifts and straightens a little; the blob stays still with reduced motion. Maggi's picture (2026-11-26) is her final pack as a real 3D box turning slowly (20 s a turn) on a warm dark stage, like a product turntable, seen a little from above with a soft shadow under it: the front is `pack-front.webp`, the back and both sides are cut from her dieline (`dieline.webp`) with background positions, the top and base are the pack's yellow and red. It lifts on hover and stands still, front-on at an angle, with reduced motion.
- Hover: the picture zooms slightly, the card lifts and the name turns amber. No amber edge round the picture (a faint white one only); keyboard focus keeps its amber outline.
- Below them, **Explore more projects** opens the **All projects** view (`#work/all`): all five projects, Codes included, on the same black. "Back" (or Esc, or the browser's back button) returns to the same scroll position.

### Section 4: Skills, the room

Code: `index.html` (section `.skills`), `css/studio.css`, `js/home/studio.js`; all content in **`js/skills-data.js`**. The full sheet: `projects/skills.js`, `js/worlds/skills.js`, `css/worlds/skills.css`. Reference: her Pinterest pin of a desk under a wall of story cards (Dec 2026; look and feel only). Replaced the locker on 2026-12-29 (her words: nothing inside the locker was clear or labelled).

- **Rebuilt twice on 2026-12-30 to match the reference** (her words after the first try: "it doesn't look anything like the reference"). The pin is an animated GIF: one screen-high pale wall, white paper cards in a row about a sixth of the way down, a big desk and chair in the middle cut off by the bottom edge, "Stories" in the bottom-left corner; a picked card's frame melts away and its picture grows big and misty on the wall, with labels for its chapters, while the other cards slide to the edges and peek in.
- **The room:** one screen high (`clamp(600px, 100svh − header, 940px)`), edge to edge, sized in its own units (cqw/cqh) so it keeps the pin's proportions at any width. Dim wall in dark mode, pale in light mode (her call). The nav's "Skills" lands on the room's top edge. Bottom left: an amber square, "Skills", the names of the skills on the wall and "Pick a card off the wall.", like the pin's "Stories".
- **The desk:** a white trestle desk, black chair and plant in a copper pot (`assets/images/skills/desk.webp`, generated in ChatGPT on a transparent background, a stand-in prop), centred, about 60% of the room wide, its legs cut off by the bottom edge. Slightly dimmed in dark mode.
- **The cards:** pale paper in both modes (white in light, off-white in dark), the name, the tools under it, and the first piece filling the bottom of the card; a soft blurred copy of that picture spills past the card's edges like mist. The whole card is the button; a small round "+" in the bottom-left corner (where the pin has its avatar) says it opens and turns on hover. If the row doesn't fit it drifts sideways and stops under the pointer, a finger or keyboard focus.
- **Opening a card:** the picture flies out of the card and grows in the middle of the wall, its edges fading into mist; the card's paper melts away. Top right: the skill's name small, the piece's name big, its line, "See all of it" (the full sheet) and "Back to the wall". Down the left, on a slight diagonal like the pin's "Base Camp" and "Apogee": a label with a small round thumbnail for every piece; clicking one shows it. A round amber button on the picture's lower-left corner (the pin's red "+") also closes it, as does Escape. The nearest card on each side peeks in at the edge; clicking it switches to that skill. 3D modelling: the golden goat render first, then each Wildabout model live (drag to turn).
- **The skills on the wall (Dec 2026):** Brand identity (her five brands, one logo tile each), Packaging design (the KOMA box, the Velvet Vine can, and the Maggi box, credited as a team project with Akshath Pissay), 3D modelling, and Photography (three of her street photos, added 2026-12-30). In the sheet, each brand or pack has a "See the project" link straight to its page. Graphic design, UI design, Product sketching and Video are kept in the data but hidden until their work is in.
- **Her portrait and bio are no longer in the room** (the Hello section says who she is); `SKILLS_ME` stays in the data for later.
- **Phones:** the cards are a swipe row, the corner label sits centred under them, then the desk. Opened, the cards and label hide: the misty picture on top, the title and buttons under it, then a swipe row of piece labels.
- **Reduced motion:** no drifting, flying or sliding; everything appears in place.

### Section 5: About, as Aiyana's desktop

Code: `index.html` (section `.about`), `css/style.css` ("About: Aiyana's desktop"), `js/home/desktop.js`, `js/home/storm.js`.

- A large frosted window of my own design (no operating-system look): a bar with "Aiyana's desktop" and a **Straighten up** button, the storm-sea wallpaper, and a dock along the bottom.
- Frosted glass widgets that can be dragged by their bar, or moved with the arrow keys from their grip button (Shift for bigger steps). **Straighten up** glides them back to their places.
  - **Hi, I'm Aiyana:** her photo and a short bio from her resume.
  - **Where I've been:** education and experience as calendar-style entries (from her resume).
  - **Toolbox:** my tools as generic app icons (never brand logos), Canva included.
  - (The "Away from the desk" photo stack was removed on 2026-12-23, at her request.)
  - **Storm mixer:** Rain, Sea and Thunder sliders over a live Web Audio soundscape (filtered noise for rain, slow swells for the sea, occasional low rumbles; no audio files). Nothing plays until **Play**; a clear **Mute**. The wallpaper reacts: rain streaks on the glass, the sea darkens, a soft flash for thunder.
  - A small **Wiglet blob** in the corner that blinks and squishes on hover (an easter egg).
- The dock brings each widget forward; **Resume** downloads the PDF.
- Phones (≤ 860px): the widgets stack as a column of cards on the wallpaper, dragging is off, and the dock sits under them.
- Names are my own, chosen not to echo a classmate's portfolio.

### Section 6: Contact and footer

- "Let's make something.", then Email, LinkedIn and Resume as clean rows with amber underlines that draw in on hover.
- A quiet footer row: copyright, credits, back to the top.

### The fabric: the cursor bends the page

Code: `js/home/fluid.js` (settings at its top, the fabric under `S.fabric`), `.fluid` in `css/style.css`. Replaced the wandering guide light on 2026-11-23, after water ripples, colour clouds, a liquid-glass blob and a colour-smoke trail were tried the same day.
- Behind the black there's a fine woven grid (threads every 30px, brighter knots where they cross). It stays dark except around the cursor, where it glows into view (about 190px round it), and wherever it's moving.
- A small WebGL fluid simulation runs under it. Moving the mouse (or a finger) pushes the flow, and the threads are drawn through it: they stretch, bend and curl behind the hand, then spring back within a second or so. A tap or click gives it a push.
- The grid is fixed to the page, so it scrolls with the content, and scrolling drags a soft elastic wave through it under the cursor.
- Colour stays soft: a faint wash in the colours of what's under the cursor tints the threads (`data-cloud="#hex #hex"`: greys in the hero and Hello, each project's own colours beside its card, amber in Skills and Contact, sea grey in About).
- It runs only while something moves (4.5 s after the last input), then keeps its last frame; it goes dark under a project sheet or All projects, and is off with reduced motion or without WebGL. The hero and body have no background of their own so the canvas shows through; `html` carries the black.

## Case studies: the glass sheet

Built 2026-10-23. Code: `css/case-study.css` (tokens at its top), `js/case-study.js` (the sheet, lightbox, URL and focus for every project, plus the default template). Nexo now has its own world (below); the template is there for the next projects.

**Adding a project:** write `projects/<slug>.js` (the data shape is documented at the top of `js/case-study.js`'s rendering section), put WebP images (max 2400px wide) in `assets/images/projects/<slug>/`, and give a homepage card `href="#project/<slug>" data-project="<slug>"`. No layout code. Source files stay untouched in `content/<slug>/`.

**Structure (Double Diamond, minimal):** cover → the challenge (with the "How might we" set large) → Discover (method chips, photos, an insight bento) → Define (journey map full width, problem statement whose words light up on scroll) → Develop (before → after comparisons) → Deliver (final renders, a full-bleed video) → Outcome ("from → to" shifts, learnings) → next project and "Back to all work". Each section: a small phase label, a heading of max 8 words, max 2 sentences, then visuals. Never invent findings, numbers or quotes; mark gaps `[PLACEHOLDER: …]` or `[NEEDS FROM AIYANA: …]` (both shown with a dashed outline).

**Opening:** the card grows into a frosted glass sheet (FLIP, 700ms, `cubic-bezier(0.22, 1, 0.36, 1)`) while the homepage blurs (14px) and dims (`rgba(28, 28, 27, 0.35)`). 20px margin on desktop, full screen on phones. URL `#project/<slug>`; back button, ×, Esc or clicking outside closes it back into the card.

**Glass and colour journey:** the sheet's tint blends with scroll: cover and challenge on silver mist, Discover on storm taupe, Define and Develop on deep cloud, Deliver and Outcome on dark sea. To keep WCAG AA on glass over the dimmed homepage, the tint opacity rises on the darker tones (mist 0.72, taupe 0.82, cloud 0.90, sea 0.72), and the amber per tone is `#5B3D16` (mist), `#4A3112` (taupe), `#F0CF9C` (cloud; `#E2B877` is only 3.8:1 there) and `#E2B877` (sea). Film grain at 4%, 1px edge `rgba(255,255,255,0.18)`, top highlight. Text flips light/dark at the midpoint of each blend.

**Cover:** the project name set huge as a stage, with the final render (a transparent cutout) standing on it, as in the Nexo deck. Its letters rise one by one and the render drifts slower than the scroll.

**Inside:** a slim glass phase bar (name, Discover · Define · Develop · Deliver with the current one in amber, ×; a dropdown on phones) and a 3px amber progress line. Section heads rotate through three compositions (split, stack, offset) so neighbours never match. Images sit in a glass tray (6px shell, 12px inner radius) and open in a glass lightbox (arrows, keys, Esc).

**Fallbacks:** no `backdrop-filter` or `prefers-reduced-transparency` → solid tones. `prefers-reduced-motion` → fades instead of the grow, tones change in steps, no scrubbing, parallax or reveals.

**Every project: a 60% column and a glider (2026-11-24).** On screens 1100px and wider, every project world (Nexo, Branding, Maggi, Wiglet, Codes) is a centred column at most 60% of the screen, the opening piece included; each world writes its screen-width sizes in its own unit (`--nx-vw`, `--jr-vw`, `--wg-vw`, `--cd-vw`: 1vw on small screens, 0.6vw from 1100px) so everything inside shrinks with the column, and the biggest titles have lower caps. On screens 1200px and wider each project has a **glider** in the left margin of the sheet: its important parts, numbered, with a rail beside them that fills as you read and a glider that moves along it from part to part. Click a part to glide there (1.2 s) and focus its heading; drag the glider, or press anywhere on the rail, to scrub through the whole project. The shared frame is `js/glider.js` and section 8 of `css/case-study.css` (Nexo uses it too since 2026-11-25); each world dresses it in its own look:
- **Nexo:** Inter Tight, an orange dot. Parts: Overview, The problem, Research, Insights, Ideas, Shaping it, Prototyping, How it works, Final design, What it changes (2026-11-25).
- **Branding (2026-11-26):** on the shelf the glider lists Branding, the five brands and Next project; on a brand's page it lists that brand's ten parts and the next brand, in the colours of the part in view.
- **Maggi:** the same journey type, with a **Maggi-yellow dot ringed in Maggi red**. Parts: The finished work, About, the five chapters, Next project.
- **Wiglet:** (since 2026-11-25, on the story layout) Wiglet blue dot. Parts: Overview, An AI agent, The problem, The idea, How it works, Try it live, Building it with AI, What broke, Shipped, What’s next.
- **Codes:** a **code editor's file tree**: Geist Mono throughout, a dotted rail, and a **blinking amber text cursor** (it stops blinking while dragged, and with reduced motion). Parts: Codes, the four sketches (with their file names), Next project.
Below 1200px the worlds keep their own navigation (Nexo's and Wiglet's docks, the journey's sticky index from 1024px); phones are unchanged.

## Project worlds: Nexo

Rebuilt 2026-11-25 as one calm paper page, using Prapti Digge's Scout case study as a reference for clarity only (one light page, the story in order, plain words, lots of real proof); nothing of hers is copied. `world: 'nexo'` in `projects/nexo.js` loads `js/worlds/nexo.js` and `css/worlds/nexo.css`. The earlier scroll-pinned version (dog's-day phase names, the thread, the dock, scrubbed scenes) is gone; it's in git history (before 2026-11-25) if ever needed.

**Look:** one paper background `#FBF9F5` the whole way down (one tone, no colour fades). Indigo `#2E3091` for headings and boxes, body text `#26285C`, soft text `#55578A`, orange `#F36E23` as the one accent (orange text is `#C9510F`). Pale indigo `#ECEDF8` and pale orange `#FDEBDF` panels. Chewy for section titles only, Inter Tight for everything you read, Caveat for the short handwritten notes under proof photos. Rounded 16px corners on every picture and box. A centred column at most 60% of the screen from 1100px (`--nx-col: min(60vw, 1040px)`), plenty of space between parts.

**Order, in plain words** (also the glider's list): the Nexo logo, one sentence, four tags, **the concept video** (still + play button; it plays `assets/images/projects/nexo/video/concept.mp4` when that file exists, otherwise the button hides and a [NEEDS FROM AIYANA] note shows), facts → **Overview** (product on a tint panel beside the brief, the HMW in an indigo box, who it's for) → **The problem** (one day: 6 AM, 3 PM low point, 6 PM; the key finding) → **Research** (proof photos: the team sorting notes, the Miro mind map of play, the research wall; where we went; how; eight field photos; four owner quotes) → **Insights** (affinity map, five groups with the two key ones outlined, personas, journey map, empathy map, stakeholder map, the HMW) → **Ideas** (ten sketches; four ideas scored on want it / product / build it, kept or set aside; the merge; the process poster and ideation session) → **Shaping it** (two sketches, then four CAD steps) → **Prototyping** (foam model; 3D printing with a clip of the print; the LED light with a clip; the coded face with a clip; the print) → **How it works** (collar senses, desk companion shows it, app invites you to play; the loop) → **Final design** (render with three points, five collars, four app screens) → **What it changes** (three shifts, reflection still [NEEDS FROM AIYANA]) → next project.

**Motion:** each block rises in once (opacity and 18px); the three prototype clips are silent loops that play only while on screen. Reduced motion: no reveals, clips show controls and don't autoplay. The glider (shared `js/glider.js`, `.nx-glider`: orange dot, indigo text) lists the ten parts from 1200px.

## Project worlds: Codes

Added 2026-10-25. `projects/codes.js` (words), `js/worlds/codes.js` + `css/worlds/codes.css` (the world), `js/codes/*.js` (the four sketches as browser modules) and `js/codes/runner.js` (the canvas-sketch stand-in). Dark "night" glass (`12, 14, 20` at 0.94; ink `#ECE8DF`, amber `#E2B877`), Geist and Geist Mono. Each sketch runs live in its original coordinate space, scaled to its frame. Only the most visible sketch plays, and code loads when a sketch is about a screen away. With reduced motion, each sketch shows a still frame with a Play button. A new sketch needs a module exporting `dimensions` and `create()`, an entry in `projects/codes.js`, and a still in `assets/images/projects/codes/`.

## Project worlds: Wiglet

Added 2026-10-27. "Next project" now loops Nexo → Branding → Maggi → Wiglet → Codes → Nexo. `projects/wiglet.js` (words), `js/worlds/wiglet.js` + `css/worlds/wiglet.css` (the world), `js/wiglet/scheduler.js` (the real scheduler, ported; tests in `js/wiglet/scheduler.test.js`), `js/wiglet/demo-parser.js` (the labelled stand-in for Whisper + the LLM), `js/wiglet/scheduler-source.js` (generated by `tools/embed-wiglet-source.mjs`). Navy glass (`10, 14, 26` at 0.95; ink `#E8F0FF`, accent teal `#5EEAD4`), Space Grotesk + JetBrains Mono, the widget's own CSS inside the demo. Everything is a classic script, so it runs from `file://`, and the demo makes no network calls. The "Try the real Wiglet" section appears only once `real.liveUrl` is set.

## Project worlds: Story (Maggi, Wiglet)

Added 2026-11-25: `js/worlds/story.js` + `css/worlds/story.css`, a reusable version of the Nexo rebuild. A project with `world: 'story'` is one calm light page in a 60% column, built from blocks listed in its data file (`p`, `box`, `cards`, `chips`, `list`, `stats`, `compare`, `tagline`, `swatches`, `fonts`, `pics`, `fails`, `timeline`), with a video at the top, plain section names, handwritten notes under proof photos and the shared glider. Each project brings its own theme (`.st--<tone>` colours and display face; the sheet's tone tokens `--cs-<tone>`).

**Maggi** (`projects/maggi.js`, theme `maggi`): the campaign's own system from its Campaign Platform: paper `#FFFAEB`, Maggi yellow `#F8CD04`, Maggi red `#A6291E` (headings, tags, the glider ring), body `#33231C`; Bebas Neue for headings, Funnel Sans for text, Caveat for notes. Order: the exhibition walkthrough video, facts (course, team, tools) → The brief (task, the catch, audiences, three problems, the rules, five deliverables, the brief itself) → Research (three numbers, the aisle problem, the competition, the gap) → Insights (six findings, one sentence) → The idea (brand idea, the tagline Ce soir, c'est ça, three headlines) → Look and feel (palette, type, image rules) → How we made it (Flora boards, Illustrator) → What didn't work (four dropped directions with what each taught, other directions, Épuisé) → The posters → The pack (why it looks like this, dieline) → In the store (displays, shelf, sampling) → Launch plan (La Rentrée timeline, success measure) → On show (the wall, the team). The brief asked for failed AI outputs and the learning; that's the What didn't work part.

**Wiglet** (`projects/wiglet.js`, theme `wiglet`, rebuilt 2026-11-25): made clear from the first line that it is an agentic AI project. A cool white page `#F5F7FB`, Wiglet blue `#1E4FD1` as the one accent (headings, tags, the glider), teal `#0B7F70` only to mark plain code, body `#14203A`; Funnel Display 700 for headings. The old navy glass, neon glows, gradient text and mascot guide are gone. Order: the laptop mockup and facts → An AI agent, not a chatbot (the Perceive, Reason, Act, Observe loop in plain words) → The problem → The idea (what it's like, four rules) → How it works (five steps, each marked AI model or plain code) → Try it live (the real scheduler demo, `js/widgets/wiglet-demo.js` + `css/widgets/wiglet-demo.css`: the card keeps the real app's dark look, everything around it is light) → Building it with AI (decisions I made, numbers, timeline) → What broke → Shipped → What's next. `js/worlds/wiglet.js` and `css/worlds/wiglet.css` are no longer used.

New story blocks for it: `loop`, `pipeline`, `fixes`, `widget` (a live piece registered in `window.STORY_WIDGETS`, its script listed in the project's `scripts`), a `mixed` picture layout, and `top.image` for a hero picture.

## Project worlds: Brands (Branding as one long scroll, since 2026-12-29)

`world: 'brands'` loads `js/worlds/brands.js`, `css/worlds/brands.css` and the brand files `projects/branding/<brand>.js`. Her reference (2026-12-29): the "Branding & visual identity" part of a Behance graphic design portfolio, for its layout only. She asked for all her brands that way, one after another, with the brands at the side to jump between them; the bookshelf and the separate brand pages were removed.
- **The scroll:** a warm grey drafting grid (`#3A3A38`, 34px squares, a faint paper grain), not black, so the Branding page feels different from the rest of the site. At the top: "Branding & visual identity", the title, intro, facts and a row of brand pills ("Jump to a brand").
- **Each brand, top to bottom:**
  - **Band:** its name and category running across in its own colours and lettering (stops with reduced motion).
  - **Head:** "Brand 0X of 05 · category", the name in the brand's lettering and colour, its line.
  - **Paper:** one whole rough planning page per brand, like the reference: crumpled graph paper filled edge to edge with felt-tip sketches, three different logo tries (the last circled "final mark"), feel words, marker swatches, the line in a box and "Aiyana Mehta · brand · 2025". It is a picture (`paper:` in the brand file, a cut-out WebP named `<brand>-planning-page.webp`), made in ChatGPT on 2026-12-29 from her logo and brand file, as a draft she may redraw by hand. It opens in the lightbox. The old drawn paper (`PAPER` in brands.js) is only a fallback for a brand with no `paper`.
  - **Grid:** the gallery as a tight 12-column grid on a near-black panel (`size: big` = a double tile, wide pictures = a wide tile, the rest tall). Every piece opens in the lightbox. Under it: "Aiyana Mehta · brand · 2025" and the Ai/Ps marks, once.
  - **Strip:** "More from <brand>": only pieces that appear nowhere else on the page (`more:` in the brand file), never crops or copies of the grid. Since 2026-12-29 these are new mockups made in ChatGPT from her logo and photos (bag, shop front, poster, bottle, medal and so on; each marked as a draft in the file), plus KOMA's two food photos the grid didn't use. It drifts slowly to the end and back, pauses at each end, stops under the pointer, a finger or focus, and can be dragged or swiped. No hidden loop copies. With no `more`, there is no strip.
- **No repeats:** no picture is used twice on the page (Velvet Vine's brand-book logo, colour and illustration pages were taken out of the grid because the identity board shows them).
  - **Looking back:** what she learned and what she'd do next.
- **Moving between brands:** on screens 1200px and wider, the glider lists the five brands in the side margin, in each brand's accent. Narrower screens get a row of brand names that sticks under the sheet's bar and lights up the brand in view. `#project/branding/<brand>` (the skill cards' "See the project", for example) opens the scroll at that brand.
- **Size (2026-12-30, her ask: 'zoom out'):** the brand column is at most 840px and the planning paper 560px, so a paper with its heading fits one laptop screen; names, bands, strip cards (240px) and gaps are kept small. Grids are kept full: a half-empty last row gets a piece (generated pieces may move from the strip into the grid, never appear in both). Each strip has about 6 pieces.
- **Light mode:** the grid turns pale; the papers, bands and work keep their colours.
- **Colour:** `--cs-bscroll: 58, 58, 56` in dark (sheet and bar `#3A3A38`, panels `#262625`, soft text `#C9C5BD`), `238, 237, 233` in light.

## Project worlds: Brands, the bookshelf and brand pages (2026-11-26 to 2026-12-29, removed)

Five separate brand pages, each in its own look (book, signal, menu, field, play), opened from a bookshelf. Replaced by the scroll above; in git history before 2026-12-29.

## Project worlds: Journey (Branding until 2026-11-26)

Added 2026-11-23. `world: 'journey'` loads `js/worlds/journey.js` and `css/worlds/journey.css`. The flow: **the finished work first, then the effort it took.**
- **Opener:** the finished piece full screen on black (several side by side for Branding), with the name set large (Funnel Display), one line and "Scroll for the story". As you scroll, the work settles back and the words fade.
- **Intro:** a sentence or two, tag pills and the facts (year, context, team and role, tools).
- **Chapters:** numbered 01, 02 … beside a sticky index (hidden under 1024px) that follows the chapter on screen; click to jump. Each chapter has a title, one lead line, then steps: a small label with an amber dash, a line or two, then pictures (full, pair, trio or grid; every picture opens the lightbox), a video (plays only on screen, never with reduced motion), colour swatches, or a handwritten note (Caveat) in the margin.
- **Colour:** one black (`0, 0, 0` at 0.97), ink `#EDEDED`, amber numbers; inside a brand's chapter its numbers, dashes and notes take the brand's own accent.
- **Data:** `opener`, `intro`, `tags`, `facts`, `chapters` in `projects/<slug>.js`. Branding builds its chapters from `projects/branding/<brand>.js` (explorations → the mark → colour → in the world), and `#project/branding/<brand>` lands on that chapter.
- **Maggi:** five chapters, from the Illustrator artboards and the dieline to the pack, the moustache character, the store scenes and the exhibition table. Images in `assets/images/projects/maggi/` (`node tools/brand-images.mjs --project maggi`); the team photo is left out until I say so.

## Project worlds: Branding (the flip book, no longer in use)

Added 2026-11-03, replaced by the journey world on 2026-11-23; the code stays in `js/worlds/branding.js` and `css/worlds/branding.css`. Five brand identities as **one book**: front cover, one page per brand, back cover, with page turns, auto-flip and a card grid. Each page grew into its brand's story, with one signature interaction per brand. Data: `projects/branding/<brand>.js`; images: `node tools/brand-images.mjs <brand>`, crops in `tools/brand-crops/<brand>.json`.

## Signature element: the line of light

- Link underlines grow in amber from the left on hover and focus.
- In case studies it draws across the top of Deliver, as if the light breaks through.

## Cursor: bubble to bullseye (switched off for now)

- **Currently off:** the normal system cursor is used. The code is kept; set `ENABLE_CUSTOM_CURSOR = true` at the top of `main.js` to bring it back.
- A soft, semi-transparent amber bubble (~34px) that follows the mouse with a slight lag and squishes/stretches in the direction of movement based on speed.
- Over anything interactive (links, buttons, project cards, wheel cards) it tightens into a larger outlined focus ring (~52px) with a small solid dot in the centre.
- Its colour follows the current accent.
- Hidden on touch devices, which keep the normal cursor.

## Navigation

- **In the hero:** the hero's own transparent top bar (see Section 1).
- **Below the hero:** a small fixed black top bar (my name on the left; Work, Skills, About, Resume, Contact on the right, in mono labels) slides in once the hero has scrolled away.
- "Scroll to explore" in the hero doubles as a shortcut to the work.

## Smaller interactions

- Headings and text fade and rise gently into view as they scroll in.
- Keep everything smooth and calm, never flashy.

## Quality

- Fully responsive. On tablets and phones the wheel has 8 cards and its own sizes (see Section 1), the phone nav becomes a MENU button, and touch devices skip hover zoom.
- Accessible: semantic HTML, alt text, visible keyboard focus, keyboard navigation.
- `prefers-reduced-motion`: no smooth scrolling, no wheel rotation or entrance (cards stay still in their ring), no hover zoom, no fabric effect, no rain animation or thunder flashes, no widget animations; everything shows in its final state.
- Audio never plays by itself. Every interaction has a keyboard path, and every control is labelled.
- Fast: no heavy libraries beyond GSAP, ScrollTrigger, and Lenis.
- Clearly marked placeholder text and images, to be replaced with real content.
