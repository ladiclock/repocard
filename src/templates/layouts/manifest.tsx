import { Pattern } from "@/components/pattern";
import { rgba } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Stage, clamp, fit, fonts } from "./shared";

function Manifest({ data, theme, pattern }: TemplateProps) {
    const punct = theme.muted;
    const lines: { key: string; value: string; kind: "name" | "text" | "accent" }[] = [
        { key: "name", value: JSON.stringify(data.repo), kind: "name" },
        { key: "description", value: JSON.stringify(data.description), kind: "text" },
    ];
    if (data.stars != null) lines.push({ key: "stars", value: String(data.stars), kind: "accent" });
    if (data.language.trim()) lines.push({ key: "language", value: JSON.stringify(data.language), kind: "accent" });
    const total = lines.length + 2;

    const gutter = (n: number, size: number) => (
        <span
            style={{
                width: 56,
                flexShrink: 0,
                textAlign: "right",
                paddingRight: 28,
                fontSize: size,
                color: rgba(theme.muted, 0.55),
            }}
        >
            {n}
        </span>
    );

    return (
        <Stage theme={theme} style={{ background: `linear-gradient(160deg, ${theme.bg2}, ${theme.bg} 62%)` }}>
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: fonts.mono,
                }}
            >
                <div
                    style={{
                        width: 1120,
                        height: 480,
                        background: rgba(theme.bg, 0.86),
                        border: `2px solid ${rgba(theme.fg, 0.14)}`,
                        borderRadius: 18,
                        boxShadow: `0 44px 90px ${rgba("#000000", 0.35)}`,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    {/* tab bar */}
                    <div
                        style={{
                            height: 60,
                            display: "flex",
                            alignItems: "stretch",
                            borderBottom: `2px solid ${rgba(theme.fg, 0.1)}`,
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                padding: "0 28px",
                                fontSize: 20,
                                color: theme.fg,
                                background: rgba(theme.fg, 0.06),
                                borderTop: `3px solid ${theme.accent}`,
                                marginTop: -2,
                            }}
                        >
                            package.json
                        </div>
                        <div
                            style={{
                                flex: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                paddingRight: 28,
                                fontSize: 18,
                                color: theme.muted,
                            }}
                        >
                            {data.owner}/{data.repo}
                        </div>
                    </div>

                    {/* code */}
                    <div
                        style={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: 14,
                            fontSize: 30,
                            lineHeight: 1.35,
                        }}
                    >
                        <div style={{ display: "flex" }}>
                            {gutter(1, 22)}
                            <span style={{ color: punct }}>{"{"}</span>
                        </div>
                        {lines.map((l, i) => {
                            const isName = l.kind === "name";
                            const size = isName ? fit(data.repo, 84, 40, 12) : 30;
                            const comma = i < lines.length - 1 ? "," : "";
                            const valueColor = l.kind === "accent" ? theme.accent : theme.fg;
                            return (
                                <div key={l.key} style={{ display: "flex", alignItems: "baseline" }}>
                                    {gutter(i + 2, 22)}
                                    <div style={{ paddingLeft: 44, fontSize: size, lineHeight: 1.15, minWidth: 0 }}>
                                        <span style={{ color: punct }}>&quot;{l.key}&quot;: </span>
                                        <span
                                            style={{
                                                color: valueColor,
                                                fontWeight: isName ? 700 : 400,
                                                letterSpacing: isName ? "-0.03em" : undefined,
                                                ...(l.kind === "text"
                                                    ? {
                                                          ...clamp(2),
                                                          display: "-webkit-inline-box",
                                                          verticalAlign: "top",
                                                          maxWidth: 640,
                                                      }
                                                    : {}),
                                            }}
                                        >
                                            {l.value}
                                            {l.kind === "text" ? comma : ""}
                                        </span>
                                        {l.kind !== "text" && <span style={{ color: punct }}>{comma}</span>}
                                    </div>
                                </div>
                            );
                        })}
                        <div style={{ display: "flex" }}>
                            {gutter(total, 22)}
                            <span style={{ color: punct }}>{"}"}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Stage>
    );
}

export const manifest: TemplateDef = { id: "manifest", name: "Manifest", tags: ["code", "mono"], component: Manifest };
