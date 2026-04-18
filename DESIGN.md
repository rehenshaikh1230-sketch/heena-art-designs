# Design Brief

## Direction

Heena Art Designs — Premium gallery-inspired portfolio celebrating artistry with refined, elevated aesthetics.

## Tone

Minimalist luxury with editorial sensibility — let the art breathe, whisper don't shout, warm earthy palette honors craftsmanship.

## Differentiation

Phone number 77983 38237 styled as a design anchor and distinctive visual element—prominently featured in hero and footer as brand identity, not hidden contact info.

## Color Palette

| Token      | OKLCH         | Role                           |
| ---------- | ------------- | ------------------------------ |
| background | 0.975 0.01 55 | Warm cream, gallery whitespace |
| foreground | 0.25 0.02 38  | Deep charcoal, primary text    |
| primary    | 0.55 0.18 35  | Warm terracotta, CTAs & accent |
| accent     | 0.58 0.22 45  | Warm ochre, highlights         |
| muted      | 0.90 0.02 45  | Subtle dividers & backgrounds  |
| card       | 1.0 0.01 55   | White, portfolio items         |

## Typography

- Display: Fraunces (elegant serif, headlines & logo—refined, distinctive personality)
- Body: Lora (refined serif, body & section text—gallery tradition, readable, warm)
- Mono: JetBrainsMono (technical fallback, minimal use)
- Scale: hero 3xl/4xl Fraunces, h2 2xl Fraunces, body sm Lora, labels xs Lora

## Elevation & Depth

Subtle shadow hierarchy—gallery aesthetic relies on composition over depth. Cards shadow-gallery (light lift), hover states shadow-gallery-lg, no drop shadows on body text or navigational elements.

## Structural Zones

| Zone    | Background          | Border                  | Notes                                     |
| ------- | ------------------- | ----------------------- | ----------------------------------------- |
| Header  | card                | border-b subtle         | Fixed, refined branding + nav             |
| Hero    | background          | —                       | Full bleed, art-first composition         |
| Content | background/card alt | —                       | Generous whitespace, portfolio grid      |
| CTA     | primary             | —                       | Warm terracotta, phone number emphasis   |
| Footer  | background/muted    | border-t subtle         | Phone number again, social, warm accent  |

## Spacing & Rhythm

Grid-based 6/12/24px rhythm. Section gaps 48–64px, card padding 24–32px, micro-spacing 4–8px. Generous whitespace around portfolio grid emphasizes individual artworks.

## Component Patterns

- Buttons: rounded-md, primary/accent color, hover shadow-gallery-lg, smooth transition
- Cards: rounded-sm, white bg, shadow-gallery, border-none (elevation only)
- Phone CTA: large, terracotta bg, Fraunces font, styled as design feature not utility link
- Navigation: minimal, Fraunces branding, body links

## Motion

- Entrance: fade-in 300ms on scroll visibility (portfolio grid items)
- Hover: shadow-gallery-lg + scale-[1.02] on portfolio cards, smooth 300ms
- Decorative: subtle scale animations on CTA hover for tactile feedback

## Constraints

- No gradients (clean, editorial)
- Serif typography system only (gallery tradition)
- Phone number always styled prominently, never plain text
- Whitespace > density (art-first, not information-dense)
- Max 3 accent colors (primary terracotta, secondary ochre, neutral greys)

## Signature Detail

Phone number 77983 38237 rendered as a design element with warm terracotta background and Fraunces typography—becomes a visual anchor and brand identifier across hero and footer.
