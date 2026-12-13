import { Pattern } from "@/components/pattern";
import { rgba } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Stage, clamp, fit, fonts, formatStars } from "./shared";

function Corner({
    pos,
    color,
}: {
    pos: { top?: number; left?: number; right?: number; bottom?: number };
    color: string;
}) {
    return (
        <div style={{ position: "absolute", width: 36, height: 36, ...pos }}>
            <div style={{ position: "absolute", left: 17, top: 0, width: 2, height: 36, background: color }} />
            <div style={{ position: "absolute", top: 17, left: 0, height: 2, width: 36, background: color }} />
        </div>
    );
}

function Blueprint({ data, theme, pattern }: TemplateProps) {
    const line = rgba(theme.accent, 0.28);
    return (
        <Stage
            theme={theme}
            style={{
                backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
                backgroundSize: "64px 64px",
                backgroundPosition: "-1px -1px",
            }}
        >
            <Pattern id={pattern} color={theme.fg} />
            <Corner pos={{ top: 22, left: 22 }} color={theme.accent} />
            <Corner pos={{ top: 22, right: 22 }} color={theme.accent} />
            <Corner pos={{ bottom: 22, left: 22 }} color={theme.accent} />
            <Corner pos={{ bottom: 22, right: 22 }} color={theme.accent} />
            <div
                style={{
                    position: "absolute",
                    inset: 64,
                    border: `3px dashed ${rgba(theme.accent, 0.7)}`,
                    padding: "48px 56px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    fontFamily: fonts.mono,
                }}
            >
                <div>
                    <div style={{ fontSize: 24, color: theme.muted }}>{data.owner}/</div>
                    <h1
                        style={{
                            margin: "8px 0 0",
                            fontSize: fit(data.repo, 112, 52, 14),
                            lineHeight: 1.05,
                            letterSpacing: "-0.04em",
                            fontWeight: 700,
                        }}
                    >
                        {data.repo}
                    </h1>
                    <p
                        style={{
                            margin: "22px 0 0",
                            maxWidth: 860,
                            fontSize: 26,
                            lineHeight: 1.5,
                            color: theme.muted,
                            ...clamp(2),
                        }}
                    >
                        {data.description}
                    </p>
                </div>
                <div style={{ display: "flex", gap: 44, fontSize: 24, color: theme.fg }}>
                    {data.language.trim() && (
                        <span>
                            <span style={{ color: theme.accent }}>lang </span>
                            {data.language}
                        </span>
                    )}
                    {data.stars != null && (
                        <span>
                            <span style={{ color: theme.accent }}>stars </span>
                            {formatStars(data.stars)}
                        </span>
                    )}
                </div>
            </div>
        </Stage>
    );
}

export const blueprint: TemplateDef = {
    id: "blueprint",
    name: "Blueprint",
    tags: ["technical", "mono"],
    component: Blueprint,
};
