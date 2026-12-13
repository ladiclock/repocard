import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function Aurora({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage theme={theme} style={{ background: `linear-gradient(135deg, ${theme.bg}, ${theme.bg2})` }}>
            <div
                style={{
                    position: "absolute",
                    top: -240,
                    right: -140,
                    width: 640,
                    height: 640,
                    borderRadius: "50%",
                    background: theme.accent,
                    filter: "blur(130px)",
                    opacity: 0.55,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    bottom: -300,
                    left: 180,
                    width: 620,
                    height: 620,
                    borderRadius: "50%",
                    background: theme.accent2,
                    filter: "blur(140px)",
                    opacity: 0.35,
                }}
            />
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    padding: "68px 80px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <Logo data={data} theme={theme} size={64} />
                    <span style={{ fontSize: 30, color: theme.muted }}>{data.owner}</span>
                </div>
                <div>
                    <h1
                        style={{
                            margin: 0,
                            fontSize: fit(data.repo, 148, 70, 12),
                            lineHeight: 1,
                            letterSpacing: "-0.04em",
                            fontWeight: 700,
                        }}
                    >
                        {data.repo}
                    </h1>
                    <p
                        style={{
                            margin: "26px 0 34px",
                            maxWidth: 900,
                            fontSize: 34,
                            lineHeight: 1.35,
                            color: theme.muted,
                            ...clamp(2),
                        }}
                    >
                        {data.description}
                    </p>
                    <Meta data={data} color={theme.fg} dot={theme.accent2} />
                </div>
            </div>
        </Stage>
    );
}

export const aurora: TemplateDef = { id: "aurora", name: "Aurora", tags: ["gradient", "modern"], component: Aurora };
