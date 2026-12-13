# Repocard

Design a social preview image for a GitHub repository and export it at 1280 × 640.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How it works

- Every template is a React component that renders a fixed 1280 × 640 stage.
- The preview and the gallery thumbnails scale that stage down with CSS.
- Export uses `html-to-image` on the full-size stage, so the PNG always matches what you see.
- A template only decides the layout. Colors come from a theme, and the background texture comes from a pattern.
  12 themes × 6 patterns × every layout gives you hundreds of looks from a handful of files.

## Add a template

1. Create `src/templates/layouts/my-template.tsx`:

```tsx
import { Pattern } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function MyTemplate({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage theme={theme}>
            <Pattern id={pattern} color={theme.fg} />
            <div style={{ position: "absolute", inset: 0, padding: 80, fontFamily: fonts.display }}>
                <h1 style={{ fontSize: fit(data.repo, 140, 64, 12) }}>{data.repo}</h1>
                <p style={{ color: theme.muted, ...clamp(2) }}>{data.description}</p>
                <Meta data={data} color={theme.fg} dot={theme.accent} />
            </div>
        </Stage>
    );
}

export const myTemplate: TemplateDef = {
    id: "my-template",
    name: "My template",
    tags: ["custom"],
    component: MyTemplate,
};
```

2. Add it to the list in `src/templates/registry.ts`.

The gallery, preview, shuffle and export pick it up automatically.

## Add a theme or pattern

- Themes: add an object to `src/templates/themes.ts`. Use 6-digit hex colors.
- Patterns: add an entry to the `patterns` object in `patterns.tsx`, with a `name` and a `style` function that takes the color and returns CSS properties.

## Template rules of thumb

- Use inline styles for anything visual, so html-to-image reads the same values you see on screen.
- Use `theme.*` colors, never hard-coded ones, so every theme works.
- Wrap long text with `fit()` and `clamp()` so any repo name or description fits.
- Keep logos as data URLs. Remote images can fail to export because of CORS.
