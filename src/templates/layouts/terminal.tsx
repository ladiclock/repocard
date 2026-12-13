import { Pattern } from "@/components/pattern";
import { rgba } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

function Terminal({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage theme={theme} style={{ background: `radial-gradient(circle at 20% 0%, ${theme.bg2}, ${theme.bg} 70%)` }}>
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
                        width: 1100,
                        height: 470,
                        borderRadius: 20,
                        overflow: "hidden",
                        background: rgba(theme.bg, 0.82),
                        border: `2px solid ${rgba(theme.fg, 0.16)}`,
                        boxShadow: `0 40px 90px ${rgba("#000000", 0.4)}`,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <div
                        style={{
                            height: 58,
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "0 24px",
                            borderBottom: `2px solid ${rgba(theme.fg, 0.1)}`,
                        }}
                    >
                        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                            <span key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />
                        ))}
                        <span style={{ marginLeft: 16, fontSize: 20, color: theme.muted }}>
                            ~/{data.owner}/{data.repo}
                        </span>
                    </div>
                    <div
                        style={{
                            flex: 1,
                            padding: "34px 44px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: 22,
                        }}
                    >
                        <div style={{ fontSize: 24, color: theme.muted }}>
                            <span style={{ color: theme.accent }}>$</span> git clone github.com/{data.owner}/{data.repo}
                        </div>
                        <div
                            style={{
                                fontSize: fit(data.repo, 104, 48, 14),
                                fontWeight: 700,
                                letterSpacing: "-0.03em",
                                lineHeight: 1.05,
                            }}
                        >
                            <span style={{ color: theme.accent }}>&gt; </span>
                            {data.repo}
                        </div>
                        <div style={{ fontSize: 28, lineHeight: 1.45, color: theme.muted, maxWidth: 940, ...clamp(2) }}>
                            {data.description}
                        </div>
                        <Meta data={data} color={theme.fg} dot={theme.accent} size={24} gap={30} />
                    </div>
                </div>
            </div>
        </Stage>
    );
}

export const terminal: TemplateDef = { id: "terminal", name: "Terminal", tags: ["code", "mono"], component: Terminal };
