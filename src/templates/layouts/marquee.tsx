import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Stage, fonts, formatStars } from "./shared";

function Marquee({ data, theme, pattern }: TemplateProps) {
    const facts = [
        data.description.trim(),
        data.stars != null ? `★ ${formatStars(data.stars)}` : "",
        data.language.trim(),
    ].filter(Boolean);
    const ticker = Array.from({ length: 6 }, () => facts.join("   ✦   ")).join("   ✦   ");
    // Condensed type is narrow, so it can run far larger than normal type.
    const size = Math.min(380, Math.max(110, Math.round(2932 / Math.max(data.repo.length, 1))));

    return (
        <Stage theme={theme}>
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    left: 80,
                    top: 60,
                    right: 80,
                    fontFamily: fonts.display,
                    fontSize: 30,
                    color: theme.muted,
                }}
            >
                {data.owner}
            </div>
            <h1
                style={{
                    position: "absolute",
                    left: 72,
                    right: 72,
                    top: 90,
                    bottom: 130,
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                    fontFamily: fonts.condensed,
                    fontWeight: 900,
                    fontStretch: "62%",
                    fontVariationSettings: '"wdth" 62',
                    fontSize: size,
                    lineHeight: 0.9,
                    letterSpacing: "-0.015em",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                }}
            >
                {data.repo}
            </h1>
            <div
                style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 104,
                    background: theme.accent,
                    color: theme.bg,
                    display: "flex",
                    alignItems: "center",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    fontFamily: fonts.display,
                    fontWeight: 700,
                    fontSize: 36,
                    paddingLeft: 40,
                }}
            >
                {ticker}
            </div>
        </Stage>
    );
}

export const marquee: TemplateDef = { id: "marquee", name: "Marquee", tags: ["bold", "type"], component: Marquee };
