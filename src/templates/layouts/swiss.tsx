import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

function Tiles({ a, b, c, d }: { a: string; b: string; c: string; d: string }) {
    return (
        <svg width={380} height={380} viewBox="0 0 380 380" style={{ display: "block" }}>
            <circle cx="95" cy="95" r="95" fill={a} />
            <path d="M190 0 L380 0 A190 190 0 0 1 190 190 Z" fill={b} />
            <path d="M190 380 L190 190 A190 190 0 0 0 0 380 Z" fill={c} />
            <circle cx="285" cy="285" r="84" fill="none" stroke={d} strokeWidth="22" />
        </svg>
    );
}

function Swiss({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage theme={theme}>
            <Pattern id={pattern} color={theme.fg} />
            <div style={{ position: "absolute", top: 40, left: 80, right: 80, height: 6, background: theme.fg }} />
            <div
                style={{
                    position: "absolute",
                    top: 64,
                    left: 80,
                    right: 80,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: fonts.ui,
                    fontSize: 26,
                    fontWeight: 700,
                }}
            >
                <span>{data.owner}</span>
                <Meta data={data} color={theme.fg} dot={theme.accent} size={24} gap={28} />
            </div>
            <p
                style={{
                    position: "absolute",
                    top: 150,
                    left: 80,
                    width: 600,
                    margin: 0,
                    fontFamily: fonts.ui,
                    fontSize: 32,
                    fontWeight: 500,
                    lineHeight: 1.3,
                    color: theme.muted,
                    ...clamp(3),
                }}
            >
                {data.description}
            </p>
            <h1
                style={{
                    position: "absolute",
                    left: 76,
                    bottom: 48,
                    width: 700,
                    margin: 0,
                    fontFamily: fonts.ui,
                    fontSize: fit(data.repo, 142, 56, 9.5),
                    fontWeight: 700,
                    lineHeight: 0.92,
                    letterSpacing: "-0.055em",
                    whiteSpace: "nowrap",
                }}
            >
                {data.repo}
            </h1>
            <div style={{ position: "absolute", right: 80, top: 122 }}>
                <Tiles a={theme.accent} b={theme.fg} c={theme.accent2} d={theme.accent} />
            </div>
        </Stage>
    );
}

export const swiss: TemplateDef = { id: "swiss", name: "Swiss", tags: ["geometric", "bold"], component: Swiss };
