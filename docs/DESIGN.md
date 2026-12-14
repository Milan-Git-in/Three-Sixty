# Design Notes — 360 Group (Minimalist Black & Red)

## Theme
- Primary background: black (#000000)
- Foreground (text): white (#ffffff)
- Accent / Primary color: red (#e10600)
- Secondary surfaces: near-black shades (#0b0b0b, #181818)
- Borders: subtle white at low opacity (rgba(255,255,255,0.06))

Use the CSS variables defined in `app/globals.css` for all colors so the palette can be updated centrally.

## Branding
- Brand name: `360 Group` (replace prior `360 Events`).
- Footer copy: "Pass provider & event partners since 2022" and "We have sold 5L+ passes". Contact number shown: `+91 96387 70089`.

## Pass Data (local JSON)
- File: `data/passes.json`
- Structure:
  - `passes`: array of pass objects
    - `id`: string
    - `name`: string
    - `thumbnail`: string (path to image)
    - `basePrice`: number
    - `variants`: array of variants
      - `name`: string (e.g., "VIP")
      - `price`: number (INR)
      - `perks`: markdown-style text (each perk on its own line, leading `- ` optional)

Example:

```json
{
  "passes": [
    {
      "id": "pass-1",
      "name": "Weekend VIP Pass",
      "thumbnail": "/image.png",
      "basePrice": 1999,
      "variants": [
        { "name": "Standard", "price": 1999, "perks": "- Access to all weekend events\n- Standard seating" }
      ]
    }
  ]
}
```

## UI Behavior
 Top carousel: a non-infinite carousel displays featured passes (slides). It does not loop; autoplay stops at the last slide. Users can navigate with arrows or dots.
 Below the carousel is a horizontal list of all passes where users can browse and open WhatsApp to buy.
 Variant UI: each pass card lists variants; each variant has a `Buy` button which opens WhatsApp.
 Perks: the `perks` field is simple markdown-like text and rendered as a list on the card.

## Checkout Flow

## Grids / Featured Artists
 The previous "Choose from your favorite" section is replaced with a `Featured Artists` grid showing artist images. These are placeholders from the current `Components/Grids.tsx` resources and can be replaced later by you.

## Future Integration Notes
- Replace local JSON with a fetch to your API when ready. Keep the same pass object schema to minimize changes.
- If you later add an in-app checkout, keep the WhatsApp fallback option available for users who prefer messaging.
- Consider adding analytics for clicks on `Buy` so you can track conversion from catalogue to messages.

---

If you want, I can also add a small admin page or script to validate `data/passes.json` structure and preview passes locally.
